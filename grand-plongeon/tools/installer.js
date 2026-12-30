// node tools/installer.js <dossier contenant deep-js, robiko, codedetective, javascript_avance>
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'); process.chdir(ROOT);
const stop = m => { console.error('ARRÊT : ' + m); process.exit(1); };
const from = process.argv[2] && path.resolve(process.argv[2]);
if (!from) stop('indiquez le dossier parent de vos projets.');
if (fs.existsSync('js')) stop('le jeu est déjà installé : rien n’est écrasé.');
const NEED = { 'deep-js': ['js/levels.js', 'fonts', 'icons'], robiko: ['levels.js'], codedetective: ['js/challenges.js'], javascript_avance: ['js/missions.js'] };
const found = {};
for (const [name, files] of Object.entries(NEED)) {
  const dir = [path.join(from, name), path.join(from, name, 'code-detective')].reverse().find(d => files.every(f => fs.existsSync(path.join(d, f))));
  if (!dir) stop(`dossier « ${name} » introuvable ou incomplet dans ${from} (attendu : ${files.join(', ')}).`);
  found[name] = dir;
  const to = name === 'codedetective' ? 'sources/codedetective/code-detective' : `sources/${name}`;
  fs.cpSync(dir, to, { recursive: true, filter: f => !['.git', 'node_modules'].includes(path.basename(f)) && !/\.(mp3|wav|ogg|m4a|apk)$/i.test(f) });
}
for (const f of ['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'fonts', 'icons', 'js', 'project']) fs.cpSync(`sources/deep-js/${f}`, f, { recursive: true });
for (const f of ['js/arabic.js', 'js/stats.js', 'js/stats.ar.js', 'project/guide-ar.html']) fs.rmSync(f, { force: true });
const node = f => execFileSync(process.execPath, f, { stdio: 'inherit' });
node(['tools/convert.js', 'sources']);
fs.copyFileSync('tools/stubs/extra-manuel.js', 'js/extra-manuel.js');
fs.copyFileSync('tools/order.js', 'js/order.js');
node(['tools/patch.js']);

// Pré-remplir les leçons à traduire : il ne reste qu'à remplacer l'anglais dans js/fr.js.
const vm = require('vm'), ctx = {}; vm.createContext(ctx);
const lessons = vm.runInContext(fs.readFileSync('js/levels.js', 'utf8') + ';ZONES.flatMap(z => z.levels)', ctx);
const block = lessons.map(l => `  ${JSON.stringify(l.id)}: ${JSON.stringify({ l: l.l, q: l.q, h: l.h }, null, 2)},`).join('\n');
fs.writeFileSync('js/fr.js', fs.readFileSync('js/fr.js', 'utf8').replace('const FR_LECONS = {\n', () => `const FR_LECONS = {\n${block}\n`));

// Liste transparente des fichiers utilisés.
const list = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? list(path.join(d, e.name)) : [path.join(d, e.name).split(path.sep).join('/')]);
const READ = ['deep-js/js/levels.js', 'robiko/levels.js', 'codedetective/code-detective/js/challenges.js', 'javascript_avance/js/schemas.js', 'javascript_avance/js/missions.js', 'javascript_avance/js/missions-formation.js', 'javascript_avance/js/missions-escale.js'];
fs.writeFileSync('FICHIERS_UTILISES.md', ['# Fichiers utilisés', '', 'Créé par `tools/installer.js`. Le projet 1302A-Group14 (Python) n’est pas utilisé. Aucun audio n’est copié.', '',
  '## Contenu lu dans les projets d’origine', '', ...READ.map(f => `- \`${f}\``), '', '## Copié de deep-js (certains sont ensuite modifiés par tools/patch.js)', '',
  ...['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'fonts', 'icons', 'project', 'js'].flatMap(f => fs.statSync(f).isDirectory() ? list(f) : [f]).map(f => `- \`${f}\``), ''].join('\n'));

// Indices pour les auteurs manquants (à vérifier par un humain, rien n’est écrit dans le README).
const hints = ['# Auteurs à retrouver et confirmer', ''];
for (const name of ['codedetective', 'robiko']) {
  let who = [];
  try { who = [...new Set(execFileSync('git', ['-C', found[name], 'log', '--format=%an <%ae>'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().split('\n'))]; } catch {}
  let url = ''; try { url = execFileSync('git', ['-C', found[name], 'remote', 'get-url', 'origin'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch {}
  hints.push(`## ${name}`, '', `- Signatures git : ${who.join(', ') || 'aucune, demander à la personne qui a fourni le dossier'}`, `- Dépôt : ${url || 'inconnu'}`, '');
}
fs.writeFileSync('AUTEURS_A_VERIFIER.md', hints.join('\n'));
node(['tests/levels.test.js']);
console.log('\nInstallé. À FAIRE : ouvrez AUTEURS_A_VERIFIER.md, retrouvez les noms manquants, puis : npx serve .');
