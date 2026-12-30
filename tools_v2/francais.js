// Lancer depuis le dossier parent : appelé par apply.js
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto'), { spawnSync } = require('child_process');
const G = [path.resolve('grand-plongeon'), path.resolve('.')].find(d => fs.existsSync(path.join(d, 'js/fr.js')));
const stop = m => { console.error('ARRÊT : ' + m); process.exit(1); };
if (!G) stop('grand-plongeon/ installé introuvable.');
const P = f => path.join(G, f), read = f => fs.readFileSync(P(f), 'utf8');
const ctx = {}; vm.createContext(ctx);
const levels = vm.runInContext(read('js/levels.js') + ';ZONES.flatMap(z => z.levels)', ctx);
const en = [...new Set(levels.flatMap(l => (l.c || []).map(x => Array.isArray(x) ? x[2] : x.t).filter(Boolean)))];
const fr = fs.readFileSync(path.join(__dirname, 'libelles.txt'), 'utf8').trim().split('|');
const print = crypto.createHash('sha256').update(en.join('|')).digest('hex');
if (en.length !== fr.length || print !== '34af874e44ef8a9f54f1bebc8fe87170143ec5526ab6c846a93999cde146ff23') stop('les libellés de js/levels.js ont changé : traduction non appliquée.');
const dir = path.join(__dirname, 'traductions'), lessons = {}, ids = new Set(levels.map(l => l.id));
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json')).sort()) {
  for (const [id, t] of Object.entries(JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')))) {
    if (!ids.has(id) || !t.l || !t.q || !t.h) stop(`${f} : entrée « ${id} » inconnue ou incomplète (l, q, h).`);
    lessons[id] = t;
  }
}
const files = ['js/fr.js', 'js/lang.js', 'sw.js'], before = files.map(read);
const MARK = '\n// v3\n';
fs.writeFileSync(P('js/fr.js'), before[0].split(MARK)[0] + MARK + `const FR_LIBELLES = ${JSON.stringify(Object.fromEntries(en.map((t, i) => [t, fr[i]])), null, 1)};\nObject.assign(FR_LECONS, ${JSON.stringify(lessons, null, 1)});\n`);
if (!before[1].includes('FR_LIBELLES')) {
  if (!before[1].includes('  start();')) stop('repère introuvable dans js/lang.js.');
  fs.writeFileSync(P('js/lang.js'), before[1].replace('  start();', '  LEVELS.forEach(l => (l.c || []).forEach(x => { const k = Array.isArray(x) ? 2 : \'t\'; if (FR_LIBELLES[x[k]]) x[k] = FR_LIBELLES[x[k]]; }));\n  start();'));
}
fs.writeFileSync(P('sw.js'), before[2].replace(/grand-plongeon-v[12]\b/, 'grand-plongeon-v3'));
// Vérification : le français se charge et aucun libellé d'origine ne reste.
let problem = '';
try {
  const c = { document: { documentElement: {} } }; vm.createContext(c);
  const left = vm.runInContext(['js/fr.js', 'js/lang.js', 'js/levels.js'].map(read).join('\n;\n') + '\n;const LEVELS = ZONES.flatMap(z => z.levels); langReady(() => {}); LEVELS.flatMap(l => (l.c || []).map(x => Array.isArray(x) ? x[2] : x.t)).filter(t => t && FR_LIBELLES[t] && FR_LIBELLES[t] !== t).length', c);
  if (left) problem = left + ' libellés non traduits';
} catch (e) { problem = e.message; }
const test = spawnSync(process.execPath, ['tests/levels.test.js'], { cwd: G, encoding: 'utf8' });
if (problem || test.status !== 0) { files.forEach((f, i) => fs.writeFileSync(P(f), before[i])); stop('échec, fichiers remis comme avant. ' + problem + test.stdout + test.stderr); }
const todo = levels.filter(l => !lessons[l.id]).map(l => l.id);
fs.writeFileSync(path.join(__dirname, '..', 'RAPPORT_FRANCAIS.md'), ['# Rapport français', '', test.stdout.trim(), '', `Libellés de tests traduits : ${en.length}`, `Leçons traduites : ${114 - todo.length} sur 114`, `Fichiers modifiés : ${files.join(', ')}`, '', '## Leçons restantes', todo.join(', '), '', '## Non fait', 'noms des auteurs, essai dans un navigateur.', ''].join('\n'));
console.log(`${test.stdout.trim()}\nLibellés : ${en.length} | leçons : ${114 - todo.length}/114`);
