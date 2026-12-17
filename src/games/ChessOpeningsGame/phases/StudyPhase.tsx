import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, List, Play } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useEffect, useMemo, useRef } from 'react';

import { describeMove, fromFen } from '../../ChessGame/engine';
import { OpeningBoard } from '../components/OpeningBoard';
import { getParsedLine, localize, moveNumberLabel } from '../helpers';
import type { ChessOpening } from '../types';

import { PrimaryButton } from '@/shared/components/PrimaryButton';
import { useTranslation } from '@/shared/i18n';
import { NS } from '@/shared/i18n/keys';
import { STAGGER_ITEM } from '@/shared/theme/motion';

interface StudyPhaseProps {
  opening: ChessOpening;
  /** Сколько полуходов показано на доске */
  ply: number;
  onPly: (ply: number) => void;
  onTrain: () => void;
  onList: () => void;
}

export function StudyPhase({ opening, ply, onPly, onTrain, onList }: StudyPhaseProps) {
  const { t, lang } = useTranslation();
  const text = (key: string, vars?: Record<string, string | number>) =>
    t(`${NS.CHESS_OPENINGS}.${key}`, vars);
  const line = getParsedLine(opening);
  const total = line.moves.length;
  const current = Math.min(Math.max(ply, 0), total);
  const lastMove = current > 0 ? line.moves[current - 1] : null;
  const strip = useRef<HTMLDivElement>(null);
  const activeChip = useRef<HTMLButtonElement>(null);

  // Пояснение к последнему показанному ходу — те же формулировки, что в разборе «Шахмат»
  const comment = useMemo(() => {
    if (current === 0) return null;
    const reason = describeMove(fromFen(line.fens[current - 1]), line.moves[current - 1]);
    return t(`${NS.CHESS}.reasons.${reason}`);
  }, [current, line, t]);

  // Активный ход в ленте — по центру. Только горизонтальный скролл ленты:
  // scrollIntoView прокручивал бы ещё и всю страницу
  useEffect(() => {
    const chip = activeChip.current;
    const container = strip.current;
    if (!container) return;
    const left = chip ? chip.offsetLeft - container.clientWidth / 2 + chip.offsetWidth / 2 : 0;
    container.scrollTo({ left, behavior: 'smooth' });
  }, [current]);

  const nav: { icon: LucideIcon; label: string; target: number }[] = [
    { icon: ChevronsLeft, label: text('navFirst'), target: 0 },
    { icon: ChevronLeft, label: text('navPrev'), target: current - 1 },
    { icon: ChevronRight, label: text('navNext'), target: current + 1 },
    { icon: ChevronsRight, label: text('navLast'), target: total },
  ];

  return (
    <>
      <motion.div variants={STAGGER_ITEM} className="text-center">
        <h1 className="text-xl leading-tight font-black wrap-anywhere text-white">
          {localize(opening.name, lang)}
        </h1>
        <p className="mt-1 text-xs text-white/45">
          {opening.eco} · {text(opening.side === 'w' ? 'sideWhite' : 'sideBlack')}
        </p>
      </motion.div>

      <motion.div variants={STAGGER_ITEM}>
        <OpeningBoard fen={line.fens[current]} orientation={opening.side} lastMove={lastMove} />
      </motion.div>

      <motion.div variants={STAGGER_ITEM} className="flex gap-2">
        {nav.map(({ icon: Icon, label, target }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            disabled={target < 0 || target > total || target === current}
            onClick={() => {
              onPly(target);
            }}
            className="flex min-h-12 flex-1 items-center justify-center rounded-xl border border-white/8 bg-white/6 text-white/80 transition-colors hover:bg-white/10 disabled:opacity-30"
          >
            <Icon className="h-6 w-6" />
          </button>
        ))}
      </motion.div>

      <motion.div variants={STAGGER_ITEM} className="glass-card rounded-2xl p-4">
        {current === 0 || lastMove === null ? (
          <p className="text-sm text-white/60">{text('startPosition')}</p>
        ) : (
          <>
            <p className="font-bold text-white">
              {moveNumberLabel(current - 1)} {line.sans[current - 1]}
            </p>
            <p className="mt-1 text-sm text-white/70">{comment}</p>
            {current === total && (
              <div className="border-premium-orange/30 mt-3 border-t pt-3">
                <p className="text-premium-orange mb-1 text-xs font-black tracking-[0.2em] uppercase">
                  {text('finale')}
                </p>
                <p className="text-sm leading-relaxed text-white/85">
                  {localize(opening.finale, lang)}
                </p>
              </div>
            )}
          </>
        )}
        <div ref={strip} className="relative mt-3 flex gap-1.5 overflow-x-auto pb-1">
          {line.sans.map((san, index) => (
            <button
              key={index}
              ref={index + 1 === current ? activeChip : undefined}
              type="button"
              onClick={() => {
                onPly(index + 1);
              }}
              className={`min-h-9 shrink-0 rounded-lg px-2 text-sm whitespace-nowrap transition-colors ${
                index + 1 === current
                  ? 'bg-premium-orange font-bold text-black'
                  : index < current
                    ? 'bg-white/12 text-white'
                    : 'bg-white/5 text-white/40'
              }`}
            >
              {index % 2 === 0 ? `${Math.floor(index / 2) + 1}. ` : ''}
              {san}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div variants={STAGGER_ITEM} className="glass-card rounded-2xl p-4">
        <p className="text-premium-orange mb-1 text-xs font-black tracking-[0.2em] uppercase">
          {text('idea')}
        </p>
        <p className="text-sm leading-relaxed text-white/80">{localize(opening.idea, lang)}</p>
      </motion.div>

      <motion.div variants={STAGGER_ITEM} className="flex flex-col gap-3">
        <PrimaryButton theme="orange" icon={Play} onClick={onTrain}>
          {text('train')}
        </PrimaryButton>
        <PrimaryButton variant="outline" icon={List} onClick={onList}>
          {text('toList')}
        </PrimaryButton>
      </motion.div>
    </>
  );
}
