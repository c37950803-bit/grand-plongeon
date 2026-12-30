// Lancer depuis le dossier parent : node tools_v2/apply.js
const fs = require('fs'), path = require('path'), vm = require('vm'), { spawnSync } = require('child_process');
const G = [path.resolve('grand-plongeon'), path.resolve('.')].find(d => fs.existsSync(path.join(d, 'js/extra-bip-code.js')));
const stop = m => { console.error('ARRÊT : ' + m); process.exit(1); };
if (!G) stop('grand-plongeon/ (version 1 installée) introuvable.');
const P = f => path.join(G, f), read = f => fs.readFileSync(P(f), 'utf8');
if (read('js/extra-manuel.js').includes('// v2')) stop('la version 2 est déjà installée : rien n’est modifié.');
const S = 'sources/javascript_avance/js/';
const src = ['schemas', 'missions', 'missions-formation', 'missions-escale', 'moteur'].map(n => read(S + n + '.js'));
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
const LEVELS = vm.runInContext(src.slice(0, 4).join('\n;\n') + '\n;LEVELS', ctx);
// Aides de test reprises telles quelles dans les sources de Bip.
const all = src.join('\n');
const grab = n => { const m = all.match(new RegExp(`^[ \\t]*(function ${n}\\b|const ${n} =)`, 'm')); if (!m) return ''; let i = m.index, out = '';
  for (const line of all.slice(i).split('\n')) { out += line + '\n'; try { new vm.Script(out); return out; } catch {} } return ''; };
const HELP = 'let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, " ").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0("submit"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\n' + ['visible', 'whichVisible', 'onlyVisible'].map(grab).join('\n');
const parse = html => { const root = [], stack = [root]; for (const [, close, tag, attrs, text] of String(html).matchAll(/<(\/)?([a-z][\w-]*)([^>]*)>|([^<]+)/gi)) {
  if (text !== undefined) { if (text.trim()) stack[stack.length - 1].push(text.replace(/\s+/g, ' ')); } else if (close) stack.pop();
  else { const a = {}; for (const [, k, v] of attrs.matchAll(/([\w-]+)(?:="([^"]*)")?/g)) a[k] = v || ''; const node = [tag, a, []]; stack[stack.length - 1].push(node); if (!/^(input|br|img|hr)$/i.test(tag)) stack.push(node[2]); } } return root; };
const esc = s => String(s).replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]));
const md = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
const runnerCtx = {}; vm.createContext(runnerCtx);
const miniPage = vm.runInContext(fs.readFileSync(path.join(__dirname, 'stage.js'), 'utf8').split('function buildStage')[0] + ';miniPage', runnerCtx);
const IDS = 'chemin-recuperer chemin-modifier chemin-supprimer pixa-predire pixa-completer pixa-mission malin-predire malin-completer malin-bouton malin-mission gazette-reparer gazette-compteur gazette-mission escale-predire escale-burger escale-reparer escale-mission'.split(' ');
const out = IDS.map(id => {
  const l = LEVELS.find(x => x.id === id) || stop('mission introuvable : ' + id);
  const o = { id: 'bip-' + id, t: l.title, l: `<p>${md(l.bip || '')}</p>`, q: (l.steps || []).map(md).join('<br>') || 'Lisez la page et le code.', h: md((l.hints || [])[0] || ''), c: [] };
  const page = l.stage ? `<p>La page :</p><pre><code>${esc(l.stage)}</code></pre>` : '';
  if (l.type === 'path') {
    const data = JSON.parse(JSON.stringify(l.data)), get = k => k.reduce((v, x) => v[x], data);
    const gets = [], need = new Set();
    l.tasks.forEach(t => { if (t.mode === 'get') { gets.push(get(t.target)); if (t.requireLength) need.add('length'); return; }
      const obj = get(t.target.slice(0, -1)), key = t.target[t.target.length - 1];
      if (t.mode === 'set') obj[key] = t.value; if (t.mode === 'push') { obj[key].push(t.value); need.add('push'); }
      if (t.mode === 'delete') { delete obj[key]; need.add('delete'); } if (t.mode === 'splice') { obj[key].splice(t.index === 'last' ? obj[key].length - 1 : t.index, 1); need.add('splice'); if (t.requireLength) need.add('length'); } });
    o.q = l.tasks.map((t, i) => `${i + 1}. ${md(t.q)}`).join('<br>') + (gets.length ? '<br>Rangez chaque réponse dans r1, r2…' : '');
    o.l += `<pre><code>${esc('const boutique = ' + JSON.stringify(l.data, null, 2))}</code></pre>`;
    o.b = `const boutique = ${JSON.stringify(l.data)};`;
    o.s = gets.length ? gets.map((_, i) => `let r${i + 1};`).join('\n') + '\n' : '// Modifiez boutique ici\n';
    o.a = l.tasks.map((t, i) => { const p = 'boutique' + t.target.map(k => typeof k === 'number' ? `[${k}]` : `.${k}`).join('');
      if (t.mode === 'get') return `let r${i + 1} = ${t.requireLength ? p.replace(/\[\d+\]$/, '[boutique.rayons[1].produits.length - 1]') : p};`;
      if (t.mode === 'set') return `${p} = ${JSON.stringify(t.value)};`; if (t.mode === 'push') return `${p}.push(${JSON.stringify(t.value)});`; if (t.mode === 'delete') return `delete ${p};`;
      return `${p}.splice(${t.index === 'last' ? p + '.length - 1' : t.index}, 1);`; }).join('\n');
    o.c = gets.length ? gets.map((v, i) => [`r${i + 1}`, v, `Réponse ${i + 1}`]) : [['boutique', data, 'La boutique est dans l’état demandé']];
    need.forEach(w => o.c.push({ m: w, t: `Vous utilisez ${w}` }));
    return o;
  }
  o.l += page;
  if (l.type === 'predict') { const pg = miniPage(parse(l.stage)), logs = [];
    vm.runInNewContext(l.code, { document: pg.document, console: { log: (...v) => logs.push(v.map(String).join(' ')) } });
    return Object.assign(o, { x: l.code, predict: logs, why: (l.explain || []).map(md) }); }
  o.a = l.type === 'fill' ? l.template.replace(/\{\{(.*?)\}\}/g, '$1') : l.solution;
  o.s = l.type === 'fill' ? l.template.replace(/\{\{(.*?)\}\}/g, '___') : l.starter || '';
  o.c = l.goals.map(g => { const t = g.label.replace(/[`*]/g, ''); return [t, true, t]; });
  const names = [...new Set([...o.a.matchAll(/^\s*(?:let|const|var|function)\s+([A-Za-z_$][\w$]*)/gm)].map(m => m[1]))];
  o.bip = { stage: parse(l.stage || ''), names, helpers: HELP, tests: l.goals.map(g => String(g.test)) };
  return o;
});
const touched = ['js/extra-manuel.js', 'js/bip-runner.js', 'sw.js', 'manifest.webmanifest'];
touched.forEach(f => fs.copyFileSync(P(f), P(f) + '.v1'));
fs.appendFileSync(P('js/extra-manuel.js'), `\n// v2\nEXTRA_MANUEL.push(...${JSON.stringify(out, null, 1)});\n`);
fs.appendFileSync(P('js/bip-runner.js'), fs.readFileSync(path.join(__dirname, 'stage.js'), 'utf8'));
fs.writeFileSync(P('sw.js'), read('sw.js').replace('grand-plongeon-v1', 'grand-plongeon-v2'));
const man = JSON.parse(read('manifest.webmanifest'));
Object.assign(man, { name: 'Grand Plongeon', short_name: 'Plongeon', description: 'Apprendre JavaScript en français, en jouant.', lang: 'fr' });
fs.writeFileSync(P('manifest.webmanifest'), JSON.stringify(man, null, 2) + '\n');
const test = spawnSync(process.execPath, ['tests/levels.test.js'], { cwd: G, encoding: 'utf8' });
const ok = test.status === 0 && test.stdout.includes('198 activités OK');
if (!ok) { touched.forEach(f => fs.copyFileSync(P(f) + '.v1', P(f))); }
touched.forEach(f => fs.rmSync(P(f) + '.v1'));
const removed = false;

fs.writeFileSync(path.join(__dirname, '..', 'RAPPORT_MISSIONS.md'), ['# Rapport v2', '', ok ? 'Réussi.' : 'ÉCHEC : les fichiers de la version 1 ont été remis.', '', '## Test', '```', (test.stdout + test.stderr).trim(), '```', '',
  '## Fichiers modifiés', ...(ok ? [...touched, ...(removed ? ['LICENSE (1) supprimé'] : [])] : ['aucun']).map(f => '- ' + f), '', `Activités ajoutées : ${ok ? out.length : 0}`, '',
  '## Non fait', '- Traduction des 114 leçons (js/fr.js) et des libellés de tests de deep-js', '- Traduction de project/', '- Noms des auteurs : à confirmer par un humain', '- Essai dans un navigateur', ''].join('\n'));
console.log((test.stdout + test.stderr).trim()); process.exit(ok ? 0 : 1);
