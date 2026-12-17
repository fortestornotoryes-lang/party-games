import { Lightbulb, List, RotateCcw } from 'lucide-react';
import { motion, useAnimate } from 'motion/react';
import React, { useEffect, useMemo, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

import { fromFen, legalMoves, pieceColor, squareName } from '../../ChessGame/engine';
import { OpeningBoard } from '../components/OpeningBoard';
import {
  AUTO_HINT_AFTER,
  FINISH_DELAY_MS,
  OPPONENT_MOVE_DELAY_MS,
  WRONG_FLASH_MS,
} from '../constants';
import { countUserMoves, getParsedLine, isExpectedMove, localize, turnAtPly } from '../helpers';
import type { ChessOpening, TrainingRun } from '../types';

import { useTranslation } from '@/shared/i18n';
import { NS } from '@/shared/i18n/keys';
import { feedbackService, VIBRATE } from '@/shared/services/feedbackService';
import { SHAKE_X, STAGGER_ITEM } from '@/shared/theme/motion';

interface TrainPhaseProps {
  opening: ChessOpening;
  run: TrainingRun;
  setRun: Dispatch<SetStateAction<TrainingRun>>;
  /** Линия доиграна — вызывается один раз после паузы */
  onFinish: () => void;
  onRestart: () => void;
  onList: () => void;
}

export function TrainPhase({ opening, run, setRun, onFinish, onRestart, onList }: TrainPhaseProps) {
  const { t, lang } = useTranslation();
  const text = (key: string, vars?: Record<string, string | number>) =>
    t(`${NS.CHESS_OPENINGS}.${key}`, vars);
  const line = getParsedLine(opening);
  const total = line.moves.length;
  const ply = Math.min(run.ply, total);
  const position = useMemo(() => fromFen(line.fens[ply]), [line, ply]);
  const legal = useMemo(() => legalMoves(position), [position]);
  // at(): тип Move | undefined — за концом линии книжного хода нет
  const expected = line.moves.at(ply);
  const isUserTurn = ply < total && turnAtPly(ply) === opening.side;

  // Локальное состояние хода: после F5 начинается заново — это нормально
  const [selected, setSelected] = useState<number | null>(null);
  const [wrongOnMove, setWrongOnMove] = useState(0);
  const [hintRequested, setHintRequested] = useState(false);
  const [wrongFlash, setWrongFlash] = useState<{ square: number; tick: number } | null>(null);
  const [boardScope, animateBoard] = useAnimate<HTMLDivElement>();

  // Подсказка — сразу весь ход (откуда и куда): по кнопке или сама после нескольких ошибок
  const hintShown =
    isUserTurn && expected !== undefined && (hintRequested || wrongOnMove >= AUTO_HINT_AFTER);

  // Ход «соперника» и завершение линии — с паузой, чтобы ход было видно
  useEffect(() => {
    if (ply >= total) {
      const timer = window.setTimeout(onFinish, FINISH_DELAY_MS);
      return () => {
        window.clearTimeout(timer);
      };
    }
    if (turnAtPly(ply) === opening.side) return;
    const timer = window.setTimeout(() => {
      setRun((prev) => ({ ...prev, ply: prev.ply + 1 }));
    }, OPPONENT_MOVE_DELAY_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [ply, total, opening.side, setRun, onFinish]);

  // Красная подсветка неверного хода гаснет сама
  useEffect(() => {
    if (!wrongFlash) return;
    const timer = window.setTimeout(() => {
      setWrongFlash(null);
    }, WRONG_FLASH_MS);
    return () => {
      window.clearTimeout(timer);
    };
  }, [wrongFlash]);

  const acceptMove = () => {
    feedbackService.playSound('click');
    feedbackService.vibrate(VIBRATE.tap);
    setRun((prev) => ({ ...prev, ply: prev.ply + 1 }));
    setSelected(null);
    setWrongOnMove(0);
    setHintRequested(false);
  };

  const rejectMove = (square: number) => {
    feedbackService.playSound('error');
    feedbackService.vibrate(VIBRATE.error);
    setRun((prev) => ({ ...prev, mistakes: prev.mistakes + 1 }));
    setWrongOnMove(wrongOnMove + 1);
    setWrongFlash((prev) => ({ square, tick: (prev?.tick ?? 0) + 1 }));
    // С появлением автоподсказки нужная фигура сразу выбрана — остаётся ткнуть в клетку
    setSelected(wrongOnMove + 1 >= AUTO_HINT_AFTER && expected ? expected.from : null);
    if (boardScope.current) {
      void animateBoard(boardScope.current, { x: SHAKE_X }, { duration: 0.45 });
    }
  };

  const onSquare = (square: number) => {
    if (!isUserTurn) return;
    if (selected !== null) {
      const candidates = legal.filter((move) => move.from === selected && move.to === square);
      if (candidates.length > 0) {
        // Несколько кандидатов — только превращение пешки: берём книжный, если он среди них
        const move = candidates.find((m) => isExpectedMove(m, expected)) ?? candidates[0];
        if (isExpectedMove(move, expected)) acceptMove();
        else rejectMove(square);
        return;
      }
    }
    const piece = position.board[square];
    const own = piece !== null && pieceColor(piece) === opening.side;
    setSelected(own && selected !== square ? square : null);
  };

  const askHint = () => {
    if (hintShown || !expected) return;
    setHintRequested(true);
    setSelected(expected.from);
    setRun((prev) => ({ ...prev, hints: prev.hints + 1 }));
  };

  const targets = useMemo(
    () => (selected === null ? [] : legal.filter((m) => m.from === selected).map((m) => m.to)),
    [legal, selected]
  );
  const hint = useMemo(
    () => (hintShown ? { from: expected.from, to: expected.to } : null),
    [expected, hintShown]
  );
  const lastMove = ply > 0 ? line.moves[ply - 1] : null;

  const userMovesTotal = countUserMoves(total, opening.side);
  const userMovesDone = countUserMoves(ply, opening.side);
  const status =
    ply >= total ? text('lineComplete') : isUserTurn ? text('yourMove') : text('opponentMove');

  return (
    <>
      <motion.div variants={STAGGER_ITEM} className="text-center">
        <h1 className="text-xl leading-tight font-black wrap-anywhere text-white">
          {localize(opening.name, lang)}
        </h1>
        <p className="mt-1 text-xs text-white/45">
          {text('moveOf', {
            n: Math.min(userMovesDone + 1, userMovesTotal),
            total: userMovesTotal,
          })}
          {' · '}
          {text('mistakes')}: {run.mistakes}
          {' · '}
          {text('hints')}: {run.hints}
        </p>
      </motion.div>

      <motion.div variants={STAGGER_ITEM} className="flex flex-col gap-3">
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="bg-premium-orange h-full origin-left rounded-full transition-transform duration-300"
            style={{ transform: `scaleX(${userMovesDone / userMovesTotal})` }}
          />
        </div>
        <div ref={boardScope}>
          <OpeningBoard
            fen={line.fens[ply]}
            orientation={opening.side}
            selected={selected}
            targets={targets}
            lastMove={lastMove}
            hint={hint}
            wrongSquare={wrongFlash?.square ?? null}
            onSquare={onSquare}
          />
        </div>
      </motion.div>

      <motion.div
        variants={STAGGER_ITEM}
        className="glass-card flex min-h-14 flex-col justify-center rounded-2xl px-4 py-3 text-center text-sm"
      >
        <p
          className={`font-bold ${ply >= total ? 'text-premium-green' : isUserTurn ? 'text-white' : 'text-white/50'}`}
        >
          {status}
        </p>
        {wrongFlash && <p className="text-premium-red mt-1">{text('wrongMove')}</p>}
        {hint && (
          <p className="mt-1 font-bold text-cyan-300">
            {text('hintMove', {
              move: line.sans[ply],
              from: squareName(hint.from),
              to: squareName(hint.to),
            })}
          </p>
        )}
        {ply >= total && (
          <p className="mt-1 leading-relaxed text-white/75">{localize(opening.finale, lang)}</p>
        )}
      </motion.div>

      <motion.div variants={STAGGER_ITEM} className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={askHint}
          disabled={!isUserTurn || hintShown}
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-cyan-300/30 bg-cyan-300/10 text-xs font-bold text-cyan-200 transition-colors disabled:opacity-30"
        >
          <Lightbulb className="h-5 w-5" />
          {text('hint')}
        </button>
        <button
          type="button"
          onClick={onRestart}
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-white/8 bg-white/6 text-xs font-bold text-white/70 transition-colors hover:bg-white/10"
        >
          <RotateCcw className="h-5 w-5" />
          {text('restart')}
        </button>
        <button
          type="button"
          onClick={onList}
          className="flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl border border-white/8 bg-white/6 text-xs font-bold text-white/70 transition-colors hover:bg-white/10"
        >
          <List className="h-5 w-5" />
          {text('toList')}
        </button>
      </motion.div>
    </>
  );
}
