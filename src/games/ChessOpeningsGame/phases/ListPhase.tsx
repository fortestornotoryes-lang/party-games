import { BookOpen, CheckCircle2, Play, Shuffle } from 'lucide-react';
import { motion } from 'motion/react';
import React from 'react';

import { countUserMoves, filterOpenings, getParsedLine, localize } from '../helpers';
import { OpeningFilter, type ChessOpening, type OpeningsProgressMap } from '../types';

import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { useTranslation } from '@/shared/i18n';
import { NS } from '@/shared/i18n/keys';
import { STAGGER_ITEM } from '@/shared/theme/motion';

const FILTERS = [OpeningFilter.All, OpeningFilter.Gambits, OpeningFilter.Openings] as const;

interface ListPhaseProps {
  openings: readonly ChessOpening[];
  progress: OpeningsProgressMap;
  mastered: number;
  filter: OpeningFilter;
  onFilter: (filter: OpeningFilter) => void;
  onStudy: (id: string) => void;
  onTrain: (id: string) => void;
  onRandom: () => void;
}

export function ListPhase({
  openings,
  progress,
  mastered,
  filter,
  onFilter,
  onStudy,
  onTrain,
  onRandom,
}: ListPhaseProps) {
  const { t, lang } = useTranslation();
  const text = (key: string, vars?: Record<string, string | number>) =>
    t(`${NS.CHESS_OPENINGS}.${key}`, vars);
  const visible = filterOpenings(openings, filter);

  return (
    <>
      <motion.div variants={STAGGER_ITEM} className="glass-card rounded-2xl p-4">
        <div className="mb-2 flex items-center justify-between gap-2 text-sm">
          <span className="font-bold text-white">
            {text('progress', { done: mastered, total: openings.length })}
          </span>
          <span className="text-premium-orange font-black">
            {Math.round((mastered / openings.length) * 100)}%
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className="bg-premium-orange h-full origin-left rounded-full transition-transform duration-500"
            style={{ transform: `scaleX(${mastered / openings.length})` }}
          />
        </div>
      </motion.div>

      <motion.div variants={STAGGER_ITEM}>
        <PrimaryButton theme="orange" icon={Shuffle} onClick={onRandom}>
          {text('randomUnmastered')}
        </PrimaryButton>
      </motion.div>

      <motion.div variants={STAGGER_ITEM} className="flex gap-2">
        {FILTERS.map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => {
              onFilter(value);
            }}
            className={`min-h-11 flex-1 rounded-xl border text-sm font-bold transition-colors ${
              filter === value
                ? 'border-premium-orange/50 bg-premium-orange/15 text-premium-orange'
                : 'border-white/8 bg-white/5 text-white/50'
            }`}
          >
            {text(`filters.${value}`)}
          </button>
        ))}
      </motion.div>

      <motion.ul variants={STAGGER_ITEM} className="flex flex-col gap-2">
        {visible.map((opening) => {
          const state = progress[opening.id];
          const userMoves = countUserMoves(getParsedLine(opening).moves.length, opening.side);
          return (
            <li key={opening.id} className="glass-card flex items-center gap-3 rounded-2xl p-3">
              <span
                className="chess-avatar shrink-0"
                aria-label={text(opening.side === 'w' ? 'sideWhite' : 'sideBlack')}
              >
                {opening.side === 'w' ? '♔' : '♚'}
              </span>
              <button
                type="button"
                onClick={() => {
                  onTrain(opening.id);
                }}
                className="min-w-0 flex-1 text-left"
              >
                <span className="block leading-tight font-bold wrap-anywhere text-white">
                  {localize(opening.name, lang)}
                </span>
                <span className="mt-1 block text-xs text-white/45">
                  {opening.eco} · {text(opening.side === 'w' ? 'sideWhite' : 'sideBlack')} ·{' '}
                  {text('movesCount', { n: userMoves })}
                </span>
                {state?.mastered ? (
                  <span className="text-premium-green mt-1 flex items-center gap-1 text-xs font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {text('mastered')}
                  </span>
                ) : (
                  state !== undefined &&
                  state.attempts > 0 && (
                    <span className="mt-1 block text-xs text-white/45">
                      {text('attempts', { n: state.attempts })}
                      {state.best !== null && ` · ${text('bestScore', { n: state.best })}`}
                    </span>
                  )
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  onStudy(opening.id);
                }}
                aria-label={text('study')}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/6 text-white/70 transition-colors hover:bg-white/10"
              >
                <BookOpen className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onTrain(opening.id);
                }}
                aria-label={text('train')}
                className="bg-premium-orange/15 border-premium-orange/40 text-premium-orange hover:bg-premium-orange/25 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors"
              >
                <Play className="h-5 w-5" />
              </button>
            </li>
          );
        })}
      </motion.ul>
    </>
  );
}
