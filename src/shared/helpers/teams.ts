/**
 * Делит массив на две примерно равные части (первая получает «лишний» элемент
 * при нечётной длине). Используется для разбиения перемешанных игроков на команды.
 */
export function splitInHalf<T>(items: T[]): [T[], T[]] {
  const mid = Math.ceil(items.length / 2);
  return [items.slice(0, mid), items.slice(mid)];
}

/**
 * Раздаёт элементы по `count` группам по кругу (размеры отличаются максимум на 1).
 * Порядок внутри исходного массива сохраняется — для случайного состава
 * перемешать массив до вызова.
 */
export function splitIntoGroups<T>(items: T[], count: number): T[][] {
  const groups: T[][] = Array.from({ length: count }, () => []);
  items.forEach((item, i) => groups[i % count].push(item));
  return groups;
}

/** Минимум, что нужно от команды для проверки победы по очкам. */
interface ScoredTeam {
  score: number;
  /** Сколько ходов сыграла команда (в старых сессиях может отсутствовать). */
  turnsPlayed?: number;
}

/** Круг завершён, когда все команды сыграли поровну ходов. */
export function isRoundComplete(teams: ScoredTeam[]): boolean {
  const turns = teams.map((t) => t.turnsPlayed ?? 0);
  return turns.every((n) => n === turns[0]);
}

/** Кто-то уже достиг цели — идёт решающий круг (остальные доигрывают). */
export function isFinalRound(teams: ScoredTeam[], targetScore: number): boolean {
  return teams.some((t) => t.score >= targetScore);
}

/**
 * Победитель игры «до N очков» или null, если игра продолжается.
 * Проверяется только в конце круга, чтобы у всех команд было одинаково ходов:
 * команда, набравшая цель первой, не выигрывает, пока остальные не сыграли.
 * Побеждает единственный лидер с очками ≥ цели; при ничьей у лидеров —
 * играется ещё один полный круг всеми командами.
 */
export function getRoundWinner(teams: ScoredTeam[], targetScore: number): number | null {
  if (teams.length === 0 || !isRoundComplete(teams)) return null;
  const best = Math.max(...teams.map((t) => t.score));
  if (best < targetScore) return null;
  const leaders = teams.flatMap((t, i) => (t.score === best ? [i] : []));
  return leaders.length === 1 ? leaders[0] : null;
}
