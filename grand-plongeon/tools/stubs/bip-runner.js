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
