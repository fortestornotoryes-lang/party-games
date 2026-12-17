// Проверка линии тренажёра дебютов: материал (+ за белых) и ответы движка в конечной позиции.
// Запуск из корня репо: node scripts/probeChessLine.cjs "e4 e5 Nf3 ...|d4 d5 ..." [глубина=4]
const path = require('node:path');
const root = process.cwd();
const esbuild = require('esbuild');
const { outputFiles } = esbuild.buildSync({
  stdin: {
    contents: "export * from './helpers'; export * from '../ChessGame/engine';",
    resolveDir: path.join(root, 'src/games/ChessOpeningsGame'),
    loader: 'ts',
  },
  bundle: true, format: 'cjs', platform: 'node', write: false,
});
const m = { exports: {} };
new Function('module', 'exports', 'require', outputFiles[0].text)(m, m.exports, require);
const E = m.exports;
const V = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
function material(pos) {
  let s = 0;
  for (const c of pos.board) if (c) s += (c === c.toUpperCase() ? 1 : -1) * V[c.toLowerCase()];
  return s;
}
const lines = process.argv[2].split('|');
const depth = Number(process.argv[3] || 4);
for (const line of lines) {
  try {
    const parsed = E.parseLine(line);
    const pos = E.fromFen(parsed.fens.at(-1));
    let pv = [];
    let p = pos;
    for (let i = 0; i < 4; i++) {
      const r = E.bestMove(p, depth);
      if (!r) { pv.push('END:' + E.gameResult(p)); break; }
      pv.push(E.moveLabel(p, r.move) + `(${r.score})`);
      p = E.applyMove(p, r.move);
    }
    console.log(`${parsed.moves.length}p mat(w)=${material(pos)} res=${E.gameResult(pos)} | ${parsed.sans.slice(-4).join(' ')} || pv: ${pv.join(' ')}`);
  } catch (e) {
    console.log('ERR', e.message);
  }
}
