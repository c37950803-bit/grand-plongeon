const EXTRA_BIPCODE = [
 {
  "id": "bip-pain-reparer",
  "t": "Le site affiche n’importe quoi",
  "l": "<p>La boulangère nous appelle : la page « Infos pratiques » est cassée. Le stagiaire précédent a laissé trois bugs. À toi de jouer.</p>",
  "q": "Lance le code et lis l’erreur (ligne en rouge).<br>Corrige, relance, recommence jusqu’à ce que tout s’affiche.<br>Vérifie aussi les types dans l’onglet <b>Mémoire</b>.",
  "h": "Il y a 3 bugs : un texte sans guillemets, un nom mal écrit et un faux booléen.",
  "s": "let nomBoutique = \"Pain d'Or\";\nlet horaires = 7h - 19h;\nlet ouvertLeDimanche = \"false\";\n\nconsole.log(\"Bienvenue chez \" + nomboutique);\nconsole.log(\"Horaires : \" + horaires);\nconsole.log(ouvertLeDimanche);\n",
  "a": "let nomBoutique = \"Pain d'Or\";\nlet horaires = \"7h - 19h\";\nlet ouvertLeDimanche = false;\n\nconsole.log(\"Bienvenue chez \" + nomBoutique);\nconsole.log(\"Horaires : \" + horaires);\nconsole.log(ouvertLeDimanche);",
  "c": [
   [
    "Le code tourne sans erreur",
    true,
    "Le code tourne sans erreur"
   ],
   [
    "La console affiche Bienvenue chez Pain d'Or",
    true,
    "La console affiche Bienvenue chez Pain d'Or"
   ],
   [
    "La console affiche Horaires : 7h - 19h",
    true,
    "La console affiche Horaires : 7h - 19h"
   ],
   [
    "ouvertLeDimanche est un vrai booléen qui vaut false",
    true,
    "ouvertLeDimanche est un vrai booléen qui vaut false"
   ]
  ],
  "bip": {
   "names": [
    "nomBoutique",
    "horaires",
    "ouvertLeDimanche"
   ],
   "runs": [
    {
     "prelude": ""
    }
   ],
   "tests": [
    "c => !c.main.error",
    "c => hasText(c.main, \"Bienvenue chez Pain d'Or\")",
    "c => hasText(c.main, \"Horaires : 7h - 19h\")",
    "c => { const v = V(c.main, \"ouvertLeDimanche\"); if (v === false) return true; return v === \"false\" ? \"`\\\"false\\\"` entre guillemets est un texte, pas un booléen.\" : false; }"
   ]
  }
 },
 {
  "id": "bip-bobine-completer",
  "t": "La livraison offerte",
  "l": "<p>La boutique offre la livraison <b>à partir de</b> 80 €. Complète les cases vides du calcul.</p>",
  "q": "Complète les cases vides directement dans le code.<br>Lance pour vérifier.<br>Réponds à la question pour valider.",
  "h": "Case 1 : le prix des articles (prix × quantité) plus les frais de port.",
  "s": "const prix = 35;\nconst quantite = 2;\nconst fraisDePort = 10;\n\nconst total = ___;\nconst livraisonGratuite = total ___ 80;\n\nconsole.log(\"À payer : \" + ___ + \" €\");\nconsole.log(livraisonGratuite);",
  "a": "const prix = 35;\nconst quantite = 2;\nconst fraisDePort = 10;\n\nconst total = prix * quantite + fraisDePort;\nconst livraisonGratuite = total >= 80;\n\nconsole.log(\"À payer : \" + total + \" €\");\nconsole.log(livraisonGratuite);",
  "c": [
   [
    "total vaut 80",
    true,
    "total vaut 80"
   ],
   [
    "livraisonGratuite vaut true (80 est compris)",
    true,
    "livraisonGratuite vaut true (80 est compris)"
   ],
   [
    "La console affiche À payer : 80 €",
    true,
    "La console affiche À payer : 80 €"
   ]
  ],
  "bip": {
   "names": [
    "prix",
    "quantite",
    "fraisDePort",
    "total",
    "livraisonGratuite"
   ],
   "runs": [
    {
     "prelude": ""
    }
   ],
   "tests": [
    "c => V(c.main, \"total\") === 80 || (V(c.main, \"total\") !== undefined ? \"`total` vaut \" + fmt(V(c.main, \"total\"), false) + \".\" : false)",
    "c => { const v = V(c.main, \"livraisonGratuite\"); if (v === true) return true; return v === false ? \"« À partir de 80 € » inclut 80 : quel opérateur inclut l’égalité ?\" : false; }",
    "c => hasText(c.main, \"À payer : 80 €\")"
   ]
  }
 },
 {
  "id": "bip-bobine-mission",
  "t": "Le récap du panier",
  "l": "<p>Commande de la boutique : un récap de panier avec une remise de 10 %. Attention, le jeu va tester ton code avec <b>d’autres paniers</b>.</p>",
  "q": "Crée <code>sousTotal</code> : le prix de l’article fois la quantité.<br>Crée <code>remise</code> : 10 % du sous-total (astuce : 10 %, c’est diviser par 10).<br>Crée <code>total</code> : le sous-total moins la remise.<br>Crée <code>livraisonOfferte</code> : true si le total est d’au moins 50 €.<br>Affiche le total dans la console.",
  "h": "Chaque ligne commence par <code>const</code> : <code>const sousTotal = ...;</code>",
  "x": "const prixArticle = 20;\nconst quantite = 3;",
  "s": "",
  "a": "const sousTotal = prixArticle * quantite;\nconst remise = sousTotal / 10;\nconst total = sousTotal - remise;\nconst livraisonOfferte = total >= 50;\n\nconsole.log(\"Total : \" + total + \" €\");",
  "c": [
   [
    "sousTotal est juste dans tous les paniers",
    true,
    "sousTotal est juste dans tous les paniers"
   ],
   [
    "remise vaut 10 % du sous-total",
    true,
    "remise vaut 10 % du sous-total"
   ],
   [
    "total = sous-total moins remise",
    true,
    "total = sous-total moins remise"
   ],
   [
    "livraisonOfferte est juste (dès 50 €)",
    true,
    "livraisonOfferte est juste (dès 50 €)"
   ],
   [
    "La console affiche le total",
    true,
    "La console affiche le total"
   ]
  ],
  "bip": {
   "names": [
    "prixArticle",
    "quantite",
    "sousTotal",
    "remise",
    "total",
    "livraisonOfferte"
   ],
   "runs": [
    {
     "prelude": "const prixArticle = 20;\nconst quantite = 3;",
     "st": 60,
     "liv": true
    },
    {
     "prelude": "const prixArticle = 15;\nconst quantite = 2;",
     "st": 30,
     "liv": false,
     "hidden": true
    },
    {
     "prelude": "const prixArticle = 25;\nconst quantite = 2;",
     "st": 50,
     "liv": false,
     "hidden": true
    }
   ],
   "tests": [
    "c => allRuns(c, (r, s) => near(V(r, \"sousTotal\"), s.st) || (s.hidden && V(r, \"sousTotal\") === 60 ? \"Avec un autre panier, `sousTotal` vaut toujours 60 : tu as écrit le nombre au lieu du calcul.\" : false))",
    "c => allRuns(c, (r, s) => near(V(r, \"remise\"), s.st / 10))",
    "c => allRuns(c, (r, s) => near(V(r, \"total\"), s.st - s.st / 10))",
    "c => allRuns(c, (r, s) => V(r, \"livraisonOfferte\") === (s.st - s.st / 10 >= 50) || (typeof V(r, \"livraisonOfferte\") !== \"boolean\" ? false : \"Faux pour un panier à \" + (s.st - s.st / 10) + \" €.\"))",
    "c => { const r = c.runs[0], t = V(r, \"total\"); return t !== undefined && (hasArg(r, a => near(a, t)) || logTexts(r).some(x => x.includes(String(t)))); }"
   ]
  }
 },
 {
  "id": "bip-ciel-reparer",
  "t": "La canicule invisible",
  "l": "<p>Bug signalé : à 32°, l’appli affiche « Doux » au lieu de « Canicule ». Et un testeur dit que l’appli plante quand il fait froid…</p>",
  "q": "Lance : le code ne plante pas, mais affiche « Doux » à 32°. Utilise le <b>pas à pas</b> pour voir quel test est vrai.<br>Corrige l’ordre des conditions.<br>Le jeu teste aussi 20° et 5° : il y a un deuxième bug caché.",
  "h": "Le pas à pas montre le résultat de chaque test : à 32°, lequel est vrai en premier ?",
  "x": "const temperature = 32;",
  "s": "let alerte = \"\";\n\nif (temperature > 15) {\n  alerte = \"Doux\";\n} else if (temperature > 30) {\n  alerte = \"Canicule\";\n} else {\n  alerte = Froid;\n}\n\nconsole.log(alerte);\n",
  "a": "let alerte = \"\";\n\nif (temperature > 30) {\n  alerte = \"Canicule\";\n} else if (temperature > 15) {\n  alerte = \"Doux\";\n} else {\n  alerte = \"Froid\";\n}\n\nconsole.log(alerte);",
  "c": [
   [
    "À 32° : Canicule",
    true,
    "À 32° : Canicule"
   ],
   [
    "À 20° : Doux (test caché)",
    true,
    "À 20° : Doux (test caché)"
   ],
   [
    "À 5° : Froid (test caché)",
    true,
    "À 5° : Froid (test caché)"
   ]
  ],
  "bip": {
   "names": [
    "temperature",
    "alerte"
   ],
   "runs": [
    {
     "prelude": "const temperature = 32;",
     "exp": "Canicule",
     "label": "32°"
    },
    {
     "prelude": "const temperature = 20;",
     "exp": "Doux",
     "label": "20°",
     "hidden": true
    },
    {
     "prelude": "const temperature = 5;",
     "exp": "Froid",
     "label": "5°",
     "hidden": true
    }
   ],
   "tests": [
    "c => V(c.runs[0], \"alerte\") === \"Canicule\" || (V(c.runs[0], \"alerte\") === \"Doux\" ? \"À 32°, `temperature > 15` est vrai en premier : JavaScript s’arrête là.\" : false)",
    "c => V(c.runs[1], \"alerte\") === \"Doux\"",
    "c => { const r = c.runs[2]; if (r.error) return \"À 5°, ton code plante : \" + r.error.message + \". Une branche jamais exécutée peut cacher une erreur !\"; return V(r, \"alerte\") === \"Froid\"; }"
   ]
  }
 },
 {
  "id": "bip-ciel-accolades",
  "t": "Le prix du ciné",
  "l": "<p>Le cinéma partenaire de l’appli Ciel affiche ses tarifs. Selon le client, le prix ne s’affiche pas, ou il est faux. Le coupable : les accolades.</p>",
  "q": "Règles du cinéma : prix de base 10 € ; moins de 18 ans → 6 € ; membre → 2 € de moins, qu’on soit jeune ou adulte. Le prix s’affiche <b>une fois</b>, pour tout le monde.<br>Lance : il y a d’abord une erreur d’accolade. Corrige-la.<br>Ensuite, utilise le <b>pas à pas</b> : pourquoi rien ne s’affiche pour un adulte non membre ?<br>Regarde les couleurs des accolades dans l’éditeur : une <code>{</code> et sa <code>}</code> ont la même couleur.",
  "h": "Il y a une <code>}</code> de trop à la fin : JavaScript ne sait pas quel bloc elle ferme.",
  "x": "const age = 20;\nconst membre = false;",
  "s": "let prix = 10;\n\nif (age < 18) {\n  prix = 6;\n\nif (membre) {\n  prix = prix - 2;\n  console.log(\"Prix : \" + prix + \" €\");\n}\n}\n}\n",
  "a": "let prix = 10;\n\nif (age < 18) {\n  prix = 6;\n}\n\nif (membre) {\n  prix = prix - 2;\n}\n\nconsole.log(\"Prix : \" + prix + \" €\");",
  "c": [
   [
    "Le code tourne sans erreur",
    true,
    "Le code tourne sans erreur"
   ],
   [
    "Le prix s’affiche une seule fois, pour tous les clients",
    true,
    "Le prix s’affiche une seule fois, pour tous les clients"
   ],
   [
    "Le prix est juste dans les 4 cas",
    true,
    "Le prix est juste dans les 4 cas"
   ]
  ],
  "bip": {
   "names": [
    "age",
    "membre",
    "prix"
   ],
   "runs": [
    {
     "prelude": "const age = 20;\nconst membre = false;",
     "exp": 10,
     "label": "adulte non membre"
    },
    {
     "prelude": "const age = 15;\nconst membre = false;",
     "exp": 6,
     "label": "jeune non membre",
     "hidden": true
    },
    {
     "prelude": "const age = 30;\nconst membre = true;",
     "exp": 8,
     "label": "adulte membre",
     "hidden": true
    },
    {
     "prelude": "const age = 12;\nconst membre = true;",
     "exp": 4,
     "label": "jeune membre",
     "hidden": true
    }
   ],
   "tests": [
    "c => !c.main.error",
    "c => allRuns(c, (r, s) => { if (r.error) return false; const n = logTexts(r).filter(t => t.startsWith(\"Prix\")).length; if (n === 1) return true; return n === 0 ? \"Pour un \" + s.label + \", rien ne s’affiche : le `console.log` est enfermé dans un bloc qui ne s’ouvre pas pour lui.\" : \"Le prix s’affiche \" + n + \" fois.\"; })",
    "c => allRuns(c, (r, s) => { if (r.error) return false; if (hasText(r, \"Prix : \" + s.exp + \" €\")) return true; const t = logTexts(r).find(x => x.startsWith(\"Prix\")); if (!t) return false; return \"Pour un \" + s.label + \", j’attendais « Prix : \" + s.exp + \" € » et pas « \" + t + \" ».\" + (s.label === \"adulte membre\" ? \" La réduction membre est-elle enfermée dans le bloc des moins de 18 ans ?\" : \"\"); })"
   ]
  }
 },
 {
  "id": "bip-ciel-mission",
  "t": "La carte météo",
  "l": "<p>Commande de l’appli Ciel : la carte du jour, avec un message et une alerte. Le jeu va tester 5 météos différentes.</p>",
  "q": "Crée <code>message</code> selon ces règles, dans cet ordre : s’il pleut → <code>Pluie : prends un parapluie</code> ; sinon s’il fait 25° ou plus → <code>Grand soleil</code> ; sinon s’il fait moins de 10° → <code>Froid : couvre-toi</code> ; sinon → <code>Temps doux</code>.<br>Crée <code>alerte</code> (booléen) : vrai si le vent dépasse 70, <b>ou</b> s’il pleut <b>et</b> qu’il fait moins de 2°.<br>Affiche le message. Regarde l’<b>Aperçu du site</b>.",
  "h": "Quatre cas : <code>if (pluie) { … } else if (…) { … } else if (…) { … } else { … }</code>",
  "x": "const temperature = 8;\nconst pluie = true;\nconst vent = 30;",
  "s": "let message = \"\";\n\n",
  "a": "let message = \"\";\n\nif (pluie) {\n  message = \"Pluie : prends un parapluie\";\n} else if (temperature >= 25) {\n  message = \"Grand soleil\";\n} else if (temperature < 10) {\n  message = \"Froid : couvre-toi\";\n} else {\n  message = \"Temps doux\";\n}\n\nconst alerte = vent > 70 || (pluie && temperature < 2);\nconsole.log(message);",
  "c": [
   [
    "message est juste dans les 5 météos",
    true,
    "message est juste dans les 5 météos"
   ],
   [
    "alerte est juste dans les 5 météos",
    true,
    "alerte est juste dans les 5 météos"
   ],
   [
    "La console affiche le message",
    true,
    "La console affiche le message"
   ]
  ],
  "bip": {
   "names": [
    "temperature",
    "pluie",
    "vent",
    "message",
    "alerte"
   ],
   "runs": [
    {
     "prelude": "const temperature = 8;\nconst pluie = true;\nconst vent = 30;",
     "msg": "Pluie : prends un parapluie",
     "al": false,
     "label": "8°, pluie, vent 30"
    },
    {
     "prelude": "const temperature = 28;\nconst pluie = false;\nconst vent = 20;",
     "msg": "Grand soleil",
     "al": false,
     "label": "28°, sans pluie, vent 20",
     "hidden": true
    },
    {
     "prelude": "const temperature = 5;\nconst pluie = false;\nconst vent = 90;",
     "msg": "Froid : couvre-toi",
     "al": true,
     "label": "5°, sans pluie, vent 90",
     "hidden": true
    },
    {
     "prelude": "const temperature = 1;\nconst pluie = true;\nconst vent = 10;",
     "msg": "Pluie : prends un parapluie",
     "al": true,
     "label": "1°, pluie, vent 10",
     "hidden": true
    },
    {
     "prelude": "const temperature = 15;\nconst pluie = false;\nconst vent = 10;",
     "msg": "Temps doux",
     "al": false,
     "label": "15°, sans pluie, vent 10",
     "hidden": true
    }
   ],
   "tests": [
    "c => allRuns(c, (r, s) => { if (r.error) return \"Avec \" + s.label + \", ton code plante.\"; return V(r, \"message\") === s.msg || (V(r, \"message\") ? \"Avec \" + s.label + \", j’attendais « \" + s.msg + \" ».\" : false); })",
    "c => allRuns(c, (r, s) => V(r, \"alerte\") === s.al || (typeof V(r, \"alerte\") === \"boolean\" ? \"Avec \" + s.label + \", `alerte` devrait valoir \" + s.al + \".\" : false))",
    "c => hasText(c.runs[0], \"Pluie : prends un parapluie\")"
   ]
  }
 },
 {
  "id": "bip-onde-mission",
  "t": "Afficher la playlist",
  "l": "<p>Commande de l’appli Onde : la liste numérotée des titres. Le jeu testera aussi une autre playlist.</p>",
  "q": "Avec <code>forEach</code>, affiche chaque titre numéroté : <code>1. Intro</code>, <code>2. Soleil</code>…<br>Crée <code>nbTitres</code> : le nombre de titres.<br>Affiche <code>4 titres</code> (avec la vraie valeur, pas un nombre écrit à la main).<br>Regarde l’<b>Aperçu du site</b>.",
  "h": "<code>playlist.forEach((titre, index) =&gt; { … });</code>",
  "x": "const playlist = [\"Intro\", \"Soleil\", \"Nuit\", \"Bonus\"];",
  "s": "",
  "a": "playlist.forEach((titre, index) => {\n  console.log((index + 1) + \". \" + titre);\n});\n\nconst nbTitres = playlist.length;\nconsole.log(nbTitres + \" titres\");",
  "c": [
   [
    "Les titres sont affichés numérotés à partir de 1",
    true,
    "Les titres sont affichés numérotés à partir de 1"
   ],
   [
    "nbTitres contient le nombre de titres",
    true,
    "nbTitres contient le nombre de titres"
   ],
   [
    "La console affiche 4 titres",
    true,
    "La console affiche 4 titres"
   ],
   [
    "Tu utilises forEach",
    true,
    "Tu utilises forEach"
   ]
  ],
  "bip": {
   "names": [
    "playlist",
    "nbTitres"
   ],
   "runs": [
    {
     "prelude": "const playlist = [\"Intro\", \"Soleil\", \"Nuit\", \"Bonus\"];"
    },
    {
     "prelude": "const playlist = [\"Aube\", \"Midi\"];",
     "hidden": true
    }
   ],
   "tests": [
    "c => allRuns(c, (r, s) => { const p = V(r, \"playlist\"); const exp = p.map((t, i) => (i + 1) + \". \" + t); const got = logTexts(r).filter(t => /^\\d+\\./.test(t)); if (JSON.stringify(got) === JSON.stringify(exp)) return true; if (got.length && got[0].startsWith(\"0.\")) return \"Ta liste commence à 0 : les humains comptent à partir de 1.\"; return s.hidden && got.length ? \"Ça ne marche pas avec une autre playlist : utilise la boucle, pas des lignes écrites à la main.\" : false; })",
    "c => allRuns(c, r => V(r, \"nbTitres\") === V(r, \"playlist\").length)",
    "c => allRuns(c, r => hasText(r, V(r, \"playlist\").length + \" titres\"))",
    "c => /\\.forEach\\s*\\(/.test(c.code)"
   ]
  }
 },
 {
  "id": "bip-lumen-completer",
  "t": "La liste des fiches",
  "l": "<p>Une galerie, c’est un tableau d’objets : une liste de fiches. Complète le code qui parcourt la galerie.</p>",
  "q": "Complète les cases vides.<br>Lance pour vérifier.<br>Réponds à la question pour valider.",
  "h": "Case 1 : la méthode qui lance une fonction pour chaque élément.",
  "s": "const photos = [\n  { titre: \"Port de Nice\", categorie: \"ville\" },\n  { titre: \"Mont Agel\", categorie: \"nature\" },\n  { titre: \"Cours Saleya\", categorie: \"ville\" }\n];\n\nphotos.___((photo) => {\n  console.log(___);\n});\n\nconsole.log(photos[___].categorie);",
  "a": "const photos = [\n  { titre: \"Port de Nice\", categorie: \"ville\" },\n  { titre: \"Mont Agel\", categorie: \"nature\" },\n  { titre: \"Cours Saleya\", categorie: \"ville\" }\n];\n\nphotos.forEach((photo) => {\n  console.log(photo.titre);\n});\n\nconsole.log(photos[1].categorie);",
  "c": [
   [
    "La console affiche les 3 titres, dans l’ordre",
    true,
    "La console affiche les 3 titres, dans l’ordre"
   ],
   [
    "La dernière ligne affiche nature (la catégorie de Mont Agel)",
    true,
    "La dernière ligne affiche nature (la catégorie de Mont Agel)"
   ]
  ],
  "bip": {
   "names": [
    "photos"
   ],
   "runs": [
    {
     "prelude": ""
    }
   ],
   "tests": [
    "c => { const t = logTexts(c.main); if (t.some(x => x.includes(\"[object Object]\") || x.startsWith(\"{\"))) return \"Tu affiches la fiche entière : il faut seulement sa propriété `titre`.\"; return JSON.stringify(t.slice(0, 3)) === JSON.stringify([\"Port de Nice\", \"Mont Agel\", \"Cours Saleya\"]); }",
    "c => { const t = logTexts(c.main); return t[t.length - 1] === \"nature\" || (t[t.length - 1] === \"ville\" ? \"Mont Agel est la **2e** fiche : quel est son index ?\" : false); }"
   ]
  }
 },
 {
  "id": "bip-lumen-mission",
  "t": "La galerie filtrée",
  "l": "<p>Commande de Lumen : la page « Nature » de la galerie et une sélection des photos stars. Le jeu testera une autre galerie.</p>",
  "q": "Crée <code>nature</code> : seulement les photos de la catégorie <code>\"nature\"</code>.<br>Crée <code>stars</code> : seulement les photos qui ont <b>au moins</b> 100 likes.<br>Avec <code>forEach</code>, affiche le titre de chaque photo de <code>nature</code>.<br>Regarde l’<b>Aperçu du site</b> : la galerie affiche ton tableau <code>nature</code>.",
  "h": "<code>const nature = photos.filter((photo) =&gt; ___ );</code>",
  "x": "const photos = [\n  { titre: \"Port de Nice\", categorie: \"ville\", likes: 120 },\n  { titre: \"Mont Agel\", categorie: \"nature\", likes: 85 },\n  { titre: \"Cours Saleya\", categorie: \"ville\", likes: 40 },\n  { titre: \"Vallée des Merveilles\", categorie: \"nature\", likes: 310 },\n  { titre: \"Cap Ferrat\", categorie: \"nature\", likes: 100 },\n  { titre: \"Place Masséna\", categorie: \"ville\", likes: 230 }\n];",
  "s": "",
  "a": "const nature = photos.filter((photo) => photo.categorie === \"nature\");\nconst stars = photos.filter((photo) => photo.likes >= 100);\n\nnature.forEach((photo) => {\n  console.log(photo.titre);\n});",
  "c": [
   [
    "nature contient les photos nature",
    true,
    "nature contient les photos nature"
   ],
   [
    "stars contient les photos à 100 likes ou plus",
    true,
    "stars contient les photos à 100 likes ou plus"
   ],
   [
    "La console affiche les titres des photos nature",
    true,
    "La console affiche les titres des photos nature"
   ],
   [
    "Tu utilises filter et forEach",
    true,
    "Tu utilises filter et forEach"
   ]
  ],
  "bip": {
   "names": [
    "photos",
    "nature",
    "stars"
   ],
   "runs": [
    {
     "prelude": "const photos = [\n  { titre: \"Port de Nice\", categorie: \"ville\", likes: 120 },\n  { titre: \"Mont Agel\", categorie: \"nature\", likes: 85 },\n  { titre: \"Cours Saleya\", categorie: \"ville\", likes: 40 },\n  { titre: \"Vallée des Merveilles\", categorie: \"nature\", likes: 310 },\n  { titre: \"Cap Ferrat\", categorie: \"nature\", likes: 100 },\n  { titre: \"Place Masséna\", categorie: \"ville\", likes: 230 }\n];"
    },
    {
     "prelude": "const photos = [\n  { titre: \"Gorges du Verdon\", categorie: \"nature\", likes: 500 },\n  { titre: \"Vieux Nice\", categorie: \"ville\", likes: 99 },\n  { titre: \"Lac d'Allos\", categorie: \"nature\", likes: 60 },\n  { titre: \"Promenade\", categorie: \"ville\", likes: 100 }\n];",
     "hidden": true
    }
   ],
   "tests": [
    "c => allRuns(c, (r, s) => { const ph = V(r, \"photos\"), n = V(r, \"nature\"); if (!Array.isArray(n)) return false; return JSON.stringify(n.map(p => p && p.titre)) === JSON.stringify(ph.filter(p => p.categorie === \"nature\").map(p => p.titre)) || (s.hidden ? \"Faux avec une autre galerie : utilise `filter`, ne recopie pas les photos.\" : \"`nature` n’a pas les bonnes photos.\"); })",
    "c => allRuns(c, r => { const ph = V(r, \"photos\"), n = V(r, \"stars\"); if (!Array.isArray(n)) return false; const got = JSON.stringify(n.map(p => p && p.titre)); if (got === JSON.stringify(ph.filter(p => p.likes >= 100).map(p => p.titre))) return true; return got === JSON.stringify(ph.filter(p => p.likes > 100).map(p => p.titre)) ? \"Une photo a pile 100 likes : « au moins 100 » veut dire `>=`.\" : false; })",
    "c => allRuns(c, r => { const n = V(r, \"photos\").filter(p => p.categorie === \"nature\").map(p => p.titre); return JSON.stringify(logTexts(r).filter(t => n.includes(t))) === JSON.stringify(n); })",
    "c => /\\.filter\\s*\\(/.test(c.code) && /\\.forEach\\s*\\(/.test(c.code)"
   ]
  }
 },
 {
  "id": "bip-lou-reparer",
  "t": "L’addition à undefined",
  "l": "<p>Le site de Chez Lou affiche « Addition : undefined € » et « Pourboire : NaN € ». Les clients ne sont pas contents. Trouve les deux bugs.</p>",
  "q": "Lance et lis la console : <code>undefined</code> et <code>NaN</code>.<br>Utilise le <b>pas à pas</b> : regarde ce que contient <code>total</code> dans <code>pourboire</code>.<br>Corrige les deux bugs.",
  "h": "Bug 1 : la fonction <code>addition</code> calcule, mais ne renvoie rien.",
  "s": "function addition(prixPlat, prixDessert) {\n  const total = prixPlat + prixDessert;\n}\n\nfunction pourboire(total) {\n  return total / 10;\n}\n\nconst note = addition(18, 7);\nconsole.log(\"Addition : \" + note + \" €\");\nconsole.log(\"Pourboire conseillé : \" + pourboire() + \" €\");\n",
  "a": "function addition(prixPlat, prixDessert) {\n  const total = prixPlat + prixDessert;\n  return total;\n}\n\nfunction pourboire(total) {\n  return total / 10;\n}\n\nconst note = addition(18, 7);\nconsole.log(\"Addition : \" + note + \" €\");\nconsole.log(\"Pourboire conseillé : \" + pourboire(note) + \" €\");",
  "c": [
   [
    "La console affiche Addition : 25 €",
    true,
    "La console affiche Addition : 25 €"
   ],
   [
    "La console affiche Pourboire conseillé : 2.5 €",
    true,
    "La console affiche Pourboire conseillé : 2.5 €"
   ],
   [
    "addition marche avec d’autres prix",
    true,
    "addition marche avec d’autres prix"
   ]
  ],
  "bip": {
   "names": [
    "addition",
    "total",
    "pourboire",
    "note"
   ],
   "runs": [
    {
     "prelude": ""
    }
   ],
   "tests": [
    "c => hasText(c.main, \"Addition : 25 €\") || (hasText(c.main, \"Addition : undefined €\") ? \"`addition` ne renvoie rien : il manque `return`.\" : false)",
    "c => hasText(c.main, \"Pourboire conseillé : 2.5 €\") || (logTexts(c.main).some(t => t.includes(\"NaN\")) ? \"`pourboire()` est appelée sans valeur : `total` vaut undefined, et undefined / 10 donne NaN.\" : false)",
    "c => { const f = V(c.runs[0], \"addition\"); return typeof f === \"function\" && f(10, 5) === 15; }"
   ]
  }
 },
 {
  "id": "bip-lou-mission",
  "t": "Partager l’addition",
  "l": "<p>Commande de Chez Lou : un calculateur pour partager l’addition, pourboire compris. Écris-le avec des fonctions fléchées.</p>",
  "q": "Écris <code>ajouterPourboire</code> en fonction fléchée : elle reçoit un <code>total</code> et renvoie le total plus 10 % (<code>total / 10</code>).<br>Écris <code>parPersonne</code> en fonction fléchée : elle reçoit <code>total</code> et <code>nb</code>, et renvoie la part de chacun.<br>Crée <code>aPayer</code> en utilisant <b>tes deux fonctions</b> avec <code>addition</code> et <code>convives</code>.<br>Affiche <code>Chacun paie 22 €</code> (avec la vraie valeur).",
  "h": "Modèle : <code>const double = (n) =&gt; n * 2;</code>",
  "x": "const addition = 80;\nconst convives = 4;",
  "s": "",
  "a": "const ajouterPourboire = (total) => total + total / 10;\nconst parPersonne = (total, nb) => total / nb;\n\nconst aPayer = parPersonne(ajouterPourboire(addition), convives);\nconsole.log(\"Chacun paie \" + aPayer + \" €\");",
  "c": [
   [
    "ajouterPourboire(100) renvoie 110",
    true,
    "ajouterPourboire(100) renvoie 110"
   ],
   [
    "parPersonne(90, 3) renvoie 30",
    true,
    "parPersonne(90, 3) renvoie 30"
   ],
   [
    "aPayer est juste, et calculé avec tes deux fonctions",
    true,
    "aPayer est juste, et calculé avec tes deux fonctions"
   ],
   [
    "La console affiche Chacun paie 22 €",
    true,
    "La console affiche Chacun paie 22 €"
   ]
  ],
  "bip": {
   "names": [
    "addition",
    "convives",
    "ajouterPourboire",
    "parPersonne",
    "aPayer"
   ],
   "runs": [
    {
     "prelude": "const addition = 80;\nconst convives = 4;",
     "exp": 22
    },
    {
     "prelude": "const addition = 50;\nconst convives = 2;",
     "exp": 27.5,
     "hidden": true
    }
   ],
   "tests": [
    "c => { const f = V(c.runs[0], \"ajouterPourboire\"); if (typeof f !== \"function\") return false; if (!near(f(100), 110) || !near(f(50), 55)) return \"`ajouterPourboire(100)` renvoie \" + fmt(f(100), false) + \".\"; return /ajouterPourboire\\s*=\\s*(\\([^)]*\\)|\\w+)\\s*=>/.test(c.code) || \"Écris-la en fonction fléchée : `const ajouterPourboire = (total) => …`\"; }",
    "c => { const f = V(c.runs[0], \"parPersonne\"); if (typeof f !== \"function\") return false; if (f(90, 3) !== 30 || f(10, 4) !== 2.5) return \"`parPersonne(90, 3)` renvoie \" + fmt(f(90, 3), false) + \".\"; return /parPersonne\\s*=\\s*\\([^)]*\\)\\s*=>/.test(c.code) || \"Écris-la en fonction fléchée.\"; }",
    "c => { if (!/ajouterPourboire\\s*\\(/.test(c.code) || !/parPersonne\\s*\\(/.test(c.code)) return false; return allRuns(c, (r, s) => near(V(r, \"aPayer\"), s.exp) || (s.hidden ? \"Faux avec une autre table : utilise `addition` et `convives`.\" : false)); }",
    "c => allRuns(c, (r, s) => hasText(r, \"Chacun paie \" + s.exp + \" €\"))"
   ]
  }
 },
 {
  "id": "bip-accolades-reparer",
  "t": "Le total qui s’affiche trois fois",
  "l": "<p>Le restaurant Chez Lou a un nouveau bug : le total du panier s’affiche trois fois, avec des valeurs différentes, et la fonction renvoie undefined. Tout est une question de boîtes.</p>",
  "q": "Lance et lis la console : trois totaux.<br>Lance le <b>pas à pas</b> : combien de fois passe-t-on par la ligne 5 ?<br>Range chaque ligne dans la bonne boîte : le calcul dans la boucle, le <code>return</code> après la boucle, l’affichage une seule fois.",
  "h": "Le pas à pas montre que la ligne 5 tourne 3 fois : elle est <b>entre</b> les accolades du forEach.",
  "s": "function totalPanier(prix) {\n  let total = 0;\n  prix.forEach((p) => {\n    total = total + p;\n    console.log(\"Total : \" + total + \" €\");\n    return total;\n  });\n}\n\nconst t = totalPanier([10, 20, 5]);\n",
  "a": "function totalPanier(prix) {\n  let total = 0;\n  prix.forEach((p) => {\n    total = total + p;\n  });\n  return total;\n}\n\nconst t = totalPanier([10, 20, 5]);\nconsole.log(\"Total : \" + t + \" €\");",
  "c": [
   [
    "La console affiche Total : 35 €, une seule fois",
    true,
    "La console affiche Total : 35 €, une seule fois"
   ],
   [
    "totalPanier([10, 20, 5]) renvoie 35",
    true,
    "totalPanier([10, 20, 5]) renvoie 35"
   ],
   [
    "Ça marche avec un autre panier",
    true,
    "Ça marche avec un autre panier"
   ]
  ],
  "bip": {
   "names": [
    "totalPanier",
    "total",
    "t"
   ],
   "runs": [
    {
     "prelude": ""
    }
   ],
   "tests": [
    "c => { const ts = logTexts(c.main).filter(t => t.startsWith(\"Total\")); if (ts.length === 1 && ts[0] === \"Total : 35 €\") return true; if (ts.length > 1) return \"Le total s’affiche \" + ts.length + \" fois : le `console.log` est dans la boîte de la boucle.\"; return ts.length === 1 ? \"Le total affiché est « \" + ts[0] + \" ».\" : false; }",
    "c => { const f = V(c.runs[0], \"totalPanier\"); if (typeof f !== \"function\") return false; silent = true; const r = f([10, 20, 5]); silent = false; return r === 35 || (r === undefined ? \"La fonction renvoie undefined : le `return` est dans la petite fonction de la boucle, pas dans `totalPanier`.\" : false); }",
    "c => { const f = V(c.runs[0], \"totalPanier\"); if (typeof f !== \"function\") return false; return f([1, 2]) === 3; }"
   ]
  }
 }
];
