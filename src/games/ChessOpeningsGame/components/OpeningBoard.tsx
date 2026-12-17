import React from 'react';

import '../../ChessGame/ChessGame.css';
import '../ChessOpeningsGame.css';
import { fromFen, squareName, type Color } from '../../ChessGame/engine';

// Сплошные глифы для обеих сторон: контурные ♔♕… на светлых клетках выглядят бледными,
// цвет белым фигурам даёт класс chess-white-piece
const GLYPHS: Record<string, string> = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };

const FILES = 'abcdefgh';

interface OpeningBoardProps {
  fen: string;
  /** Сторона снизу доски — за чёрных доска переворачивается */
  orientation: Color;
  selected?: number | null;
  /** Поля, куда может пойти выбранная фигура */
  targets?: readonly number[];
  lastMove?: { from: number; to: number } | null;
  /** Подсказка: откуда ходить (рамка) и куда (рамка + метка) */
  hint?: { from: number; to: number } | null;
  wrongSquare?: number | null;
  /** Без обработчика доска только для просмотра */
  onSquare?: (square: number) => void;
}

// Стили клеток и фигур — общие с игрой «Шахматы» (ChessGame.css)
export const OpeningBoard = React.memo(function OpeningBoard({
  fen,
  orientation,
  selected = null,
  targets = [],
  lastMove = null,
  hint = null,
  wrongSquare = null,
  onSquare,
}: OpeningBoardProps) {
  const { board } = fromFen(fen);

  return (
    <div className="chess-board mx-auto grid aspect-square w-full max-w-[min(100%,56dvh)] grid-cols-8 overflow-hidden rounded-xl">
      {board.map((_, displayIndex) => {
        // За чёрных идём с h1 к a8 — доска повёрнута на 180°
        const square = orientation === 'w' ? displayIndex : 63 - displayIndex;
        const piece = board[square];
        const dark = (Math.floor(square / 8) + (square % 8)) % 2 === 1;
        const highlighted =
          lastMove !== null && (lastMove.from === square || lastMove.to === square);
        const classes = [
          'chess-square relative flex aspect-square items-center justify-center text-[clamp(1.6rem,7vw,3.3rem)] leading-none',
          dark ? 'chess-dark' : 'chess-light',
          selected === square ? 'chess-selected' : '',
          highlighted ? 'chess-last' : '',
          hint !== null && (hint.from === square || hint.to === square) ? 'chess-hint' : '',
          wrongSquare === square ? 'opening-wrong' : '',
          onSquare ? '' : 'cursor-default',
        ].join(' ');
        return (
          <button
            key={square}
            type="button"
            onClick={
              onSquare
                ? () => {
                    onSquare(square);
                  }
                : undefined
            }
            aria-label={squareName(square)}
            className={classes}
          >
            {displayIndex % 8 === 0 && (
              <span className="chess-coordinate absolute top-0.5 left-1 text-[10px] font-bold">
                {8 - Math.floor(square / 8)}
              </span>
            )}
            {displayIndex >= 56 && (
              <span className="chess-coordinate absolute right-1 bottom-0 text-[10px] font-bold">
                {FILES[square % 8]}
              </span>
            )}
            {hint?.to === square && (
              <span className="opening-hint-target animate-beacon absolute h-[34%] w-[34%] rounded-full" />
            )}
            {targets.includes(square) && hint?.to !== square && (
              <span className="chess-target absolute h-[23%] w-[23%] rounded-full" />
            )}
            {piece && (
              <span
                key={piece}
                className={`chess-piece ${piece === piece.toUpperCase() ? 'chess-white-piece' : 'chess-black-piece'}`}
              >
                {GLYPHS[piece.toLowerCase()]}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
});
