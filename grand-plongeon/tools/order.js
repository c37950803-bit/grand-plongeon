// js/order.js : l'ordre ultime. Clé = id du niveau après lequel on insère.
const b = s => s.split(' ').map(x => 'bip-' + x);
const ORDER = {
  'commands': ['ro-01', 'ro-02'],
  'try-basics': [],
  'fixit': [...b('pain-observer pain-predire pain-reparer pain-mission'), ...b('bobine-observer bobine-predire bobine-completer bobine-mission')],
  'try-functions': ['ro-03', ...b('lou-observer lou-predire lou-reparer lou-mission'), 'cd-01', 'cd-03'],
  'for': ['ro-04', 'ro-05', 'ro-06', 'ro-07'],
  'while': ['ro-08', 'ro-09', 'ro-10'],
  'try-loops': ['ro-11', 'ro-12', ...b('ciel-observer ciel-predire ciel-reparer ciel-accolades ciel-mission'), 'cd-02', 'cd-04', 'cd-05'],
  'try-arrays': [...b('onde-observer onde-predire onde-dernier onde-boucle onde-mission'), ...b('accolades-observer accolades-objet accolades-reparer'), 'cd-16', 'cd-09', 'cd-06'],
  'copies': [...b('chemin-observer chemin-recuperer chemin-modifier chemin-supprimer'), 'cd-08', 'cd-07'],
  'try-modern': [...b('lumen-observer lumen-completer lumen-predire lumen-mission'), 'cd-15', 'cd-18'],
  'try-web': [...b('pixa-observer pixa-predire pixa-completer pixa-mission'), ...b('malin-observer malin-predire malin-completer malin-supprimer malin-bouton malin-mission')],
  'storage': [...b('gazette-observer gazette-reparer gazette-compteur gazette-mission'), ...b('escale-observer escale-predire escale-burger escale-reparer escale-mission')],
  'try-classes': ['cd-17', 'cd-10', 'cd-13'],
  'try-async': ['cd-11', 'cd-12'],
  'try-expert': ['cd-14'],
  'store': ['cd-19', 'cd-20'],
};
// Une activité pas encore portée est simplement ignorée : le jeu reste jouable à chaque étape.
const EXTRA = new Map([...EXTRA_RO, ...EXTRA_CD, ...EXTRA_BIP, ...EXTRA_BIPCODE, ...EXTRA_MANUEL].map(l => [l.id, l]));
const extras = key => (ORDER[key] || []).map(id => EXTRA.get(id)).filter(Boolean);
ZONES.forEach((z, i) => {
  z.levels = [...z.levels.flatMap(l => [l, ...extras(l.id)])];
});
const LEVELS = ZONES.flatMap((z, zi) => z.levels.map((l, i) => Object.assign(l, { zone: z, zi, i })));
LEVELS.forEach((l, n) => { l.n = n; });
