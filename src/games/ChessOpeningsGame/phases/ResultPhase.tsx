import { BookOpen, CheckCircle2, List, RotateCcw, SkipForward, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

import { localize } from '../helpers';
import type { ChessOpening, RunResult } from '../types';

import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { VictoryHero } from '@/shared/components/VictoryHero';
import { useTranslation } from '@/shared/i18n';
import { NS } from '@/shared/i18n/keys';
import { STAGGER_ITEM } from '@/shared/theme/motion';

interface ResultPhaseProps {
  opening: ChessOpening;
  result: RunResult;
  onRetry: () => void;
  onNext: () => void;
  onStudy: () => void;
  onList: () => void;
}

export function ResultPhase({
  opening,
  result,
  onRetry,
  onNext,
  onStudy,
  onList,
}: ResultPhaseProps) {
  const { t, lang } = useTranslation();
  const text = (key: string, vars?: Record<string, string | number>) =>
    t(`${NS.CHESS_OPENINGS}.${key}`, vars);

  const stats = [
    { label: text('mistakes'), value: result.mistakes },
    { label: text('hints'), value: result.hints },
  ];

  return (
    <>
      <VictoryHero
        icon={result.perfect ? Trophy : CheckCircle2}
        color={result.perfect ? 'orange' : 'green'}
        iconClassName={result.perfect ? 'text-premium-orange' : 'text-premium-green'}
        title={result.perfect ? text('resultPerfect') : text('resultDone')}
        subtitle={localize(opening.name, lang)}
      />

      <motion.div variants={STAGGER_ITEM} className="grid grid-cols-2 gap-3">
        {stats.map(({ label, value }) => (
          <div key={label} className="glass-card rounded-2xl p-4 text-center">
            <p
              className={`text-3xl font-black ${value === 0 ? 'text-premium-green' : 'text-white'}`}
            >
              {value}
            </p>
            <p className="mt-1 text-xs font-bold tracking-[0.15em] text-white/45 uppercase">
              {label}
            </p>
          </div>
        ))}
      </motion.div>

      <motion.div variants={STAGGER_ITEM} className="glass-card rounded-2xl p-4">
        <p className="text-premium-orange mb-1 text-xs font-black tracking-[0.2em] uppercase">
          {text('finale')}
        </p>
        <p className="text-sm leading-relaxed text-white/80">{localize(opening.finale, lang)}</p>
      </motion.div>

      {!result.perfect && (
        <motion.p variants={STAGGER_ITEM} className="text-center text-sm text-white/60">
          {text('resultTip')}
        </motion.p>
      )}

      <motion.div variants={STAGGER_ITEM} className="flex flex-col gap-3">
        {result.perfect ? (
          <PrimaryButton theme="orange" icon={SkipForward} onClick={onNext}>
            {text('nextOpening')}
          </PrimaryButton>
        ) : (
          <PrimaryButton theme="orange" icon={RotateCcw} onClick={onRetry}>
            {text('retry')}
          </PrimaryButton>
        )}
        {result.perfect ? (
          <PrimaryButton variant="premium" icon={RotateCcw} onClick={onRetry}>
            {text('retry')}
          </PrimaryButton>
        ) : (
          <PrimaryButton variant="premium" icon={SkipForward} onClick={onNext}>
            {text('nextOpening')}
          </PrimaryButton>
        )}
        <div className="grid grid-cols-2 gap-3">
          <PrimaryButton variant="outline" icon={BookOpen} onClick={onStudy} className="text-base!">
            {text('study')}
          </PrimaryButton>
          <PrimaryButton variant="outline" icon={List} onClick={onList} className="text-base!">
            {text('toList')}
          </PrimaryButton>
        </div>
      </motion.div>
    </>
  );
}
