// Contrôles finaux et rapport.
const fs = require('fs'), path = require('path'), vm = require('vm'), { spawnSync } = require('child_process');
const ROOT = path.join(__dirname, '..'), G = path.join(ROOT, 'grand-plongeon');
const R = f => fs.readFileSync(path.join(G, f), 'utf8');
const t = spawnSync(process.execPath, ['tests/levels.test.js'], { cwd: G, encoding: 'utf8' });
const c = { document: { documentElement: {} } }; vm.createContext(c);
const [L, todo, pages] = vm.runInContext(['fr', 'lang', 'levels', 'extra-robiko', 'extra-cd', 'extra-bip', 'extra-manuel', 'extra-bip-code', 'order'].map(f => R(`js/${f}.js`)).join('\n;\n') + '\n;const en = Object.fromEntries(ZONES.flatMap(z=>z.levels).map(l=>[l.id,l.l])); langReady(() => {}); [LEVELS.length, LEVELS.filter(l => FR_LECONS[l.id] && FR_LECONS[l.id].l === en[l.id]).length, LEVELS.filter(l => l.bip && l.bip.stage && l.d).length]', c);
const checks = [['198 activités', L === 198], ['test des solutions', t.status === 0], ['aperçus de page', pages > 0], ['projet en français', R('project/guide.html').includes('Créez votre propre application')], ['pas de doublon LICENSE', !fs.existsSync(path.join(ROOT, 'LICENSE (1)'))]];
const report = ['# Rapport v2', '', ...checks.map(([n, ok]) => `- ${ok ? 'OK' : 'ÉCHEC'} : ${n}`), '', `Aperçus : ${pages}. Leçons encore en anglais : ${todo}.`, '', 'Modifiés : js/extra-manuel.js, js/extra-bip.js, js/bip-runner.js, js/fr.js, js/lang.js, sw.js, manifest.webmanifest, project/ (3 fichiers), README.md, LICENSE.', '', 'Non fait : confirmation des auteurs, nom de l’assembleur, essai avec des débutants.', ''].join('\n');
fs.writeFileSync(path.join(ROOT, 'RAPPORT_V2.md'), report); console.log(report); process.exit(checks.every(x => x[1]) ? 0 : 1);
