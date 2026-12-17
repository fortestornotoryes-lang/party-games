import {
  START_FEN,
  applyMove,
  fromFen,
  legalMoves,
  moveKey,
  moveLabel,
  toFen,
  type Color,
  type Move,
} from '../ChessGame/engine';

import type {
  ChessOpening,
  LocalizedText,
  OpeningFilter,
  OpeningProgress,
  OpeningsProgressMap,
} from './types';

// Чистая логика тренажёра — без React, импорты только относительные
// (scripts/testChessOpenings.cjs собирает этот файл esbuild-ом без алиасов).

/** Разобранная линия: позиции до/после каждого полухода */
export interface ParsedLine {
  /** fens[i] — позиция перед полуходом i; длина = moves.length + 1 */
  fens: string[];
  moves: Move[];
  /** SAN, сгенерированный движком (с +/#) */
  sans: string[];
}

/** SAN без символов шаха/мата и оценок — для сравнения с записью в контенте */
export const normalizeSan = (san: string) => san.replace(/[+#!?]/g, '');

/** Разбирает SAN-линию движком. Бросает ошибку на нелегальном или неоднозначном ходе. */
export function parseLine(moves: string): ParsedLine {
  let position = fromFen(START_FEN);
  const result: ParsedLine = { fens: [START_FEN], moves: [], sans: [] };
  for (const san of moves.trim().split(/\s+/)) {
    const target = normalizeSan(san);
    const matches = legalMoves(position).filter(
      (move) => normalizeSan(moveLabel(position, move)) === target
    );
    if (matches.length !== 1) {
      throw new Error(
        `Ход «${san}» (полуход ${result.moves.length + 1}) не найден или неоднозначен`
      );
    }
    const [move] = matches;
    result.moves.push(move);
    result.sans.push(moveLabel(position, move));
    position = applyMove(position, move);
    result.fens.push(toFen(position));
  }
  return result;
}

const parsedCache = new Map<string, ParsedLine>();

/** parseLine с кэшем по id дебюта — разбор линии дёргает генерацию ходов на каждом полуходе */
export function getParsedLine(opening: ChessOpening): ParsedLine {
  let parsed = parsedCache.get(opening.id);
  if (!parsed) {
    parsed = parseLine(opening.moves);
    parsedCache.set(opening.id, parsed);
  }
  return parsed;
}

/** Чей ход в полуходе ply (линии всегда начинаются из начальной позиции) */
export const turnAtPly = (ply: number): Color => (ply % 2 === 0 ? 'w' : 'b');

/** Число ходов, которые делает сам игрок за свою сторону */
export const countUserMoves = (totalPlies: number, side: Color) =>
  side === 'w' ? Math.ceil(totalPlies / 2) : Math.floor(totalPlies / 2);

/** Совпадает ли сделанный ход с книжным (сравнение по from/to/превращению) */
export const isExpectedMove = (move: Move, expected: Move | undefined) =>
  expected !== undefined && moveKey(move) === moveKey(expected);

/** Номер хода для записи: «5.» перед ходом белых, «5…» перед ходом чёрных */
export const moveNumberLabel = (ply: number) =>
  `${Math.floor(ply / 2) + 1}${ply % 2 === 0 ? '.' : '…'}`;

export const filterOpenings = (openings: readonly ChessOpening[], filter: OpeningFilter) =>
  filter === 'all' ? openings : openings.filter((opening) => opening.category === filter);

export const countMastered = (openings: readonly ChessOpening[], progress: OpeningsProgressMap) =>
  openings.filter((opening) => progress[opening.id]?.mastered).length;

/**
 * Случайный неосвоенный дебют (кроме текущего). Если всё освоено —
 * случайный из всех, чтобы кнопка «Следующий» не тупиковала.
 */
export function pickNextOpening(
  openings: readonly ChessOpening[],
  progress: OpeningsProgressMap,
  excludeId?: string,
  random: () => number = Math.random
): ChessOpening | undefined {
  const others = openings.filter((opening) => opening.id !== excludeId);
  const unmastered = others.filter((opening) => !progress[opening.id]?.mastered);
  const pool = unmastered.length > 0 ? unmastered : others;
  if (pool.length === 0) return undefined;
  return pool[Math.floor(random() * pool.length)];
}

/** Текст дебюта на языке интерфейса */
export const localize = (text: LocalizedText, lang: string) => (lang === 'en' ? text.en : text.ru);

/** Прохождение без ошибок и подсказок засчитывает дебют как освоенный */
export const isPerfectRun = (mistakes: number, hints: number) => mistakes === 0 && hints === 0;

/** Новый прогресс дебюта после завершённого прохождения */
export function applyRunResult(
  previous: OpeningProgress | undefined,
  mistakes: number,
  hints: number
): OpeningProgress {
  const score = mistakes + hints;
  return {
    attempts: (previous?.attempts ?? 0) + 1,
    mastered: (previous?.mastered ?? false) || isPerfectRun(mistakes, hints),
    best: previous?.best == null ? score : Math.min(previous.best, score),
  };
}
