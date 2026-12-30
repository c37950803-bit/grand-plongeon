// tests/levels.test.js : chaque solution doit réussir, chaque code bogué doit échouer.
const fs = require('fs'), vm = require('vm'), path = require('path');
const R = f => fs.readFileSync(path.join(__dirname, '..', 'js', f + '.js'), 'utf8');
const c = {}; vm.createContext(c);
const [LEVELS, build] = vm.runInContext(['levels', 'extra-robiko', 'extra-cd', 'extra-bip', 'extra-manuel', 'extra-bip-code', 'order', 'bip-runner', 'runner'].map(R).join('\n;\n') + '\n;[LEVELS, buildWorker]', c);
const exec = (l, code) => new Promise(done => {
  const w = { structuredClone, queueMicrotask, setTimeout, clearTimeout, setInterval, clearInterval, postMessage: done };
  w.self = w; vm.createContext(w);
  setTimeout(() => done({ err: true, results: [] }), 2000).unref();
  try { vm.runInContext(build(l, code).src, w, { timeout: 500 }); } catch { done({ err: true, results: [] }); }
});
const wins = r => !r.err && r.results.length > 0 && r.results.every(x => x.ok);
(async () => {
  const bad = [];
  if (new Set(LEVELS.map(l => l.id)).size !== LEVELS.length) bad.push('id en double');
  for (const l of LEVELS) {
    if (l.quiz || l.predict || l.f) continue; // quiz et projet multi-fichiers : à tester dans le navigateur
    if (!wins(await exec(l, l.a))) bad.push(l.id + ' : la solution échoue');
    if ((l.id.startsWith('cd-') || l.bip) && wins(await exec(l, l.s))) bad.push(l.id + ' : le bug passe');
  }
  console.log(LEVELS.length, 'activités', bad.length ? bad : 'OK');
  process.exit(bad.length ? 1 : 0);
})();
