// Usage : node tools/convert.js <dossier-des-sources>  -> écrit js/extra-*.js
const fs = require('fs'), vm = require('vm'), path = require('path');
const SRC = process.argv[2] || '..';
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
const get = (files, expr) => { const c = { console: { log() {} } }; c.window = c; vm.createContext(c);
  return vm.runInContext(files.map(read).join('\n;\n') + '\n;' + expr, c); };
const esc = s => String(s).replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]));
const md = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const write = (name, key, list) => { fs.mkdirSync('js', { recursive: true });
  fs.writeFileSync(`js/extra-${name}.js`, `const ${key} = ${JSON.stringify(list, null, 1)};\n`); };

// ---------- codedetective : 20 enquêtes ----------
const CD_FR = [
 ['Le crime de syntaxe','La fonction refuse de démarrer.'],['L’accolade disparue','Le classement plante avant de répondre.'],
 ['La mauvaise variable','Un nom utilisé n’existe pas.'],['La condition inversée','Des mineurs passent le contrôle.'],
 ['La boucle trop courte','La somme de 1 à n est fausse.'],['Le tableau trop loin','La caisse plante sur le dernier article.'],
 ['La fiche absente','La fonction plante quand l’utilisateur manque.'],['La boucle sans fin','Le compte à rebours ne s’arrête jamais.'],
 ['Le faux maximum','La fonction renvoie souvent le premier nombre.'],['Le mystère de la portée','Trois compteurs donnent le même résultat.'],
 ['La promesse non attendue','La fonction rend un résultat faux au lieu du double.'],['La course désordonnée','Les étapes ne sont pas attendues.'],
 ['La fuite de mémoire','La suppression d’un écouteur fait l’inverse.'],['La récursion sans fond','La pile d’appels déborde.'],
 ['L’état corrompu','La remise modifie la commande d’origine.'],['Le bug fantôme','Les nombres en texte se collent.'],
 ['L’échec silencieux','La division par zéro passe inaperçue.'],['La panne en production','La fusion des réglages vise le mauvais objet.'],
 ['La course contre la montre','La fonction attend le plus lent.'],['Le bug impossible','Tous les badges ont le même rang.']];
const call = (ch, t) => { const args = (Array.isArray(t.input) ? t.input : [t.input]).map(a => JSON.stringify(a)).join(', ');
  const name = ch.functionUnderTestOverride || ch.functionName;
  return ch.setupCode ? `(() => { ${ch.setupCode}\n return ${name}(${args}); })()` : `${name}(${args})`; };
const cd = get(['codedetective/code-detective/js/challenges.js'], 'CHALLENGES').map((c, i) => ({
  id: 'cd-' + String(c.id).padStart(2, '0'), t: 'Enquête : ' + CD_FR[i][0],
  l: `<p><b>Dossier ${i + 1}.</b> ${CD_FR[i][1]}</p>`, q: 'Trouvez le bug et corrigez-le sans changer le nom de la fonction.',
  s: c.buggyCode, a: c.correctCode, h: 'Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.',
  c: [...c.visibleTests.map((t, n) => [call(c, t), t.expected, `Cas visible ${n + 1}`]),
      ...c.hiddenTests.map((t, n) => [call(c, t), t.expected, `Cas caché ${n + 1}`])] }));
write('cd', 'EXTRA_CD', cd);

// ---------- robiko : 12 missions de grille ----------
const RO = [ // [planète, mission, id, titre, consigne]
 [1,1,'ro-01','Premier ordre','Amenez le sous-marin sur l’écoutille.'],
 [2,1,'ro-02','L’ordre des lignes','Suivez le couloir sans toucher les rochers.'],
 [7,2,'ro-03','La fonction qui grimpe','Créez climb() et montez l’escalier.'],
 [3,1,'ro-04','Pourquoi répéter ?','Utilisez une boucle for.'],[3,2,'ro-05','Le compteur i','Avancez et affichez i à chaque tour.'],
 [3,3,'ro-06','Deux ordres par tour','Descendez l’escalier avec une boucle.'],[3,4,'ro-07','Deux boucles de suite','Une boucle par ligne droite.'],
 [6,2,'ro-08','Tant que c’est libre','Utilisez while et sub.canMove.'],[6,3,'ro-09','Plusieurs directions','Enchaînez trois boucles while.'],
 [6,4,'ro-10','Compter ses pas','Comptez vos pas et affichez le total.'],
 [9,2,'ro-11','Toutes les perles','Écrivez walk(dir) et ramassez toutes les perles.'],
 [9,3,'ro-12','La grande mission','Parcourez une liste de directions avec walk(dir).']];
const port = code => code.replace(/\n[ \t]*if \(gemHere\(\)\) \{[^}]*\}/g, '')
  .replace(/\nlet total = 0;/, '').replace(/say\(total\)/, 'console.log(sub.pearls)')
  .replace(/\bsay\(/g, 'console.log(').replace(/\bmove\((\w+)\)/g, 'sub[$1]()')
  .replace(/(?<![\w.])canMove\(/g, 'sub.canMove(').replace(/(?<![\w.])(right|left|up|down)\(\)/g, 'sub.$1()');
const PL = get(['robiko/levels.js'], 'PLANETS');
write('robiko', 'EXTRA_RO', RO.map(([p, m, id, t, q]) => { const x = PL[p - 1].missions[m - 1], a = port(x.solution);
  return { id, t, l: `<p>${q}</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>`,
    q, h: 'Comptez les cases sur la carte avant d’écrire.', s: '// Écrivez votre code ici\n', a,
    g: x.map.map(r => r.replace('R', 'S').replace('G', 'E').replace(/\*/g, 'o')), c: [] }; }));

// ---------- Bip Agence : 22 activités « Observer » et « Prédire » ----------
const B = ['schemas', 'missions', 'missions-formation', 'missions-escale'].map(n => `javascript_avance/js/${n}.js`);
const bip = get(B, 'LEVELS').filter(l => l.type === 'observe' || (l.type === 'predict' && !l.stage)).map(l => {
  const o = { id: 'bip-' + l.id, t: l.title, l: `<p>${md(l.bip || '')}</p>`, q: 'Lisez le code, puis répondez.', x: l.code, h: '', c: [] };
  if (l.type === 'observe') o.quiz = l.questions.map(q => ({ q: md(q.q), opts: q.opts.map(md), a: q.a, why: md(q.why) }));
  else { const out = []; vm.runInNewContext(l.code, { console: { log: (...v) => out.push(v.join(' ')) } });
    o.predict = out; o.why = (l.explain || []).map(md); }
  return o; });
write('bip', 'EXTRA_BIP', bip);
console.log('codedetective', cd.length, '| robiko', RO.length, '| bip', bip.length);

// ---------- Bip Agence : missions de code sans page ----------
const code = get(B, 'LEVELS').filter(l => ['fill', 'fix', 'write', 'real'].includes(l.type) && !l.stage && l.id !== 'pain-mission').map(l => {
  const a = l.type === 'fill' ? l.template.replace(/\{\{(.*?)\}\}/g, '$1') : l.solution;
  const s = l.type === 'fill' ? l.template.replace(/\{\{(.*?)\}\}/g, '___') : l.starter;
  const runs = (l.scenarios || [{}]).map(x => ({ ...x, prelude: x.prelude || l.prelude || '' }));
  const pre = runs[0].prelude;
  const names = [...new Set([...(pre + '\n' + a).matchAll(/^\s*(?:let|const|var|function)\s+([A-Za-z_$][\w$]*)/gm)].map(m => m[1]))];
  return { id: 'bip-' + l.id, t: l.title, l: `<p>${md(l.bip || '')}</p>`,
    q: (l.steps || []).map(md).join('<br>') || 'Complétez ou réparez le code.', h: md((l.hints || [])[0] || ''),
    x: pre || undefined, s, a, c: l.goals.map(g => [g.label.replace(/[`*]/g, ''), true, g.label.replace(/[`*]/g, '')]),
    bip: { names, runs, tests: l.goals.map(g => String(g.test)) } };
});
write('bip-code', 'EXTRA_BIPCODE', code);
console.log('missions de code', code.length);
