// tools/patch.js : applique les modifications aux fichiers copiés de deep-js (une seule fois).
const fs = require('fs');
const edit = (f, o, n) => { const t = fs.readFileSync(f, 'utf8').replace(/\r/g, ''); if (t.split(o).length !== 2) throw new Error(`${f} : repère introuvable ou double : ${o.slice(0, 60)}`); fs.writeFileSync(f, t.replace(o, () => n)); };

// 1. levels.js : la liste LEVELS est désormais construite par js/order.js
edit('js/levels.js', `const LEVELS = ZONES.flatMap((z, zi) => z.levels.map((l, i) => Object.assign(l, { zone: z, zi, i })));
LEVELS.forEach((l, n) => { l.n = n; });`, '');

// 2. index.html : charger les nouveaux fichiers après levels.js, couper toute connexion externe
edit('index.html', '<script src="js/levels.js" defer></script>', ['levels', 'extra-robiko', 'extra-cd', 'extra-bip', 'extra-manuel', 'order'].map(n => `<script src="js/${n}.js" defer></script>`).join('\n'));
fs.writeFileSync('index.html', fs.readFileSync('index.html', 'utf8').replace(/connect-src [^;"]+/, "connect-src 'self'"));

// 3. app.js : activités « Observer » et « Prédire »
edit('js/app.js', "  view = l; badLine = 0; ticket++;\n", "  view = l; badLine = 0; ticket++;\n" + "  if (l.quiz || l.predict) return quizLevel(l);" + '\n');
edit('js/app.js', 'async function run() {', "// Activités « Observer » (questions) et « Prédire » (sortie de la console).\nfunction quizLevel(l) {\n  document.title = `${l.t} | Deep JS`;\n  const form = l.quiz\n    ? l.quiz.map((q, i) => `<fieldset><legend>${q.q}</legend>${q.opts.map((o, j) => `<label><input type=\"radio\" name=\"q${i}\" value=\"${j}\"> ${o}</label><br>`).join('')}<p class=\"why\" hidden>${q.why}</p></fieldset>`).join('')\n    : `<p>La console affiche ${l.predict.length} ligne(s). Écrivez-les.</p><textarea id=\"guess\" rows=\"${l.predict.length + 1}\" spellcheck=\"false\"></textarea>`;\n  app.innerHTML = `<main class=\"level sea-${l.zone.who}\"><nav class=\"bar\"><a class=\"btn\" href=\"#map\">Carte</a><span>${l.zone.name}</span></nav><section class=\"lesson\"><h1>${esc(l.t)}</h1>${l.l}<pre>${paint(l.x)}</pre><p>${l.q}</p>${form}<button class=\"go\" id=\"check\">Vérifier</button><div id=\"out\" aria-live=\"polite\"></div></section></main>`;\n  let tries = 0;\n  $('#check').onclick = () => {\n    tries++;\n    const ok = l.quiz\n      ? l.quiz.every((q, i) => +($(`input[name=\"q${i}\"]:checked`)?.value ?? -1) === q.a)\n      : $('#guess').value.trim().split('\\n').map(s => s.trim()).join('\\n') === l.predict.join('\\n');\n    if (!ok) { $('#out').textContent = 'Pas encore. Relisez le code ligne par ligne.'; return; }\n    S.done[l.id] = Math.max(S.done[l.id] || 0, Math.max(1, 4 - tries));\n    S.days[dayKey()] = (S.days[dayKey()] || 0) + 1; local();\n    app.querySelectorAll('.why').forEach(p => { p.hidden = false; });\n    const nx = LEVELS[l.n + 1];\n    $('#out').innerHTML = `<div class=\"win\"><h2>Réussi !</h2>${l.why ? `<ul>${l.why.map(w => `<li>${w}</li>`).join('')}</ul>` : ''}<a class=\"btn\" href=\"#${nx ? nx.id : 'map'}\">Continuer</a></div>`;\n  };\n}\n" + 'async function run() {');

// 4. Pages imbriquées, champs cachés et form.reset() pour les missions Bip
edit('js/runner.js',
  "const build = ([t, a, txt]) => { const e = new El(t); for (const k in a) e.setAttribute(k, a[k]); if (txt) e.own = txt; return e; };",
  "const build = ([t, a, txt, kids]) => { const e = new El(t); for (const k in a) e.setAttribute(k, a[k]); if (txt) e.own = txt; (kids || []).forEach(n => e.append(build(n))); return e; };");
edit('js/runner.js',
  "      focus() {}\n",
  "      focus() {}\n      reset() { all(this).forEach(x => { if (x.__tag === 'input' || x.__tag === 'textarea') x.value = ''; }); }\n");
edit('js/runner.js',
  "x: clip(String(e.own)),",
  "x: clip(String(e.own)), h: !!e.hidden,");
edit('js/runner.js',
  "x: text(n?.x),",
  "x: text(n?.x), h: n?.h === true,");
edit('js/app.js',
  "else if (l.d) crt(l.d.map(([t, a, x]) => ({ t, c: a.class || '', x: x || '', v: '', k: [] })));",
  "else if (l.d) { const node = ([t, a, x, k = []]) => ({ t, c: a.class || '', x: x || '', v: '', h: !!a.hidden, k: k.map(node) }); crt(l.d.map(node)); }");
edit('js/app.js',
  "n.k.forEach(k => e.append(make(k))); return e;",
  "e.hidden = !!n.h; n.k.forEach(k => e.append(make(k))); return e;");

// 5. Fichiers remplacés en entier
for (const f of ['lang.js', 'count.js', 'install.js']) fs.copyFileSync(`tools/stubs/${f}`, `js/${f}`);
edit('js/app.js', "const langButton = short =>", "const langButton = () => ''; const oldLangButton = short =>");

// 6. sw.js : nouvelle liste de fichiers et nouveau cache
edit('sw.js', "const CACHE = 'deepjs';", "const CACHE = 'grand-plongeon-v1';");
edit('sw.js', "'js/arabic.js', ", "'js/extra-robiko.js', 'js/extra-cd.js', 'js/extra-bip.js', 'js/extra-manuel.js', 'js/order.js', ");
edit('sw.js', "'project/guide-ar.html', ", '');
console.log('Modifications appliquées.');

// 7. Français
fs.copyFileSync('tools/stubs/fr.js', 'js/fr.js');
edit('index.html', '<script src="js/lang.js" defer></script>', '<script src="js/fr.js" defer></script>\n<script src="js/lang.js" defer></script>');
edit('sw.js', "'js/lang.js', ", "'js/fr.js', 'js/lang.js', ");
let h = fs.readFileSync('index.html', 'utf8').replace('<html lang="en">', '<html lang="fr">').replace(/Deep JS: learn JavaScript by playing/g, 'Grand Plongeon : apprendre JavaScript en jouant').replace(/Dive into JavaScript/g, 'Plongez dans JavaScript').replace(/Write real code to steer a submarine and beat sea creatures\.[^<"]*/g, 'Écrivez du vrai code pour piloter un sous-marin.').replace(/Learn JavaScript from beginner to advanced[^"]*/, 'Apprendre JavaScript en français, des bases au niveau avancé.');
fs.writeFileSync('index.html', h);

// 8. Missions de code Bip
fs.copyFileSync('tools/stubs/bip-runner.js', 'js/bip-runner.js');
edit('js/runner.js', 'function buildWorker(level, code) {\n', 'function buildWorker(level, code) {\n  if (level.bip) return buildBip(level, code);\n');
edit('index.html', '<script src="js/order.js" defer></script>', '<script src="js/extra-bip-code.js" defer></script>\n<script src="js/order.js" defer></script>\n<script src="js/bip-runner.js" defer></script>');
edit('sw.js', "'js/order.js', ", "'js/extra-bip-code.js', 'js/bip-runner.js', 'js/order.js', ");
