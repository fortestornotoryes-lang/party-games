import { Brain } from 'lucide-react';
import { AnimatePresence } from 'motion/react';
import React, { useEffect } from 'react';

import { buildTeams, movePlayerToNextTeam } from './helpers';
import { getAliasWords } from './model/aliasContent';
import { GameOverPhase } from './phases/GameOverPhase';
import { PlayingPhase } from './phases/PlayingPhase';
import { RoundEndPhase } from './phases/RoundEndPhase';
import { SetupPhase } from './phases/SetupPhase';
import { StartPhase } from './phases/StartPhase';
import type { RoundWord, Team, WordResult } from './types';
import { AliasPhase } from './types';

import { useGameSettings } from '@/entities/game/model/GameSettingsContext';
import { GameKey } from '@/entities/game/types';
import {
  ALIAS_DIFFICULTY_CONFIG,
  MIN_TEAMS,
  TEAM_STYLES,
  WIN_SCORE,
} from '@/games/AliasGame/constants.ts';
import { GameHeader } from '@/shared/components/GameHeader';
import { pickRandom } from '@/shared/helpers/random';
import { getRoundWinner } from '@/shared/helpers/teams';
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

export const AliasGame: React.FC<AliasGameProps> = ({ playerNames, onBack }) => {
  const { t } = useTranslation();
  const { difficulty } = useGameSettings();
  const [teams, setTeams] = usePersistedState<Team[]>(GameKey.Alias, 'teams', []);
  const [currentTeamIdx, setCurrentTeamIdx] = usePersistedState(GameKey.Alias, 'currentTeamIdx', 0);
  const [phase, setPhase] = usePersistedState<AliasPhase>(GameKey.Alias, 'phase', AliasPhase.Setup);
  const [currentWord, setCurrentWord] = usePersistedState(GameKey.Alias, 'currentWord', '');
  const [roundScore, setRoundScore] = usePersistedState(GameKey.Alias, 'roundScore', 0);
  const [roundWords, setRoundWords] = usePersistedState<RoundWord[]>(
    GameKey.Alias,
    'roundWords',
    []
  );

  const roundTime = ALIAS_DIFFICULTY_CONFIG[difficulty].roundTime;
  // Секунды читает только PlayingPhase (RingTimer) — корень на тиках не перерисовывается
  const timer = useTimer({
    initialTime: roundTime,
    onTimeUp: () => {
      setPhase(AliasPhase.RoundEnd);
    },
  });
  const { start: startTimer, reset: resetTimer } = timer;

  // После перезагрузки страницы в фазе Playing — продолжаем отсчёт.
  usePersistedTimer(GameKey.Alias, 'timeLeft', timer, phase === AliasPhase.Playing);

  useEffect(() => {
    // Команды уже восстановлены из сессии — не перетасовываем заново.
    if (teams.length > 0) return;
    setTeams(buildTeams(playerNames, MIN_TEAMS));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerNames]);

  // Смена числа команд и «Перемешать» — новая случайная раздача; ручные правки сбрасываются.
  const reshuffle = (count: number) => {
    setTeams(buildTeams(playerNames, count));
  };

  const nextWord = () => {
    const available = getAliasWords(difficulty);
    const word = pickRandom(available);
    setCurrentWord(word);
    setRoundWords((prev) => [...prev, { word, result: 0 }]);
    storageService.markWordAsUsed(GameKey.Alias, word);
  };

  const startRound = () => {
    resetTimer(roundTime);
    setRoundScore(0);
    setRoundWords([]);
    nextWord();
    setPhase(AliasPhase.Playing);
    startTimer();
  };

  const handleCorrect = () => {
    feedbackService.playSound('success');
    feedbackService.vibrate(VIBRATE.correct);
    setRoundWords((prev) =>
      prev.map((entry, i) => (i === prev.length - 1 ? { ...entry, result: 1 } : entry))
    );
    setRoundScore((s) => s + 1);
    nextWord();
  };

  const handleSkip = () => {
    feedbackService.playSound('error');
    feedbackService.vibrate(VIBRATE.error);
    setRoundWords((prev) =>
      prev.map((entry, i) => (i === prev.length - 1 ? { ...entry, result: -1 } : entry))
    );
    setRoundScore((s) => s - 1);
    nextWord();
  };

  const correctRoundWord = (index: number, result: WordResult) => {
    if (index < 0 || index >= roundWords.length) return;
    const previous = roundWords[index].result;
    if (previous === result) return;
    setRoundWords((prev) => prev.map((entry, i) => (i === index ? { ...entry, result } : entry)));
    setRoundScore((score) => score + result - previous);
  };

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
      colors: [TEAM_STYLES[teams[currentTeamIdx].color].confetti, '#ffffff'],
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  if (teams.length === 0) return null;

  const currentTeam = teams[currentTeamIdx];

  return (
    <div className="flex h-dvh flex-col">
      <GameHeader
        title={t('registry.games.alias.title')}
        subtitle={t(`${NS.ALIAS}.subtitle`)}
        icon={Brain}
        theme="blue"
        onBack={onBack}
      />

      <div className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {phase === AliasPhase.Setup && (
            <SetupPhase
              teams={teams}
              playersCount={playerNames.length}
              onTeamsCountChange={reshuffle}
              onShuffle={() => {
                reshuffle(teams.length);
              }}
              onMovePlayer={(player) => {
                setTeams((prev) => movePlayerToNextTeam(prev, player));
              }}
              onStart={() => {
                setPhase(AliasPhase.Start);
              }}
            />
          )}

          {phase === AliasPhase.Start && (
            <StartPhase teams={teams} currentTeamIdx={currentTeamIdx} onStart={startRound} />
          )}

          {phase === AliasPhase.Playing && (
            <PlayingPhase
              currentWord={currentWord}
              roundScore={roundScore}
              timer={timer}
              roundTime={roundTime}
              onCorrect={handleCorrect}
              onSkip={handleSkip}
            />
          )}

          {phase === AliasPhase.RoundEnd && (
            <RoundEndPhase
              roundScore={roundScore}
              roundWords={roundWords}
              onWordResultChange={correctRoundWord}
              onContinue={finishRound}
            />
          )}

          {phase === AliasPhase.GameOver && (
            <GameOverPhase currentTeam={currentTeam} onBack={onBack} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
