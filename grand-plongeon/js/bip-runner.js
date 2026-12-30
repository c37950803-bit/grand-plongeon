// js/bip-runner.js : missions de code Bip, jugées par leurs tests d'origine, dans le même bac à sable.
function buildBip(level, code) {
  const B = level.bip, c = level.c;
  const help = 'let silent=false; const near=(a,b)=>typeof a==="number"&&Math.abs(a-b)<1e-9, norm=s=>String(s).replace(/\\s+/g," ").trim(), logTexts=r=>r?r.logs.map(l=>norm(l.text)):[], hasText=(r,s)=>logTexts(r).includes(norm(s)), hasArg=(r,p)=>!!r&&r.logs.some(l=>l.args.some(a=>{try{return p(a)}catch{return false}})), V=(r,n)=>r&&r.vars?r.vars[n]:undefined; function allRuns(c,fn){for(const r of c.runs){const x=fn(r,r.scenario||{});if(x!==true)return x||false}return true}';
  const take = '{' + B.names.map(n => `${n}: typeof ${n} === "undefined" ? undefined : ${n}`).join(', ') + '}';
  let src = `"use strict";\nconst __kit = (${workerKit})(${JSON.stringify({ c, lines: code.split('\\n').length, offset: 0 })});\nself.onunhandledrejection = e => e.preventDefault();\n${help}\n(async () => { const __runs = [];\n`, offset = 0;
  B.runs.forEach((s, i) => {
    src += `{ const __l = [], __p = (...a) => { __l.push({ args: a, text: a.map(String).join(" ") }); __kit.console.log(...a); }, console = { log: __p, info: __p, warn: __p, error: __p };\n${s.prelude || ''}\n{\n`;
    if (!i) offset = src.split('\n').length - 1;
    src += `${code}\n;__runs.push({ logs: __l, vars: ${take}, scenario: ${JSON.stringify(s)} }); } }\n`;
  });
  src += `const __c = { code: ${JSON.stringify(code)}, runs: __runs, main: __runs[0] };\n` + B.tests.map((t, i) => `await __kit.test(${i}, async () => (${t})(__c) === true);`).join('\n') + `\n})().then(() => __kit.send(), e => __kit.send(e));`;
  return { src, offset };
}

// ---- v2 : missions Bip avec page. Mini page dans le bac à sable, tests d'origine. ----
function miniPage(tree) {
  class Ev { constructor(type) { this.type = type; this.defaultPrevented = false; } preventDefault() { this.defaultPrevented = true; } stopPropagation() { this.stop = true; } }
  class El {
    constructor(tag, attrs = {}) { this.tagName = tag.toUpperCase(); this.attrs = { ...attrs }; this.nodes = []; this.on = {}; this.parentNode = null; this.style = {}; this.value = attrs.value || ''; this.hidden = 'hidden' in attrs; }
    get firstChild() { const n = this.nodes[0]; return n === undefined ? null : n instanceof El ? n : { textContent: n }; }
    get children() { return this.nodes.filter(n => n instanceof El); }
    get textContent() { return this.nodes.map(n => n instanceof El ? n.textContent : n).join(''); }
    set textContent(v) { this.nodes = String(v) === '' ? [] : [String(v)]; }
    set innerHTML(v) { if (/<[a-z]/i.test(v)) throw new Error('innerHTML avec des balises n’est pas disponible ici : utilisez createElement.'); this.textContent = v; }
    get innerHTML() { return this.textContent; }
    get id() { return this.attrs.id || ''; }
    get className() { return this.attrs.class || ''; }
    set className(v) { this.attrs.class = String(v); }
    get classList() { const e = this, list = () => e.className.split(/\s+/).filter(Boolean), set = a => { e.className = a.join(' '); };
      const c = { contains: x => list().includes(x), add: (...x) => set([...new Set([...list(), ...x])]), remove: (...x) => set(list().filter(y => !x.includes(y))), toggle: x => { const has = c.contains(x); has ? c.remove(x) : c.add(x); return !has; } }; return c; }
    get dataset() { return Object.fromEntries(Object.entries(this.attrs).filter(([k]) => k.startsWith('data-')).map(([k, v]) => [k.slice(5), v])); }
    setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'hidden') this.hidden = true; if (k === 'value') this.value = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; if (k === 'hidden') this.hidden = false; }
    append(...n) { n.forEach(x => { if (x instanceof El) { x.remove(); x.parentNode = this; } this.nodes.push(x instanceof El ? x : String(x)); }); }
    appendChild(n) { this.append(n); return n; }
    remove() { const p = this.parentNode; if (p) p.nodes.splice(p.nodes.indexOf(this), 1); this.parentNode = null; }
    addEventListener(t, f) { (this.on[t] = this.on[t] || []).push(f); }
    dispatchEvent(ev) { ev.target = ev.target || this; for (let e = this; e && !ev.stop; e = e.parentNode) { ev.currentTarget = e; [...(e.on[ev.type] || []), e['on' + ev.type]].forEach(f => f && f.call(e, ev)); } return !ev.defaultPrevented; }
    click() { this.dispatchEvent(new Ev('click')); }
    reset() { this.querySelectorAll('input, textarea').forEach(x => { x.value = x.attrs.value || ''; }); }
    all() { return this.children.flatMap(c => [c, ...c.all()]); }
    matches(sel) { return sel.split(',').some(s => { const parts = s.trim().split(/\s+/); const one = (e, p) => (p.match(/\[[^\]]+\]|[.#]?[\w-]+/g) || []).every(t => {
      if (t[0] === '.') return e.classList.contains(t.slice(1)); if (t[0] === '#') return e.id === t.slice(1);
      if (t[0] === '[') { const [k, v] = t.slice(1, -1).split('='); return k in e.attrs && (v === undefined || e.attrs[k] === v.replace(/["']/g, '')); } return e.tagName === t.toUpperCase(); });
      if (!one(this, parts.pop())) return false; let e = this.parentNode; while (parts.length && e) { if (one(e, parts[parts.length - 1])) parts.pop(); e = e.parentNode; } return !parts.length; }); }
    querySelectorAll(s) { return this.all().filter(e => e.matches(s)); }
    querySelector(s) { return this.querySelectorAll(s)[0] || null; }
  }
  const build = n => { if (typeof n === 'string') return n; const e = new El(n[0], n[1]); e.append(...n[2].map(build)); return e; };
  const stage = build(['div', {}, tree]);
  const document = { querySelector: s => stage.querySelector(s), querySelectorAll: s => stage.querySelectorAll(s), getElementById: id => stage.all().find(e => e.id === id) || null, createElement: t => new El(t) };
  return { stage, document, Ev };
}
function buildStage(level, code) {
  const B = level.bip, c = level.c;
  const take = '{' + B.names.map(n => `${n}: typeof ${n} === "undefined" ? undefined : ${n}`).join(', ') + '}';
  const head = `"use strict";\nconst __kit = (${workerKit})(${JSON.stringify({ c, lines: code.split('\n').length, offset: 0 })});\nself.onunhandledrejection = e => e.preventDefault();\n${miniPage}\n${B.helpers}\nfunction freshRun() { const __pg = miniPage(${JSON.stringify(B.stage)}), __l = [], __p = (...a) => __l.push({ args: a, text: a.map(String).join(" ") }), console = { log: __p, info: __p, warn: __p, error: __p }, document = __pg.document, Event = __pg.Ev; Ev0 = Event;\n{\n`;
  const src = `${head}${code}\n;return { stage: __pg.stage, logs: __l, vars: ${take} }; } }\n(async () => { const __first = freshRun(); __first.logs.forEach(l => __kit.console.log(l.text)); const __c = { code: ${JSON.stringify(code)}, runs: [__first], main: __first };\n` + B.tests.map((t, i) => `await __kit.test(${i}, async () => (${t})(__c) === true);`).join('\n') + `\n})().then(() => __kit.send(), e => __kit.send(e));`;
  return { src, offset: head.split('\n').length - 1 };
}
const buildBipV1 = buildBip;
buildBip = (level, code) => level.bip.stage ? buildStage(level, code) : buildBipV1(level, code);
