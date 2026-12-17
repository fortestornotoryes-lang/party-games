// Проверка контента тренажёра дебютов: каждая линия разбирается движком
// ChessGame/engine.ts — все ходы легальны и однозначны. Запуск: npm run test:chess
const assert = require('node:assert/strict');
const esbuild = require('esbuild');

const { outputFiles } = esbuild.buildSync({
  stdin: {
    contents: "export * from './helpers'; export { CHESS_OPENINGS } from './content';",
    resolveDir: 'src/games/ChessOpeningsGame',
    loader: 'ts',
  },
  bundle: true,
  format: 'cjs',
  platform: 'node',
  write: false,
});
const moduleRef = { exports: {} };
new Function('module', 'exports', 'require', outputFiles[0].text)(
  moduleRef,
  moduleRef.exports,
  require
);
const { CHESS_OPENINGS, parseLine, countUserMoves, applyRunResult, pickNextOpening } =
  moduleRef.exports;

const EXPECTED_COUNT = 50;
const MIN_USER_MOVES = 5;

assert.equal(CHESS_OPENINGS.length, EXPECTED_COUNT, `ожидается ${EXPECTED_COUNT} дебютов`);

const ids = new Set();
const errors = [];
for (const opening of CHESS_OPENINGS) {
  if (ids.has(opening.id)) errors.push(`${opening.id}: дубликат id`);
  ids.add(opening.id);
  for (const field of ['name', 'idea', 'finale']) {
    if (!opening[field].ru || !opening[field].en) errors.push(`${opening.id}: пустой ${field}`);
  }
  try {
    const line = parseLine(opening.moves);
    const userMoves = countUserMoves(line.moves.length, opening.side);
    if (userMoves < MIN_USER_MOVES) errors.push(`${opening.id}: мало ходов игрока (${userMoves})`);
    // Линия заканчивается ходом игрока — иначе тренировка обрывается на ответе соперника
    const lastMover = line.moves.length % 2 === 1 ? 'w' : 'b';
    if (lastMover !== opening.side) errors.push(`${opening.id}: последний ход — не ход игрока`);
  } catch (error) {
    errors.push(`${opening.id}: ${error.message}`);
  }
}
assert.deepEqual(errors, [], `ошибки в линиях:\n${errors.join('\n')}`);

// Прогресс: идеальное прохождение осваивает дебют, лучший результат — минимум
let progress = applyRunResult(undefined, 2, 1);
assert.deepEqual(progress, { attempts: 1, mastered: false, best: 3 });
progress = applyRunResult(progress, 0, 0);
assert.deepEqual(progress, { attempts: 2, mastered: true, best: 0 });
progress = applyRunResult(progress, 4, 0);
assert.deepEqual(progress, { attempts: 3, mastered: true, best: 0 });

// Следующий дебют: неосвоенный и не текущий; если всё освоено — любой другой
const [first, second] = CHESS_OPENINGS;
const allButSecond = Object.fromEntries(
  CHESS_OPENINGS.filter((o) => o.id !== second.id).map((o) => [
    o.id,
    { attempts: 1, mastered: true, best: 0 },
  ])
);
assert.equal(pickNextOpening(CHESS_OPENINGS, allButSecond, first.id).id, second.id);
const allMastered = { ...allButSecond, [second.id]: { attempts: 1, mastered: true, best: 0 } };
assert.notEqual(pickNextOpening(CHESS_OPENINGS, allMastered, first.id).id, first.id);

console.log(`Chess openings: ${CHESS_OPENINGS.length} lines OK`);
