// js/extra-manuel.js : les activités Bip à porter à la main (modèle : la première).
const EXTRA_MANUEL = [
{ id: 'bip-pain-mission', t: 'La bannière du jour',
  l: '<p>Séparez les données (les valeurs) de l’affichage. On colle texte et variables avec <code>+</code>.</p>',
  q: 'Créez <code>produitDuJour</code>, <code>prixDuJour</code> et <code>reste</code>, puis affichez <code>Produit du jour : … à … €</code>.',
  s: '// Les données de la bannière\n\n// Le message\n', h: 'Le texte prend des guillemets, les nombres non.',
  a: 'let produitDuJour = "Pain au chocolat";\nlet prixDuJour = 1.4;\nlet reste = 4;\nconsole.log("Produit du jour : " + produitDuJour + " à " + prixDuJour + " €");',
  c: [['typeof produitDuJour', 'string', 'produitDuJour contient un texte'],
      ['typeof prixDuJour', 'number', 'prixDuJour contient un nombre'],
      ['typeof reste', 'number', 'reste contient un nombre'],
      ['__logs.includes("Produit du jour : " + produitDuJour + " à " + prixDuJour + " €")', true, 'La phrase est affichée'],
      { m: 'console\\.log\\([^;]*produitDuJour[^;]*prixDuJour', t: 'Le message utilise vos variables' }] },
];
