import { Brain } from 'lucide-react-native';
import { AnimatePresence } from 'moti';
import React, { useCallback, useEffect } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getAliasWords } from './model/aliasContent';
import { GameOverPhase } from './phases/GameOverPhase';
import { PlayingPhase } from './phases/PlayingPhase';
import { RoundEndPhase } from './phases/RoundEndPhase';
import { StartPhase } from './phases/StartPhase';
import type { Team } from './types';
import { AliasPhase } from './types';

import { useGameConfig } from '@/entities/game/model/GameSettingsContext';
import { GameKey } from '@/entities/game/types';
import { ALIAS_DIFFICULTY_CONFIG, WIN_SCORE } from '@/games/AliasGame/constants';
import { GameHeader } from '@/shared/components/GameHeader';
import { pickRandom, shuffle } from '@/shared/helpers/random';
import { getRoundWinner, splitInHalf } from '@/shared/helpers/teams';
import { useGameInit } from '@/shared/hooks/useGameInit';
import { usePersistedState, usePersistedTimer } from '@/shared/hooks/usePersistedState';
import { useTimer } from '@/shared/hooks/useTimer';
import { useTranslation } from '@/shared/i18n';
import { NS } from '@/shared/i18n/keys';
import { feedbackService, VIBRATE } from '@/shared/services/feedbackService';
import { storageService } from '@/shared/services/storageService';

interface AliasGameProps {
  playerNames: string[];
  onBack: () => void;
}

// Отображаемые имена команд резолвятся по color через t(alias.teamRed/teamBlue)
const TEAM_COLORS = ['red', 'blue'] as const;

export const AliasGame: React.FC<AliasGameProps> = ({ playerNames, onBack }) => {
  const { t } = useTranslation();
  const { difficulty } = useGameConfig();
  const insets = useSafeAreaInsets();
  const [teams, setTeams] = usePersistedState<Team[]>(GameKey.Alias, 'teams', []);
  const [currentTeamIdx, setCurrentTeamIdx] = usePersistedState(GameKey.Alias, 'currentTeamIdx', 0);
  const [phase, setPhase] = usePersistedState<AliasPhase>(GameKey.Alias, 'phase', AliasPhase.Start);
  const [currentWord, setCurrentWord] = usePersistedState(GameKey.Alias, 'currentWord', '');
  const [roundScore, setRoundScore] = usePersistedState(GameKey.Alias, 'roundScore', 0);

  const roundTime = ALIAS_DIFFICULTY_CONFIG[difficulty].roundTime;
  const {
    timeLeft,
    start: startTimer,
    reset: resetTimer,
  } = useTimer({
    initialTime: roundTime,
    onTimeUp: () => {
      setPhase(AliasPhase.RoundEnd);
    },
  });

  // После перезапуска приложения в фазе Playing — продолжаем отсчёт.
  usePersistedTimer(
    GameKey.Alias,
    'timeLeft',
    { timeLeft, start: startTimer, reset: resetTimer },
    phase === AliasPhase.Playing
  );

  useGameInit(
    teams.length > 0,
    () => {
      const [teamA, teamB] = splitInHalf(shuffle(playerNames));
      setTeams([
        { color: TEAM_COLORS[0], players: teamA, score: 0, turnsPlayed: 0 },
        { color: TEAM_COLORS[1], players: teamB, score: 0, turnsPlayed: 0 },
      ]);
    },
    [playerNames]
  );

  // useCallback — currentWord/handleCorrect/handleSkip идут пропсами в мемоизированный
  // PlayingBody (AliasGame/phases/PlayingPhase.tsx); без стабильных ссылок 1Hz-тик
  // таймера (родитель AliasGame перерендеривается каждую секунду через useTimer)
  // всё равно перерендеривал бы слово/кнопки на каждый тик.
  const nextWord = useCallback(() => {
    const available = getAliasWords(difficulty);
    const word = pickRandom(available);
    setCurrentWord(word);
    storageService.markWordAsUsed(GameKey.Alias, word);
  }, [difficulty, setCurrentWord]);

  const startRound = () => {
    resetTimer(roundTime);
    setRoundScore(0);
    nextWord();
    setPhase(AliasPhase.Playing);
    startTimer();
  };

  const handleCorrect = useCallback(() => {
    feedbackService.playSound('success');
    feedbackService.vibrate(VIBRATE.correct);
    setRoundScore((s) => s + 1);
    nextWord();
  }, [nextWord, setRoundScore]);

  const handleSkip = useCallback(() => {
    feedbackService.playSound('error');
    feedbackService.vibrate(VIBRATE.error);
    setRoundScore((s) => s - 1);
    nextWord();
  }, [nextWord, setRoundScore]);

  const finishRound = () => {
    const updatedTeams = teams.map((t, i) =>
      i === currentTeamIdx
        ? { ...t, score: t.score + roundScore, turnsPlayed: (t.turnsPlayed ?? 0) + 1 }
        : t
    );
    setTeams(updatedTeams);
    // Победа проверяется только в конце круга — у всех команд поровну ходов.
    const winnerIdx = getRoundWinner(updatedTeams, WIN_SCORE);
    if (winnerIdx !== null) {
      // GameOver и конфетти берут победителя из currentTeamIdx.
      setCurrentTeamIdx(winnerIdx);
      setPhase(AliasPhase.GameOver);
    } else {
      setCurrentTeamIdx((i) => (i + 1) % teams.length);
      setPhase(AliasPhase.Start);
    }
  };

  useEffect(() => {
    if (phase !== AliasPhase.GameOver) return;
    feedbackService.playSound('win');
    feedbackService.vibrate(VIBRATE.win);
    feedbackService.celebrate('win', {
      origin: { y: 0.6 },
      colors: currentTeamIdx === 0 ? ['#FF2E4D', '#ffffff'] : ['#3F7BFF', '#ffffff'],
    });
  }, [phase, currentTeamIdx]);

  if (teams.length === 0) return null;

  const currentTeam = teams[currentTeamIdx];

  return (
    <View className="flex-1" style={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
      <GameHeader
        title={t('registry.games.alias.title')}
        subtitle={t(`${NS.ALIAS}.subtitle`)}
        icon={Brain}
        theme="blue"
        onBack={onBack}
      />

      <View className="flex-1 overflow-hidden">
        <AnimatePresence exitBeforeEnter>
          {phase === AliasPhase.Start && (
            <StartPhase
              key="start"
              teams={teams}
              currentTeamIdx={currentTeamIdx}
              onStart={startRound}
            />
          )}

          {phase === AliasPhase.Playing && (
            <PlayingPhase
              key="playing"
              currentWord={currentWord}
              roundScore={roundScore}
              timeLeft={timeLeft}
              roundTime={roundTime}
              onCorrect={handleCorrect}
              onSkip={handleSkip}
            />
          )}

          {phase === AliasPhase.RoundEnd && (
            <RoundEndPhase key="round_end" roundScore={roundScore} onContinue={finishRound} />
          )}

          {phase === AliasPhase.GameOver && (
            <GameOverPhase key="game_over" currentTeam={currentTeam} onBack={onBack} />
          )}
        </AnimatePresence>
      </View>
    </View>
  );
};
