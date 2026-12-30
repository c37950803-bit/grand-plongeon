// Commande unique, depuis le dossier parent : node tools_v2/apply.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), G = path.join(ROOT, 'grand-plongeon');
const stop = m => { console.error('ARRÊT : ' + m); process.exit(1); };
const P = f => path.join(G, f), read = f => fs.readFileSync(P(f), 'utf8');
if (!fs.existsSync(P('js/extra-manuel.js'))) stop('grand-plongeon/ (version 1) introuvable à côté de tools_v2/.');
const node = f => execFileSync(process.execPath, [path.join(__dirname, f)], { cwd: ROOT, stdio: 'inherit' });
const bump = () => fs.writeFileSync(P('sw.js'), read('sw.js').replace(/grand-plongeon-v\d+/, 'grand-plongeon-v5'));
// Version 2 déjà installée : seules les traductions (et le README) sont mises à jour.
if (read('js/extra-manuel.js').includes('// v2-final')) {
  node('francais.js'); bump();
  for (const dir of [ROOT, G]) fs.copyFileSync(path.join(__dirname, 'README.final.md'), path.join(dir, 'README.md'));
  execFileSync(process.execPath, [path.join(ROOT, 'tests_v2/verifie.js')], { stdio: 'inherit' });
  process.exit(0);
}
if (!read('js/extra-manuel.js').includes('// v2')) node('missions.js');
node('francais.js');
// Aperçu de départ des missions avec page (utilise l’aperçu déjà présent dans app.js).
fs.appendFileSync(P('js/extra-manuel.js'), `\n// v2-final\n{ const toD = n => [n[0], { ...n[1], ...('hidden' in n[1] ? { hidden: 'hidden' } : {}) }, n[2].filter(x => typeof x === 'string').join(' '), n[2].filter(x => typeof x !== 'string').map(toD)];\n  EXTRA_MANUEL.forEach(l => { if (l.bip && l.bip.stage) l.d = l.bip.stage.filter(x => typeof x !== 'string').map(toD); }); }\n`);
// Correction d'une erreur de la version 1 : console.log(undefined) affiche « undefined », pas une ligne vide.
fs.appendFileSync(P('js/extra-bip.js'), `\n{ const l = EXTRA_BIP.find(x => x.id === 'bip-lou-predire'); if (l) l.predict = ['10', '10', 'undefined']; }\n`);
// Projet final : pages en français (les textes du code restent, les exercices les attendent).
const sub = (f, pairs) => { let t = read(f); for (const [a, b] of pairs) t = t.split(a).join(b); fs.writeFileSync(P(f), t); };
sub('project/index.html', [['lang="en"', 'lang="fr"'], ['<title>Fish finder', '<title>Chercheur de poissons'], ['<h1>Fish finder', '<h1>Chercheur de poissons'], ['Name of a fish', 'Nom d’un poisson'], ['>Search<', '>Chercher<'], ['Loading...', 'Chargement…']]);
const guide = read('project/guide.html'), a = guide.indexOf('<main'), b = guide.indexOf('</main>') + 7;
if (a < 0 || b < 7) stop('project/guide.html inattendu.');
fs.writeFileSync(P('project/guide.html'), (guide.slice(0, a) + fs.readFileSync(path.join(__dirname, 'guide-fr.html'), 'utf8') + guide.slice(b)).replace('lang="en"', 'lang="fr"').replace(/<title>[^<]*<\/title>/, '<title>Créez votre propre application | Grand Plongeon</title>'));
sub('project/guide.js', [['This file did not load. Check your connection and open the page again.', 'Ce fichier n’a pas été chargé. Vérifiez la connexion et rouvrez la page.'], ['Code of', 'Code de']]);
// README et licence.
for (const dir of [ROOT, G]) { const f = path.join(dir, 'README.md'); if (fs.existsSync(f)) fs.copyFileSync(f, f + '.v1'); fs.copyFileSync(path.join(__dirname, 'README.final.md'), f);
  const l = path.join(dir, 'LICENSE'); if (fs.existsSync(l)) fs.writeFileSync(l, fs.readFileSync(l, 'utf8').replace('codedetective : [NOM À RETROUVER]', 'codedetective : zonasameh99-commits (à confirmer)').replace('robiko : [NOM À RETROUVER]', 'robiko : Rana Jaber (à confirmer)')); }
for (const dir of [ROOT, G]) fs.rmSync(path.join(dir, 'LICENSE (1)'), { force: true });
fs.writeFileSync(P('sw.js'), read('sw.js').replace(/grand-plongeon-v\d/, 'grand-plongeon-v5'));
execFileSync(process.execPath, [path.join(ROOT, 'tests_v2/verifie.js')], { stdio: 'inherit' });
