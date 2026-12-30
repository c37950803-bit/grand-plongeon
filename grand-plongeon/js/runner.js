// Runs the player's code in a Web Worker, so an endless loop can never freeze the page.
// This function is turned into text and becomes the first part of the worker.
function workerKit(LV) {
  // The player's code may only calculate and print. Take away everything that reaches the network,
  // saved data or other tabs, and keep the reply channel private so results cannot be faked.
  const reply = self.postMessage.bind(self), clip = s => s.length > 10000 ? s.slice(0, 10000) + '… (cut, too long)' : s;
  for (const k of ['postMessage', 'fetch', 'XMLHttpRequest', 'WebSocket', 'WebSocketStream', 'WebTransport', 'EventSource', 'importScripts', 'indexedDB', 'caches', 'cookieStore', 'navigator', 'BroadcastChannel', 'MessageChannel', 'Worker', 'SharedWorker', 'Notification'])
    for (let o = self; o; o = Object.getPrototypeOf(o)) if (Object.hasOwn(o, k)) { delete o[k]; if (Object.hasOwn(o, k)) Object.defineProperty(o, k, { value: undefined }); }
  const logs = [], results = [], trace = [];
  let room = 50000;
  const show = (v, d = 0) => {
    if (typeof v === 'string') return d ? JSON.stringify(v) : v;
    if (typeof v === 'function') return /^class/.test(String(v)) ? `[class ${v.name}]` : `[function ${v.name || 'arrow'}]`;
    if (v instanceof Error) return `${v.name}: ${v.message}`;
    if (v instanceof Promise) return '[a Promise, did you forget await?]';
    if (v instanceof Date) return String(v);
    if (v === null || typeof v !== 'object') return Object.is(v, -0) ? '0' : String(v);
    if (d > 3) return '…';
    if (Array.isArray(v)) return `[${v.slice(0, 50).map(x => show(x, d + 1)).join(', ')}]`;
    if (v instanceof Map) return `Map ${show(Object.fromEntries(v), d + 1)}`;
    if (v instanceof Set) return `Set ${show([...v], d + 1)}`;
    if (v.__tag) return `<${v.__tag}>`;
    const k = Object.keys(v), n = v.constructor && v.constructor.name;
    return (n && n !== 'Object' ? n + ' ' : '') + (k.length ? `{ ${k.map(x => `${x}: ${show(v[x], d + 1)}`).join(', ')} }` : '{}');
  };
  const same = (a, b) => {
    if (a === b || Number.isNaN(a) && Number.isNaN(b)) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false;
    const k = Object.keys(a), j = Object.keys(b);
    return k.length === j.length && k.every(x => x in b && same(a[x], b[x]));
  };
  const put = (...a) => { if (logs.length >= 200 || room <= 0) return; const s = clip(a.map(v => clip(show(v, typeof v === 'string' ? 0 : 1))).join(' ')); room -= s.length; logs.push(s); };
  const console = { log: put, info: put, warn: put, error: put, debug: put, table: put };

  let sub;
  if (LV.g) {
    const G = LV.g, H = G.length, W = G[0].length, D = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] };
    let y = G.findIndex(r => r.includes('S')), x = G[y].indexOf('S'), got = new Set();
    const free = (a, b) => a >= 0 && b >= 0 && a < W && b < H && G[b][a] !== '#';
    const go = name => (n = 1) => {
      if (typeof n !== 'number' || !(n >= 0)) throw new Error(`sub.${name}() needs a number, but got ${show(n, 1)}`);
      for (let i = 0; i < n; i++) {
        const [dx, dy] = D[name];
        if (trace.length > 300) throw new Error('That is too many moves. Check your loop.');
        if (!free(x + dx, y + dy)) { trace.push([x + dx, y + dy, 1]); throw new Error(`The submarine hit a rock going ${name}`); }
        x += dx; y += dy; trace.push([x, y]);
        if (G[y][x] === 'o') got.add(x + ',' + y);
      }
    };
    sub = { right: go('right'), left: go('left'), up: go('up'), down: go('down'), canMove: d => { if (!D[d]) throw new Error('canMove needs "right", "left", "up" or "down"'); return free(x + D[d][0], y + D[d][1]); }, get pearls() { return got.size; } };
    LV.end = () => {
      const all = G.join('').split('o').length - 1;
      results.push({ t: 'Pearls collected', ok: got.size === all, want: String(all), got: String(got.size) }, { t: 'Parked on the hatch', ok: G[y][x] === 'E' });
    };
  }

  let root, document;
  if (LV.d) {
    const all = e => e.children.flatMap(c => [c, ...all(c)]);
    const one = (e, s) => { const m = s.match(/[#.]?[\w-]+/g) || []; return m.join('') === s && m.every(p => p[0] === '#' ? e.id === p.slice(1) : p[0] === '.' ? e.classList.contains(p.slice(1)) : e.__tag === p.toLowerCase()); };
    const hit = (e, s) => s.split(',').some(q => { const p = q.trim().split(/\s+/); if (!one(e, p.pop())) return false; let u = e.parentElement; while (p.length && u) { if (one(u, p[p.length - 1])) p.pop(); u = u.parentElement; } return !p.length; });
    const camel = k => k.slice(5).replace(/-(\w)/g, (m, c) => c.toUpperCase());
    class El {
      constructor(t) { this.__tag = t.toLowerCase(); this.id = ''; this.children = []; this.parentElement = null; this.value = ''; this.style = {}; this.dataset = {}; this.own = ''; this.on = {}; this.cls = new Set();
        const c = this.cls; this.classList = { add: (...n) => n.forEach(x => c.add(x)), remove: (...n) => n.forEach(x => c.delete(x)), contains: x => c.has(x), toggle: (x, f) => { const on = f === undefined ? !c.has(x) : !!f; on ? c.add(x) : c.delete(x); return on; } }; }
      get tagName() { return this.__tag.toUpperCase(); }
      get className() { return [...this.cls].join(' '); }
      set className(v) { this.cls.clear(); String(v).split(/\s+/).filter(Boolean).forEach(x => this.cls.add(x)); }
      get textContent() { return this.own + this.children.map(c => c.textContent).join(''); }
      set textContent(v) { this.children.forEach(c => { c.parentElement = null; }); this.children = []; this.own = String(v); }
      get innerText() { return this.textContent; } set innerText(v) { this.textContent = v; }
      set innerHTML(v) { if (/</.test(v)) throw new Error('innerHTML with tags is not part of this level. Use createElement.'); this.textContent = v; }
      get innerHTML() { return this.textContent; }
      append(...n) { for (const c of n) if (c instanceof El) { c.remove(); c.parentElement = this; this.children.push(c); } else this.own += c; }
      replaceChildren(...n) { this.textContent = ''; this.append(...n); }
      prepend(c) { c.remove(); c.parentElement = this; this.children.unshift(c); }
      appendChild(c) { this.append(c); return c; }
      remove() { const p = this.parentElement; if (p) p.children = p.children.filter(c => c !== this); this.parentElement = null; }
      setAttribute(k, v) { if (k === 'class') this.className = v; else if (k.startsWith('data-')) this.dataset[camel(k)] = String(v); else this[k] = String(v); }
      closest(s) { let e = this; while (e && !hit(e, s)) e = e.parentElement; return e; }
      matches(s) { return hit(this, s); }
      getAttribute(k) { return k === 'class' ? this.className : k.startsWith('data-') ? this.dataset[camel(k)] ?? null : this[k] ?? null; }
      addEventListener(k, f) { if (typeof f !== 'function') throw new Error('addEventListener needs a function as its second value. Do not call it with ().'); (this.on[k] ||= []).push(f); }
      removeEventListener(k, f) { this.on[k] = (this.on[k] || []).filter(x => x !== f); }
      dispatchEvent(ev) { (this.on[ev.type] || []).forEach(f => f.call(this, ev)); if (typeof this['on' + ev.type] === 'function') this['on' + ev.type](ev); if (this.parentElement) this.parentElement.dispatchEvent(ev); return true; }
      click() { this.dispatchEvent({ type: 'click', target: this, preventDefault() {} }); }
      focus() {}
      reset() { all(this).forEach(x => { if (x.__tag === 'input' || x.__tag === 'textarea') x.value = ''; }); }
      querySelectorAll(s) { return all(this).filter(e => hit(e, s)); }
      querySelector(s) { return this.querySelectorAll(s)[0] || null; }
    }
    const build = ([t, a, txt, kids]) => { const e = new El(t); for (const k in a) e.setAttribute(k, a[k]); if (txt) e.own = txt; (kids || []).forEach(n => e.append(build(n))); return e; };
    root = new El('body'); LV.d.forEach(n => root.append(build(n)));
    document = { body: root, createElement: t => new El(t), querySelector: s => root.querySelector(s), querySelectorAll: s => root.querySelectorAll(s), getElementById: i => root.querySelector('#' + i) };
  }
  // Runs the player's files like modules: each file has its own names, and runs once when it is first imported.
  const mods = () => {
    const def = {};
    let made = {};
    const load = async (name, from) => {
      const n = String(name).replace(/^\.\//, '');
      if (from && !String(name).startsWith('./')) throw new Error(`Start the address in ${from} with ./ like "./${n}"`);
      if (!Object.hasOwn(def, n)) throw new Error(`There is no file called "${n}"`);
      const m = made[n];
      if (m) { if (!m.ready) throw new Error(`${n} and ${from} import each other. One of them must not import the other.`); return m.out; }
      const mine = made[n] = { out: {}, ready: false };
      await def[n](o => Object.assign(mine.out, o), async (file, ...want) => {
        const out = await load(file, n), lost = want.find(w => !Object.hasOwn(out, w));
        if (lost) throw new Error(`${String(file).replace('./', '')} does not export "${lost}". Write export in front of it.`);
        return out;
      });
      mine.ready = true;
      return mine.out;
    };
    return { def: (n, f) => { def[n] = f; }, load: n => load(n), again: n => { made = {}; return load(n); } };
  };
  let nodes = 0;
  const tree = e => ({ t: e.__tag, c: clip(e.className), x: clip(String(e.own)), h: !!e.hidden, v: clip(String(e.value)), k: e.children.slice(0, 500 - nodes).map(c => { nodes++; return tree(c); }) });

  const test = async (i, fn) => {
    const [ex, want, t] = LV.c[i]; let got, err;
    try { got = await fn(); } catch (e) { err = e; }
    results.push({ t: t || ex, code: !t, ok: !err && same(got, want), want: show(want, 1), got: clip(err ? show(err) : show(got, 1)) });
  };
  const send = err => {
    let line = 0;
    if (err) for (const m of String(err.stack || '').matchAll(/:(\d+):\d+/g)) { const n = +m[1] - LV.offset; if (n > 0 && n <= LV.lines) { line = n; break; } }
    reply({ logs, results, trace, dom: root && root.children.map(tree), err: err ? { name: err.name || 'Error', msg: clip(String(err.message ?? err)), line } : null });
  };
  return { console, sub, document, logs, mods, test, send, end: () => LV.end && LV.end() };
}

// Turns import and export lines into calls to the file loader above. Every line keeps its number, for error messages.
function bundle(names, code) {
  const list = s => s.split(',').map(x => x.trim()).filter(Boolean).map(x => x.split(/\s+as\s+/)), rows = s => '\n'.repeat(s.split('\n').length - 1);
  let end = '', out = '';
  cutFiles(names, code).forEach((text, i) => {
    const give = [];
    text = text
      .replace(/^[ \t]*export[ \t]+(async[ \t]+function[ \t]*\*?|function[ \t]*\*?|class|const|let)[ \t]*([\w$]+)/gm, (m, kind, name) => { give.push(name); return `${kind} ${name}`; })
      .replace(/^[ \t]*export[ \t]*\{([^}]*)\}/gm, (m, s) => { give.push(...list(s).map(([a, b]) => b ? `${b}: ${a}` : a)); return rows(m); })
      .replace(/^[ \t]*import\s*\{([^}]*)\}\s*from\s*(["'][^"'\n]*["'])/gm, (m, s, file) => `const { ${list(s).map(([a, b]) => b ? `${a}: ${b}` : a).join(', ')} } = await __imp(${[file, ...list(s).map(([a]) => JSON.stringify(a))].join(', ')})${rows(m)}`)
      .replace(/^[ \t]*import[ \t]*(["'][^"'\n]*["'])/gm, (m, file) => `await __imp(${file})`);
    out += `${end}__mods.def(${JSON.stringify(names[i])}, async (__exp, __imp) => {\n${text}\n`;
    end = `;__exp({ ${give.join(', ')} }); }); `;
  });
  return out + end;
}

function buildWorker(level, code) {
  if (level.bip) return buildBip(level, code);
  const c = level.c || [], tests = c.map((k, i) => Array.isArray(k) ? `await __kit.test(${i}, async () => (${k[0]}));` : '').join('\n');
  const conf = { g: level.g, d: level.d, c, lines: code.split('\n').length };
  // JSON drops undefined, so expected values are written as code instead.
  conf.c = c.map(k => Array.isArray(k) ? k : 0);
  const js = JSON.stringify({ ...conf, c: 0 }), exp = '[' + conf.c.map(k => k ? `[${JSON.stringify(k[0])}, ${k[1] === undefined ? 'undefined' : JSON.stringify(k[1])}, ${JSON.stringify(k[2] || '')}]` : 0).join(',') + ']';
  const head = `"use strict";\nconst __LV = ${js}; __LV.c = ${exp}; __LV.offset = 0;\nconst __kit = (${workerKit})(__LV);\nself.onunhandledrejection = e => e.preventDefault();\n(async (console, sub, document, __logs) => {\n${level.f ? 'const __mods = __kit.mods(), __file = __mods.load;\n' : ''}${level.b || ''}\n{\n`;
  const offset = head.split('\n').length - 1;
  const src = head.replace('__LV.offset = 0', () => `__LV.offset = ${offset}`) + (level.f ? `${bundle(level.f, code)}${level.check ? '' : '\nawait __file("main.js");'}` : code) + `\n;${tests}\n__kit.end();\n}\n})(__kit.console, __kit.sub, __kit.document, __kit.logs).then(() => __kit.send(), e => __kit.send(e || new Error("Something was thrown")));`;
  return { src, offset };
}

const EXPLAIN = [
  [/(\S+) is not defined/, m => say('JavaScript does not know the name “{0}”. Check the spelling and capital letters, and that you created it. Text needs quotes.', m[1])],
  [/Assignment to constant/, () => say('You tried to change a const. Use let for values that change.')],
  [/before initialization/, () => say('You used a variable above the line that creates it.')],
  [/has already been declared/, () => say('This name was created twice. Write const or let only the first time.')],
  [/(\S+) is not a function/, m => say('“{0}” is not something you can call with (). Check the spelling.', m[1])],
  [/properties of (undefined|null)/, m => say('The value before the dot is {0}, so it has nothing inside.', m[1])],
  [/Maximum call stack/, () => say('The function calls itself forever. Add a case where it stops.')],
  [/Cannot use import statement/, () => say('Write it like this: {0}', 'import { name } from "./file.js";')],
  [/Unexpected token 'export'/, () => say('Write export in front of function, const or class, like this: {0}', 'export function go() { }')],
  [/await is only valid/, () => say('Put async before the function that uses await.')],
];
function explain(err) {
  for (const [re, f] of EXPLAIN) { const m = err.msg.match(re); if (m) return f(m); }
  return err.name === 'SyntaxError' ? say('JavaScript could not read the code. Look for a missing bracket, quote or comma on this line or the one above.') : '';
}

// Never trust the worker: rebuild its message from plain text, whole numbers and true/false only.
function safeResult(r) {
  r = r && typeof r === 'object' ? r : {};
  const list = (v, max) => Array.isArray(v) ? v.slice(0, max) : [], text = v => String(v ?? '').slice(0, 10100), int = v => Number.isInteger(v) ? v : 0;
  let nodes = 0;
  const node = (n, d) => { nodes++; return { t: text(n?.t), c: text(n?.c), x: text(n?.x), h: n?.h === true, v: text(n?.v), k: d > 50 ? [] : list(n?.k, 500).filter(() => nodes < 1000).map(k => node(k, d + 1)) }; };
  return {
    logs: list(r.logs, 200).map(text),
    results: list(r.results, 100).map(x => ({ t: text(x?.t), code: x?.code === true, ok: x?.ok === true, want: x?.want === undefined ? undefined : text(x.want), got: text(x?.got) })),
    trace: list(r.trace, 400).map(t => [int(t?.[0]), int(t?.[1]), t?.[2] ? 1 : 0]),
    dom: Array.isArray(r.dom) ? list(r.dom, 500).map(n => node(n, 0)) : null,
    err: r.err ? { name: text(r.err.name), msg: text(r.err.msg), line: int(r.err.line) } : null,
  };
}

// A missing bracket in one file is often noticed only in the next one. Read each file alone to find where it really is.
async function blame(names, code, err) {
  const parts = cutFiles(names, code);
  for (let i = 0, start = 0; i < names.length; i++) {
    const n = parts[i].split('\n').length, one = packFiles(names, parts.map((p, j) => j === i ? p : p.replace(/.+/g, '')));
    const r = await runCode({ f: names, c: [], check: true }, one);
    if (r.err) return { ...r.err, line: r.err.line > start && r.err.line <= start + n + 1 ? r.err.line : start + 1 + n };
    start += n + 1;
  }
  return err;
}

function runCode(level, code) {
  const { src, offset } = buildWorker(level, code), lines = code.split('\n').length;
  const plain = code.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '');
  return new Promise(done => {
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    let w, timer;
    const finish = r => {
      clearTimeout(timer); if (w) w.terminate(); URL.revokeObjectURL(url);
      r = safeResult(r);
      for (const k of level.c || []) if (!Array.isArray(k)) r.results.push({ t: k.t, ok: new RegExp(k.m).test(plain) });
      const need = (level.c || []).length + (level.g ? 2 : 0);
      if (!r.err && r.results.length < need) r.err = { name: 'Error', msg: 'Your code stopped before the checks could run. Remove any return that is outside a function.', line: 0 };
      r.win = !r.err && need > 0 && r.results.every(x => x.ok);
      done(r);
    };
    timer = setTimeout(() => finish({ err: { name: 'Stopped', msg: 'Your code ran for too long. Is there a loop that never ends?', line: 0 } }), 4000);
    try { w = new Worker(url); } catch (e) { return finish({ err: { name: 'Error', msg: 'This browser would not start the code runner.', line: 0 } }); }
    w.onmessage = e => finish(e.data);
    w.onerror = e => {
      e.preventDefault();
      const n = (e.lineno || 0) - offset, inside = n > 0 && n <= lines;
      const msg = (e.message || 'The code could not start').replace(/^Uncaught /, '');
      const err = { name: 'SyntaxError', msg: inside ? msg : 'SyntaxError: something is not closed. Count your brackets { } ( ) and quotes.', line: inside ? n : 0 };
      if (level.f && !level.check) { clearTimeout(timer); w.terminate(); blame(level.f, code, err).then(err => finish({ err })); } else finish({ err });
    };
  });
}
