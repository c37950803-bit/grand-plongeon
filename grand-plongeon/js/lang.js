// js/lang.js : une seule langue, le français (textes dans js/fr.js).
const LANG = 'fr';
const say = (text, ...v) => (FR_UI[text] || text).replace(/\{(\d)\}/g, (all, i) => v[i] ?? all);
const sayError = msg => msg;
const setLang = () => {};
document.documentElement.lang = 'fr';
// app.js appelle langReady en dernier : les niveaux existent déjà.
const langReady = start => {
  ZONES.forEach((z, i) => Object.assign(z, FR_ZONES[i]));
  LEVELS.forEach(l => Object.assign(l, FR_TITRES[l.id] ? { t: FR_TITRES[l.id] } : {}, FR_LECONS[l.id]));
  LEVELS.forEach(l => (l.c || []).forEach(x => { const k = Array.isArray(x) ? 2 : 't'; if (FR_LIBELLES[x[k]]) x[k] = FR_LIBELLES[x[k]]; }));
  start();
};
