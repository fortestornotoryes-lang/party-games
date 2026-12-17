import type { Color } from '../ChessGame/engine';

/** Фазы тренажёра дебютов */
export const ChessOpeningsPhase = {
  List: 'list',
  Study: 'study',
  Train: 'train',
  Result: 'result',
} as const;

export type ChessOpeningsPhase = (typeof ChessOpeningsPhase)[keyof typeof ChessOpeningsPhase];

/** Категория линии: гамбит (жертва материала) или обычный дебют */
export const OpeningCategory = {
  Gambit: 'gambit',
  Opening: 'opening',
} as const;

export type OpeningCategory = (typeof OpeningCategory)[keyof typeof OpeningCategory];

/** Фильтр списка дебютов */
export const OpeningFilter = {
  All: 'all',
  Gambits: 'gambit',
  Openings: 'opening',
} as const;

export type OpeningFilter = (typeof OpeningFilter)[keyof typeof OpeningFilter];

/** Текст на двух языках — названия и идеи дебютов показываются в UI */
export interface LocalizedText {
  ru: string;
  en: string;
}

export interface ChessOpening {
  /** Стабильный id — ключ прогресса в localStorage, не менять */
  id: string;
  /** Код ECO */
  eco: string;
  category: OpeningCategory;
  /** Сторона, за которую тренируется игрок (сторона, выбирающая дебют) */
  side: Color;
  name: LocalizedText;
  /** Главная идея линии, 1–2 предложения */
  idea: LocalizedText;
  /** Итог линии: чего добилась сторона игрока к последнему ходу */
  finale: LocalizedText;
  /** Книжная линия в SAN через пробел, без номеров ходов. Последний ход — всегда ход игрока */
  moves: string;
}

/** Прогресс по одному дебюту */
export interface OpeningProgress {
  /** Сколько раз линия пройдена до конца */
  attempts: number;
  /** Пройдена хотя бы раз без ошибок и подсказок */
  mastered: boolean;
  /** Лучший результат: минимум ошибок + подсказок за прохождение */
  best: number | null;
}

export type OpeningsProgressMap = Partial<Record<string, OpeningProgress>>;

/** Текущее прохождение линии (персистится — переживает F5) */
export interface TrainingRun {
  /** Сколько полуходов линии уже сыграно */
  ply: number;
  mistakes: number;
  hints: number;
}

/** Итог завершённого прохождения для экрана результата */
export interface RunResult {
  mistakes: number;
  hints: number;
  perfect: boolean;
}
