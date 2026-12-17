import { GraduationCap } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useCallback, useState } from 'react';

import '../ChessGame/ChessGame.css';
import './ChessOpeningsGame.css';
import { PROGRESS_STORAGE_ID } from './constants';
import { CHESS_OPENINGS } from './content';
import { applyRunResult, countMastered, isPerfectRun, pickNextOpening } from './helpers';
import { ListPhase } from './phases/ListPhase';
import { ResultPhase } from './phases/ResultPhase';
import { StudyPhase } from './phases/StudyPhase';
import { TrainPhase } from './phases/TrainPhase';
import {
  ChessOpeningsPhase,
  OpeningFilter,
  type OpeningsProgressMap,
  type RunResult,
  type TrainingRun,
} from './types';

import { GameKey } from '@/entities/game/types';
import { GameHeader } from '@/shared/components/GameHeader';
import { usePersistedState } from '@/shared/hooks/usePersistedState';
import { useTranslation } from '@/shared/i18n';
import { NS } from '@/shared/i18n/keys';
import { feedbackService, VIBRATE } from '@/shared/services/feedbackService';
import { storageService } from '@/shared/services/storageService';
import { PHASE_VARIANTS } from '@/shared/theme/motion';

const KEY = GameKey.ChessOpenings;
const EMPTY_RUN: TrainingRun = { ply: 0, mistakes: 0, hints: 0 };
const EMPTY_PROGRESS: OpeningsProgressMap = {};

interface ChessOpeningsGameProps {
  onBack: () => void;
}

export const ChessOpeningsGame: React.FC<ChessOpeningsGameProps> = ({ onBack }) => {
  const { t } = useTranslation();

  const [phase, setPhase] = usePersistedState<ChessOpeningsPhase>(
    KEY,
    'phase',
    ChessOpeningsPhase.List
  );
  const [filter, setFilter] = usePersistedState<OpeningFilter>(KEY, 'filter', OpeningFilter.All);
  const [openingId, setOpeningId] = usePersistedState<string | null>(KEY, 'openingId', null);
  const [run, setRun] = usePersistedState<TrainingRun>(KEY, 'run', EMPTY_RUN);
  const [studyPly, setStudyPly] = usePersistedState(KEY, 'studyPly', 0);
  const [result, setResult] = usePersistedState<RunResult | null>(KEY, 'result', null);
  // Счётчик попыток — ключ TrainPhase: «Заново» сбрасывает и локальное состояние хода
  const [attempt, setAttempt] = useState(0);

  // Прогресс живёт между партиями — не в сессии, а в storageService
  const [progress, setProgress] = useState<OpeningsProgressMap>(() =>
    storageService.getGameProgress(PROGRESS_STORAGE_ID, EMPTY_PROGRESS)
  );

  const opening = CHESS_OPENINGS.find((o) => o.id === openingId);
  // Битая сессия (дебют удалён из контента, нет итога) — назад к списку
  const activePhase =
    !opening || (phase === ChessOpeningsPhase.Result && !result) ? ChessOpeningsPhase.List : phase;

  const startTraining = useCallback(
    (id: string) => {
      setOpeningId(id);
      setRun(EMPTY_RUN);
      setResult(null);
      setAttempt((n) => n + 1);
      setPhase(ChessOpeningsPhase.Train);
    },
    [setOpeningId, setPhase, setResult, setRun]
  );

  const startStudy = (id: string) => {
    setOpeningId(id);
    setStudyPly(0);
    setPhase(ChessOpeningsPhase.Study);
  };

  const startNext = () => {
    const next = pickNextOpening(CHESS_OPENINGS, progress, openingId ?? undefined);
    if (next) startTraining(next.id);
  };

  const toList = () => {
    setPhase(ChessOpeningsPhase.List);
  };

  const finishTraining = useCallback(() => {
    if (!openingId) return;
    const perfect = isPerfectRun(run.mistakes, run.hints);
    const next = {
      ...progress,
      [openingId]: applyRunResult(progress[openingId], run.mistakes, run.hints),
    };
    setProgress(next);
    storageService.saveGameProgress(PROGRESS_STORAGE_ID, next);
    setResult({ mistakes: run.mistakes, hints: run.hints, perfect });
    setPhase(ChessOpeningsPhase.Result);
    if (perfect) {
      feedbackService.playSound('win');
      feedbackService.vibrate(VIBRATE.win);
      feedbackService.celebrate('win', { origin: { y: 0.35 } });
    } else {
      feedbackService.playSound('success');
    }
  }, [openingId, progress, run.mistakes, run.hints, setPhase, setResult]);

  const phaseKey =
    activePhase === ChessOpeningsPhase.Train
      ? `train-${openingId}-${attempt}`
      : `${activePhase}-${openingId}`;

  // overflow-hidden: свечение .chess-scene::before выступает за края и давало горизонтальный скролл
  return (
    <div className="chess-scene flex h-dvh flex-col overflow-hidden">
      <GameHeader
        title={t('registry.games.chess_openings.title')}
        subtitle={t(`${NS.CHESS_OPENINGS}.subtitle`)}
        icon={GraduationCap}
        theme="orange"
        onBack={onBack}
      />

      <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={phaseKey}
            variants={PHASE_VARIANTS}
            initial="initial"
            animate="animate"
            exit="exit"
            className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 pt-4 pb-10"
          >
            {activePhase === ChessOpeningsPhase.List && (
              <ListPhase
                openings={CHESS_OPENINGS}
                progress={progress}
                mastered={countMastered(CHESS_OPENINGS, progress)}
                filter={filter}
                onFilter={setFilter}
                onStudy={startStudy}
                onTrain={startTraining}
                onRandom={startNext}
              />
            )}

            {activePhase === ChessOpeningsPhase.Study && opening && (
              <StudyPhase
                opening={opening}
                ply={studyPly}
                onPly={setStudyPly}
                onTrain={() => {
                  startTraining(opening.id);
                }}
                onList={toList}
              />
            )}

            {activePhase === ChessOpeningsPhase.Train && opening && (
              <TrainPhase
                opening={opening}
                run={run}
                setRun={setRun}
                onFinish={finishTraining}
                onRestart={() => {
                  startTraining(opening.id);
                }}
                onList={toList}
              />
            )}

            {activePhase === ChessOpeningsPhase.Result && opening && result && (
              <ResultPhase
                opening={opening}
                result={result}
                onRetry={() => {
                  startTraining(opening.id);
                }}
                onNext={startNext}
                onStudy={() => {
                  startStudy(opening.id);
                }}
                onList={toList}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
