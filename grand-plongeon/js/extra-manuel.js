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

// v2
EXTRA_MANUEL.push(...[
 {
  "id": "bip-chemin-recuperer",
  "t": "Récupérer une donnée",
  "l": "<p>À toi de tracer le chemin ! Le jeu t’affiche les données de la boutique sous forme de boîtes. Trouve le chemin vers chaque boîte verte.</p><pre><code>const boutique = {\n  \"nom\": \"Pain d'Or\",\n  \"ville\": \"Nice\",\n  \"rayons\": [\n    {\n      \"nom\": \"Pains\",\n      \"produits\": [\n        {\n          \"nom\": \"Baguette\",\n          \"prix\": 1.1\n        },\n        {\n          \"nom\": \"Campagne\",\n          \"prix\": 3.5\n        }\n      ]\n    },\n    {\n      \"nom\": \"Viennoiseries\",\n      \"produits\": [\n        {\n          \"nom\": \"Croissant\",\n          \"prix\": 1.2\n        },\n        {\n          \"nom\": \"Pain au chocolat\",\n          \"prix\": 1.4\n        },\n        {\n          \"nom\": \"Chausson\",\n          \"prix\": 1.8\n        }\n      ]\n    }\n  ]\n}</code></pre>",
  "q": "1. Récupère le <b>nom</b> de la boutique.<br>2. Récupère le <b>tableau</b> de tous les rayons.<br>3. Récupère le <b>premier rayon</b> (tout l’objet).<br>4. Récupère le <b>nom du deuxième rayon</b>.<br>5. Récupère le <b>prix du croissant</b>.<br>6. Combien de produits dans le rayon Viennoiseries ? Récupère sa <b>length</b>.<br>7. Récupère le <b>dernier produit</b> des Viennoiseries, sans écrire son numéro à la main.<br>Rangez chaque réponse dans r1, r2…",
  "h": "",
  "c": [
   [
    "r1",
    "Pain d'Or",
    "Réponse 1"
   ],
   [
    "r2",
    [
     {
      "nom": "Pains",
      "produits": [
       {
        "nom": "Baguette",
        "prix": 1.1
       },
       {
        "nom": "Campagne",
        "prix": 3.5
       }
      ]
     },
     {
      "nom": "Viennoiseries",
      "produits": [
       {
        "nom": "Croissant",
        "prix": 1.2
       },
       {
        "nom": "Pain au chocolat",
        "prix": 1.4
       },
       {
        "nom": "Chausson",
        "prix": 1.8
       }
      ]
     }
    ],
    "Réponse 2"
   ],
   [
    "r3",
    {
     "nom": "Pains",
     "produits": [
      {
       "nom": "Baguette",
       "prix": 1.1
      },
      {
       "nom": "Campagne",
       "prix": 3.5
      }
     ]
    },
    "Réponse 3"
   ],
   [
    "r4",
    "Viennoiseries",
    "Réponse 4"
   ],
   [
    "r5",
    1.2,
    "Réponse 5"
   ],
   [
    "r6",
    3,
    "Réponse 6"
   ],
   [
    "r7",
    {
     "nom": "Chausson",
     "prix": 1.8
    },
    "Réponse 7"
   ],
   {
    "m": "length",
    "t": "Vous utilisez length"
   }
  ],
  "b": "const boutique = {\"nom\":\"Pain d'Or\",\"ville\":\"Nice\",\"rayons\":[{\"nom\":\"Pains\",\"produits\":[{\"nom\":\"Baguette\",\"prix\":1.1},{\"nom\":\"Campagne\",\"prix\":3.5}]},{\"nom\":\"Viennoiseries\",\"produits\":[{\"nom\":\"Croissant\",\"prix\":1.2},{\"nom\":\"Pain au chocolat\",\"prix\":1.4},{\"nom\":\"Chausson\",\"prix\":1.8}]}]};",
  "s": "let r1;\nlet r2;\nlet r3;\nlet r4;\nlet r5;\nlet r6;\nlet r7;\n",
  "a": "let r1 = boutique.nom;\nlet r2 = boutique.rayons;\nlet r3 = boutique.rayons[0];\nlet r4 = boutique.rayons[1].nom;\nlet r5 = boutique.rayons[1].produits[0].prix;\nlet r6 = boutique.rayons[1].produits.length;\nlet r7 = boutique.rayons[1].produits[boutique.rayons[1].produits.length - 1];"
 },
 {
  "id": "bip-chemin-modifier",
  "t": "Modifier et ajouter",
  "l": "<p>La boulangère veut mettre à jour son site. Pour <b>modifier</b> une donnée, c’est le même chemin que pour la lire, plus un <code>=</code>. Pour <b>ajouter</b> dans un tableau : <code>.push(…)</code>.</p><pre><code>const boutique = {\n  \"nom\": \"Pain d'Or\",\n  \"ville\": \"Nice\",\n  \"rayons\": [\n    {\n      \"nom\": \"Pains\",\n      \"produits\": [\n        {\n          \"nom\": \"Baguette\",\n          \"prix\": 1.1\n        },\n        {\n          \"nom\": \"Campagne\",\n          \"prix\": 3.5\n        }\n      ]\n    },\n    {\n      \"nom\": \"Viennoiseries\",\n      \"produits\": [\n        {\n          \"nom\": \"Croissant\",\n          \"prix\": 1.2\n        },\n        {\n          \"nom\": \"Pain au chocolat\",\n          \"prix\": 1.4\n        },\n        {\n          \"nom\": \"Chausson\",\n          \"prix\": 1.8\n        }\n      ]\n    }\n  ]\n}</code></pre>",
  "q": "1. Le prix de la <b>baguette</b> passe à <b>1.2</b>.<br>2. La boutique déménage : la <b>ville</b> devient \"Cimiez\".<br>3. Le rayon <b>Pains</b> s’appelle désormais \"Pains spéciaux\".<br>4. Ajoute le produit <code>{ nom: \"Brioche\", prix: 2 }</code> à la fin du rayon <b>Viennoiseries</b>.<br>5. Ajoute à la boutique une nouvelle étiquette <b>telephone</b> qui vaut \"04 93 00 00 00\".",
  "h": "",
  "c": [
   [
    "boutique",
    {
     "nom": "Pain d'Or",
     "ville": "Cimiez",
     "rayons": [
      {
       "nom": "Pains spéciaux",
       "produits": [
        {
         "nom": "Baguette",
         "prix": 1.2
        },
        {
         "nom": "Campagne",
         "prix": 3.5
        }
       ]
      },
      {
       "nom": "Viennoiseries",
       "produits": [
        {
         "nom": "Croissant",
         "prix": 1.2
        },
        {
         "nom": "Pain au chocolat",
         "prix": 1.4
        },
        {
         "nom": "Chausson",
         "prix": 1.8
        },
        {
         "nom": "Brioche",
         "prix": 2
        }
       ]
      }
     ],
     "telephone": "04 93 00 00 00"
    },
    "La boutique est dans l’état demandé"
   ],
   {
    "m": "push",
    "t": "Vous utilisez push"
   }
  ],
  "b": "const boutique = {\"nom\":\"Pain d'Or\",\"ville\":\"Nice\",\"rayons\":[{\"nom\":\"Pains\",\"produits\":[{\"nom\":\"Baguette\",\"prix\":1.1},{\"nom\":\"Campagne\",\"prix\":3.5}]},{\"nom\":\"Viennoiseries\",\"produits\":[{\"nom\":\"Croissant\",\"prix\":1.2},{\"nom\":\"Pain au chocolat\",\"prix\":1.4},{\"nom\":\"Chausson\",\"prix\":1.8}]}]};",
  "s": "// Modifiez boutique ici\n",
  "a": "boutique.rayons[0].produits[0].prix = 1.2;\nboutique.ville = \"Cimiez\";\nboutique.rayons[0].nom = \"Pains spéciaux\";\nboutique.rayons[1].produits.push({\"nom\":\"Brioche\",\"prix\":2});\nboutique.telephone = \"04 93 00 00 00\";"
 },
 {
  "id": "bip-chemin-supprimer",
  "t": "Supprimer",
  "l": "<p>Dernière étape du chemin : supprimer. Dans un tableau, on enlève une case avec <code>splice</code>. Dans un objet, on enlève une étiquette avec <code>delete</code>.</p><pre><code>const boutique = {\n  \"nom\": \"Pain d'Or\",\n  \"ville\": \"Nice\",\n  \"rayons\": [\n    {\n      \"nom\": \"Pains\",\n      \"produits\": [\n        {\n          \"nom\": \"Baguette\",\n          \"prix\": 1.1\n        },\n        {\n          \"nom\": \"Campagne\",\n          \"prix\": 3.5\n        }\n      ]\n    },\n    {\n      \"nom\": \"Viennoiseries\",\n      \"produits\": [\n        {\n          \"nom\": \"Croissant\",\n          \"prix\": 1.2\n        },\n        {\n          \"nom\": \"Pain au chocolat\",\n          \"prix\": 1.4\n        },\n        {\n          \"nom\": \"Chausson\",\n          \"prix\": 1.8\n        }\n      ]\n    }\n  ]\n}</code></pre>",
  "q": "1. Le <b>Chausson</b> n’est plus vendu : supprime-le du rayon Viennoiseries avec <code>splice</code>.<br>2. Supprime l’étiquette <b>ville</b> de la boutique avec <code>delete</code>.<br>3. Supprime le <b>dernier</b> produit du rayon Pains, sans écrire son numéro à la main.<br>4. Supprime <b>tout le premier rayon</b>.",
  "h": "",
  "c": [
   [
    "boutique",
    {
     "nom": "Pain d'Or",
     "rayons": [
      {
       "nom": "Viennoiseries",
       "produits": [
        {
         "nom": "Croissant",
         "prix": 1.2
        },
        {
         "nom": "Pain au chocolat",
         "prix": 1.4
        }
       ]
      }
     ]
    },
    "La boutique est dans l’état demandé"
   ],
   {
    "m": "splice",
    "t": "Vous utilisez splice"
   },
   {
    "m": "delete",
    "t": "Vous utilisez delete"
   },
   {
    "m": "length",
    "t": "Vous utilisez length"
   }
  ],
  "b": "const boutique = {\"nom\":\"Pain d'Or\",\"ville\":\"Nice\",\"rayons\":[{\"nom\":\"Pains\",\"produits\":[{\"nom\":\"Baguette\",\"prix\":1.1},{\"nom\":\"Campagne\",\"prix\":3.5}]},{\"nom\":\"Viennoiseries\",\"produits\":[{\"nom\":\"Croissant\",\"prix\":1.2},{\"nom\":\"Pain au chocolat\",\"prix\":1.4},{\"nom\":\"Chausson\",\"prix\":1.8}]}]};",
  "s": "// Modifiez boutique ici\n",
  "a": "boutique.rayons[1].produits.splice(2, 1);\ndelete boutique.ville;\nboutique.rayons[0].produits.splice(boutique.rayons[0].produits.length - 1, 1);\nboutique.rayons.splice(0, 1);"
 },
 {
  "id": "bip-pixa-predire",
  "t": "Ce que renvoie la page",
  "l": "<p>Devine ce que la console affiche. Deux pièges : le type de <code>textContent</code>, et un élément qui n’existe pas.</p><p>La page :</p><pre><code>&lt;p class=\"compteur\"&gt;0&lt;/p&gt;</code></pre>",
  "q": "Lisez la page et le code.",
  "h": "",
  "c": [],
  "x": "const compteur = document.querySelector(\".compteur\");\nconsole.log(compteur.textContent);\nconsole.log(typeof compteur.textContent);\ncompteur.textContent = 5;\nconsole.log(compteur.textContent === \"5\");\nconst rien = document.querySelector(\".inexistant\");\nconsole.log(rien);",
  "predict": [
   "0",
   "string",
   "true",
   "null"
  ],
  "why": [
   "Le texte de l’élément : 0.",
   "<code>textContent</code> est <b>toujours</b> du texte (string), même s’il ressemble à un nombre.",
   "On a donné le nombre 5, mais la page l’a transformé en texte \"5\". Donc <code>=== \"5\"</code> est vrai.",
   "Aucun élément n’a la classe <code>inexistant</code> : <code>querySelector</code> renvoie <code>null</code> (rien). Si on écrivait <code>rien.textContent</code>, ce serait l’erreur « Cannot read properties of null »."
  ]
 },
 {
  "id": "bip-pixa-completer",
  "t": "Le bouton J’aime",
  "l": "<p>Le bouton le plus célèbre du web : J’aime. Complète le code, puis clique dessus dans l’onglet Page.</p><p>La page :</p><pre><code>&lt;div class=\"post\"&gt;\n  &lt;div class=\"photo-post\"&gt;&lt;/div&gt;\n  &lt;div class=\"actions-post\"&gt;\n    &lt;button class=\"like\"&gt;♥ J’aime&lt;/button&gt;\n    &lt;span class=\"nb-likes\"&gt;128&lt;/span&gt;\n  &lt;/div&gt;\n&lt;/div&gt;</code></pre>",
  "q": "Complète les cases vides.<br>Lance, puis clique sur J’aime dans l’onglet <b>Page</b>.<br>Réponds aux questions pour valider.",
  "h": "Case 1 : le sélecteur CSS du bouton (une classe : avec un point).",
  "c": [
   [
    "Au chargement, rien ne change (128)",
    true,
    "Au chargement, rien ne change (128)"
   ],
   [
    "Après 1 clic : 129 et le cœur devient rouge (classe aime)",
    true,
    "Après 1 clic : 129 et le cœur devient rouge (classe aime)"
   ],
   [
    "Après 2 clics : 130",
    true,
    "Après 2 clics : 130"
   ]
  ],
  "a": "const bouton = document.querySelector(\".like\");\nconst nombre = document.querySelector(\".nb-likes\");\nlet likes = 128;\n\nbouton.addEventListener(\"click\", () => {\n  likes = likes + 1;\n  nombre.textContent = likes;\n  bouton.classList.add(\"aime\");\n});",
  "s": "const bouton = document.querySelector(___);\nconst nombre = document.querySelector(\".nb-likes\");\nlet likes = 128;\n\nbouton.addEventListener(___, () => {\n  likes = ___;\n  nombre.textContent = ___;\n  bouton.classList.___(\"aime\");\n});",
  "bip": {
   "stage": [
    [
     "div",
     {
      "class": "post"
     },
     [
      [
       "div",
       {
        "class": "photo-post"
       },
       []
      ],
      [
       "div",
       {
        "class": "actions-post"
       },
       [
        [
         "button",
         {
          "class": "like"
         },
         [
          "♥ J’aime"
         ]
        ],
        [
         "span",
         {
          "class": "nb-likes"
         },
         [
          "128"
         ]
        ]
       ]
      ]
     ]
    ]
   ],
   "names": [
    "bouton",
    "nombre",
    "likes"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => txt(freshRun(c).stage, \".nb-likes\") === \"128\"",
    "c => { const r = freshRun(c); const b = r.stage.querySelector(\".like\"); if (!b) return false; b.click(); if (txt(r.stage, \".nb-likes\") !== \"129\") return false; return b.classList.contains(\"aime\") || \"Le nombre est bon, mais il manque la classe `aime`.\"; }",
    "c => { const r = freshRun(c); const b = r.stage.querySelector(\".like\"); if (!b) return false; b.click(); b.click(); return txt(r.stage, \".nb-likes\") === \"130\"; }"
   ]
  }
 },
 {
  "id": "bip-pixa-mission",
  "t": "Le mode sombre",
  "l": "<p>Commande de Pixa : un bouton pour passer en mode sombre, et revenir en mode clair. Le design est déjà prêt dans le CSS.</p><p>La page :</p><pre><code>&lt;div class=\"app\"&gt;\n  &lt;p class=\"app-titre\"&gt;Pixa&lt;/p&gt;\n  &lt;p class=\"app-texte\"&gt;Ton fil d’actualité&lt;/p&gt;\n  &lt;button class=\"theme\"&gt;Mode sombre&lt;/button&gt;\n&lt;/div&gt;</code></pre>",
  "q": "Au clic sur <code>.theme</code>, ajoute ou enlève la classe <code>sombre</code> sur <code>.app</code>.<br>Si <code>.app</code> a la classe <code>sombre</code>, le bouton affiche <code>Mode clair</code>, sinon <code>Mode sombre</code>.<br>Teste dans l’onglet <b>Page</b> en cliquant plusieurs fois.",
  "h": "<code>bouton.addEventListener(\"click\", () =&gt; { … });</code>",
  "c": [
   [
    "Après 1 clic : l’app est sombre et le bouton dit Mode clair",
    true,
    "Après 1 clic : l’app est sombre et le bouton dit Mode clair"
   ],
   [
    "Après 2 clics : retour en clair et Mode sombre",
    true,
    "Après 2 clics : retour en clair et Mode sombre"
   ],
   [
    "Tu écoutes le clic avec addEventListener",
    true,
    "Tu écoutes le clic avec addEventListener"
   ]
  ],
  "a": "const app = document.querySelector(\".app\");\nconst bouton = document.querySelector(\".theme\");\n\nbouton.addEventListener(\"click\", () => {\n  app.classList.toggle(\"sombre\");\n\n  if (app.classList.contains(\"sombre\")) {\n    bouton.textContent = \"Mode clair\";\n  } else {\n    bouton.textContent = \"Mode sombre\";\n  }\n});",
  "s": "const app = document.querySelector(\".app\");\nconst bouton = document.querySelector(\".theme\");\n\n",
  "bip": {
   "stage": [
    [
     "div",
     {
      "class": "app"
     },
     [
      [
       "p",
       {
        "class": "app-titre"
       },
       [
        "Pixa"
       ]
      ],
      [
       "p",
       {
        "class": "app-texte"
       },
       [
        "Ton fil d’actualité"
       ]
      ],
      [
       "button",
       {
        "class": "theme"
       },
       [
        "Mode sombre"
       ]
      ]
     ]
    ]
   ],
   "names": [
    "app",
    "bouton"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => { const r = freshRun(c); const b = r.stage.querySelector(\".theme\"), a = r.stage.querySelector(\".app\"); if (!b) return false; b.click(); if (!a.classList.contains(\"sombre\")) return false; return norm(b.textContent) === \"Mode clair\" || \"L’app est sombre, mais le bouton ne dit pas « Mode clair ».\"; }",
    "c => { const r = freshRun(c); const b = r.stage.querySelector(\".theme\"), a = r.stage.querySelector(\".app\"); if (!b) return false; b.click(); b.click(); if (a.classList.contains(\"sombre\")) return \"Au 2e clic, la classe doit partir : `classList.toggle` fait les deux.\"; return norm(b.textContent) === \"Mode sombre\"; }",
    "c => /addEventListener\\s*\\(\\s*[\"']click[\"']/.test(c.code)"
   ]
  }
 },
 {
  "id": "bip-malin-predire",
  "t": "Compter les éléments",
  "l": "<p>Devine combien d’éléments contient la liste à chaque moment. Indice : un élément fabriqué n’est pas forcément sur la page.</p><p>La page :</p><pre><code>&lt;ul class=\"liste\"&gt;&lt;li&gt;Pain&lt;/li&gt;&lt;/ul&gt;</code></pre>",
  "q": "Lisez la page et le code.",
  "h": "",
  "c": [],
  "x": "const liste = document.querySelector(\".liste\");\nconsole.log(liste.children.length);\nconst li = document.createElement(\"li\");\nli.textContent = \"Lait\";\nconsole.log(liste.children.length);\nliste.appendChild(li);\nconsole.log(liste.children.length);\nliste.innerHTML = \"\";\nconsole.log(liste.children.length);",
  "predict": [
   "1",
   "1",
   "2",
   "0"
  ],
  "why": [
   "<code>children</code> = les éléments à l’intérieur de la liste. Au départ, un seul : Pain.",
   "Le <code>li</code> Lait est fabriqué, mais pas encore accroché : la liste en contient toujours 1.",
   "Après <code>appendChild</code>, il est dans la liste : 2.",
   "<code>innerHTML = \"\"</code> vide tout le contenu de la liste : 0."
  ]
 },
 {
  "id": "bip-malin-completer",
  "t": "La fonction afficher",
  "l": "<p>Une appli redessine sa liste à chaque changement. Complète la fonction <code>afficher</code>. Attention : elle est appelée <b>deux fois</b>.</p><p>La page :</p><pre><code>&lt;ul class=\"liste\"&gt;&lt;/ul&gt;</code></pre>",
  "q": "Complète les cases vides.<br>Lance : la liste doit contenir exactement 3 articles, même si <code>afficher</code> est appelée deux fois.<br>Réponds aux questions pour valider.",
  "h": "Case 1 : vider le contenu de la liste.",
  "c": [
   [
    "La liste affiche Pain, Lait, Œufs",
    true,
    "La liste affiche Pain, Lait, Œufs"
   ]
  ],
  "a": "const ul = document.querySelector(\".liste\");\nconst courses = [\"Pain\", \"Lait\"];\n\nfunction afficher() {\n  ul.innerHTML = \"\";\n  courses.forEach((article) => {\n    const li = document.createElement(\"li\");\n    li.textContent = article;\n    ul.appendChild(li);\n  });\n}\n\ncourses.push(\"Œufs\");\nafficher();\nafficher();",
  "s": "const ul = document.querySelector(\".liste\");\nconst courses = [\"Pain\", \"Lait\"];\n\nfunction afficher() {\n  ul.___;\n  courses.forEach((article) => {\n    const li = document.___;\n    li.textContent = ___;\n    ul.___;\n  });\n}\n\ncourses.push(\"Œufs\");\nafficher();\nafficher();",
  "bip": {
   "stage": [
    [
     "ul",
     {
      "class": "liste"
     },
     []
    ]
   ],
   "names": [
    "ul",
    "courses",
    "afficher",
    "li"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => { const lis = [...c.runs[0].stage.querySelectorAll(\".liste li\")].map(e => norm(e.textContent)); if (lis.length === 6) return \"6 articles au lieu de 3 : la liste n’est pas vidée au début d’`afficher`.\"; return JSON.stringify(lis) === JSON.stringify([\"Pain\", \"Lait\", \"Œufs\"]); }"
   ]
  }
 },
 {
  "id": "bip-malin-bouton",
  "t": "Le bouton ✕",
  "l": "<p>Chaque article de la liste a maintenant un bouton ✕. Au clic, l’article doit disparaître des <b>données</b> et de la <b>page</b>. Complète les cases.</p><p>La page :</p><pre><code>&lt;ul class=\"liste\"&gt;&lt;/ul&gt;</code></pre>",
  "q": "Complète les cases vides.<br>Lance, puis clique sur les ✕ dans l’onglet <b>Page</b>.<br>Réponds aux questions pour valider.",
  "h": "Case 1 : la méthode qui crée un nouveau tableau avec seulement les éléments qui passent un test.",
  "c": [
   [
    "Au départ, la liste affiche 3 articles",
    true,
    "Au départ, la liste affiche 3 articles"
   ],
   [
    "Clic sur le ✕ de Lait : il reste Pain et Pommes",
    true,
    "Clic sur le ✕ de Lait : il reste Pain et Pommes"
   ],
   [
    "Deux suppressions de suite marchent",
    true,
    "Deux suppressions de suite marchent"
   ]
  ],
  "a": "const ul = document.querySelector(\".liste\");\nlet courses = [\"Pain\", \"Lait\", \"Pommes\"];\n\nfunction afficher() {\n  ul.innerHTML = \"\";\n  courses.forEach((article) => {\n    const li = document.createElement(\"li\");\n    li.textContent = article + \" \";\n    const bouton = document.createElement(\"button\");\n    bouton.textContent = \"✕\";\n    bouton.addEventListener(\"click\", () => {\n      courses = courses.filter((a) => a !== article);\n      afficher();\n    });\n    li.appendChild(bouton);\n    ul.appendChild(li);\n  });\n}\n\nafficher();",
  "s": "const ul = document.querySelector(\".liste\");\nlet courses = [\"Pain\", \"Lait\", \"Pommes\"];\n\nfunction afficher() {\n  ul.innerHTML = \"\";\n  courses.forEach((article) => {\n    const li = document.createElement(\"li\");\n    li.textContent = article + \" \";\n    const bouton = document.createElement(\"button\");\n    bouton.textContent = \"✕\";\n    bouton.addEventListener(\"click\", () => {\n      courses = courses.___((a) => a ___ article);\n      ___;\n    });\n    li.appendChild(bouton);\n    ul.appendChild(li);\n  });\n}\n\nafficher();",
  "bip": {
   "stage": [
    [
     "ul",
     {
      "class": "liste"
     },
     []
    ]
   ],
   "names": [
    "ul",
    "courses",
    "afficher",
    "li",
    "bouton"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => c.runs[0].stage.querySelectorAll(\".liste li\").length === 3",
    "c => { const r = freshRun(c); const lis = [...r.stage.querySelectorAll(\".liste li\")]; const lait = lis.find(li => li.firstChild && li.firstChild.textContent.trim() === \"Lait\"); if (!lait) return false; lait.querySelector(\"button\").click(); const names = [...r.stage.querySelectorAll(\".liste li\")].map(li => li.firstChild.textContent.trim()); if (names.length === 3) return \"Rien n’a disparu : as-tu rappelé `afficher()` après avoir changé le tableau ?\"; return JSON.stringify(names) === JSON.stringify([\"Pain\", \"Pommes\"]) || (names.length === 1 ? \"Il ne reste que \" + names[0] + \" : le test du filter garde l’inverse de ce qu’il faut. Garde ceux qui sont **différents** de l’article cliqué.\" : false); }",
    "c => { const r = freshRun(c); const click = name => { const li = [...r.stage.querySelectorAll(\".liste li\")].find(x => x.firstChild.textContent.trim() === name); if (li) li.querySelector(\"button\").click(); }; click(\"Pain\"); click(\"Pommes\"); const names = [...r.stage.querySelectorAll(\".liste li\")].map(li => li.firstChild.textContent.trim()); return JSON.stringify(names) === JSON.stringify([\"Lait\"]); }"
   ]
  }
 },
 {
  "id": "bip-malin-mission",
  "t": "L’appli de courses",
  "l": "<p>Mission finale de ton stage : l’appli complète. Un formulaire pour ajouter, une liste qui se redessine, un total. Tu as tout appris pour y arriver.</p><p>La page :</p><pre><code>&lt;form class=\"ajout\"&gt;\n  &lt;input id=\"article\" type=\"text\" placeholder=\"Ex : tomates\"&gt;\n  &lt;button type=\"submit\"&gt;Ajouter&lt;/button&gt;\n&lt;/form&gt;\n&lt;ul class=\"liste\"&gt;&lt;/ul&gt;\n&lt;p class=\"total\"&gt;0 article&lt;/p&gt;</code></pre>",
  "q": "Dans <code>afficher</code> : vide la liste, fabrique un <code>li</code> par article du tableau <code>courses</code>, puis affiche le total : <code>2 articles</code> (ou <code>1 article</code> au singulier).<br>À l’envoi du formulaire : empêche le rechargement ; si le champ n’est pas vide, ajoute l’article au tableau, vide le champ et appelle <code>afficher</code>.<br>Teste dans l’onglet <b>Page</b>.<br>Bonus (non noté) : au clic sur un article, il se barre (classe <code>fait</code>).",
  "h": "Dans <code>afficher</code> : <code>liste.innerHTML = \"\";</code> puis <code>courses.forEach((article) =&gt; { … });</code> puis <code>total.textContent = courses.length + \" articles\";</code>",
  "c": [
   [
    "Ajouter « tomates » : 1 ligne dans la liste",
    true,
    "Ajouter « tomates » : 1 ligne dans la liste"
   ],
   [
    "Ajouter deux articles : 2 lignes, sans doublon, dans l’ordre",
    true,
    "Ajouter deux articles : 2 lignes, sans doublon, dans l’ordre"
   ],
   [
    "Le total affiche 2 articles",
    true,
    "Le total affiche 2 articles"
   ],
   [
    "Le champ est vidé après chaque ajout",
    true,
    "Le champ est vidé après chaque ajout"
   ],
   [
    "Un champ vide n’ajoute rien",
    true,
    "Un champ vide n’ajoute rien"
   ],
   [
    "La page ne se recharge pas",
    true,
    "La page ne se recharge pas"
   ]
  ],
  "a": "const formulaire = document.querySelector(\".ajout\");\nconst champ = document.querySelector(\"#article\");\nconst liste = document.querySelector(\".liste\");\nconst total = document.querySelector(\".total\");\n\nconst courses = [];\n\nfunction afficher() {\n  liste.innerHTML = \"\";\n  courses.forEach((article) => {\n    const li = document.createElement(\"li\");\n    li.textContent = article;\n    li.addEventListener(\"click\", () => {\n      li.classList.toggle(\"fait\");\n    });\n    liste.appendChild(li);\n  });\n\n  if (courses.length > 1) {\n    total.textContent = courses.length + \" articles\";\n  } else {\n    total.textContent = courses.length + \" article\";\n  }\n}\n\nformulaire.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const texte = champ.value;\n  if (texte !== \"\") {\n    courses.push(texte);\n    champ.value = \"\";\n    afficher();\n  }\n});",
  "s": "const formulaire = document.querySelector(\".ajout\");\nconst champ = document.querySelector(\"#article\");\nconst liste = document.querySelector(\".liste\");\nconst total = document.querySelector(\".total\");\n\nconst courses = [];\n\nfunction afficher() {\n  // 1. vider la liste\n  // 2. pour chaque article : créer un li, le remplir, l'accrocher\n  // 3. mettre à jour le total\n}\n\nformulaire.addEventListener(\"submit\", (event) => {\n  // 4. empêcher le rechargement\n  // 5. si le champ n'est pas vide : ajouter, vider le champ, réafficher\n});\n",
  "bip": {
   "stage": [
    [
     "form",
     {
      "class": "ajout"
     },
     [
      [
       "input",
       {
        "id": "article",
        "type": "text",
        "placeholder": "Ex : tomates"
       },
       []
      ],
      [
       "button",
       {
        "type": "submit"
       },
       [
        "Ajouter"
       ]
      ]
     ]
    ],
    [
     "ul",
     {
      "class": "liste"
     },
     []
    ],
    [
     "p",
     {
      "class": "total"
     },
     [
      "0 article"
     ]
    ]
   ],
   "names": [
    "formulaire",
    "champ",
    "liste",
    "total",
    "courses",
    "afficher",
    "li",
    "texte"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => { const r = freshRun(c); typeIn(r.stage, \"#article\", \"tomates\"); submitForm(r.stage, \".ajout\"); const lis = [...r.stage.querySelectorAll(\".liste li\")].map(e => norm(e.textContent)); return JSON.stringify(lis) === JSON.stringify([\"tomates\"]); }",
    "c => { const r = freshRun(c); typeIn(r.stage, \"#article\", \"tomates\"); submitForm(r.stage, \".ajout\"); typeIn(r.stage, \"#article\", \"pain\"); submitForm(r.stage, \".ajout\"); const lis = [...r.stage.querySelectorAll(\".liste li\")].map(e => norm(e.textContent)); if (lis.length === 3) return \"3 lignes pour 2 articles : la liste n’est pas vidée dans `afficher`.\"; return JSON.stringify(lis) === JSON.stringify([\"tomates\", \"pain\"]); }",
    "c => { const r = freshRun(c); typeIn(r.stage, \"#article\", \"a\"); submitForm(r.stage, \".ajout\"); const one = txt(r.stage, \".total\"); typeIn(r.stage, \"#article\", \"b\"); submitForm(r.stage, \".ajout\"); if (txt(r.stage, \".total\") !== \"2 articles\") return false; return one === \"1 article\" || one === \"1 articles\" || \"Avec 1 article, le total affiche « \" + one + \" ».\"; }",
    "c => { const r = freshRun(c); typeIn(r.stage, \"#article\", \"tomates\"); submitForm(r.stage, \".ajout\"); return r.stage.querySelector(\"#article\").value === \"\"; }",
    "c => { const r = freshRun(c); typeIn(r.stage, \"#article\", \"\"); submitForm(r.stage, \".ajout\"); return r.stage.querySelectorAll(\".liste li\").length === 0; }",
    "c => { const r = freshRun(c); typeIn(r.stage, \"#article\", \"x\"); return submitForm(r.stage, \".ajout\").defaultPrevented; }"
   ]
  }
 },
 {
  "id": "bip-gazette-reparer",
  "t": "L’inscription fantôme",
  "l": "<p>Bug sur La Gazette : quoi qu’on tape, le site répond « Écris ton adresse ». Et la page se recharge. Deux bugs, à toi.</p><p>La page :</p><pre><code>&lt;form class=\"newsletter\"&gt;\n  &lt;label for=\"email\"&gt;Ton e-mail&lt;/label&gt;\n  &lt;input id=\"email\" type=\"text\" placeholder=\"toi@exemple.fr\"&gt;\n  &lt;button type=\"submit\"&gt;S’inscrire&lt;/button&gt;\n  &lt;p class=\"message\"&gt;&lt;/p&gt;\n&lt;/form&gt;</code></pre>",
  "q": "Lance, puis teste dans l’onglet <b>Page</b> : tape une adresse et clique sur S’inscrire.<br>Utilise le <b>pas à pas</b> : à quel moment la ligne <code>const email = champ.value</code> s’exécute-t-elle ?<br>Corrige les deux bugs.",
  "h": "Le pas à pas montre que <code>const email = champ.value</code> s’exécute au chargement, quand le champ est vide.",
  "c": [
   [
    "Avec une adresse tapée : Inscription de lea@mail.fr",
    true,
    "Avec une adresse tapée : Inscription de lea@mail.fr"
   ],
   [
    "La page ne se recharge pas (preventDefault)",
    true,
    "La page ne se recharge pas (preventDefault)"
   ],
   [
    "Avec le champ vide : Écris ton adresse",
    true,
    "Avec le champ vide : Écris ton adresse"
   ]
  ],
  "a": "const formulaire = document.querySelector(\".newsletter\");\nconst champ = document.querySelector(\"#email\");\nconst message = document.querySelector(\".message\");\n\nformulaire.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const email = champ.value;\n  if (email === \"\") {\n    message.textContent = \"Écris ton adresse\";\n  } else {\n    message.textContent = \"Inscription de \" + email;\n  }\n});",
  "s": "const formulaire = document.querySelector(\".newsletter\");\nconst champ = document.querySelector(\"#email\");\nconst message = document.querySelector(\".message\");\nconst email = champ.value;\n\nformulaire.addEventListener(\"submit\", () => {\n  if (email === \"\") {\n    message.textContent = \"Écris ton adresse\";\n  } else {\n    message.textContent = \"Inscription de \" + email;\n  }\n});\n",
  "bip": {
   "stage": [
    [
     "form",
     {
      "class": "newsletter"
     },
     [
      [
       "label",
       {
        "for": "email"
       },
       [
        "Ton e-mail"
       ]
      ],
      [
       "input",
       {
        "id": "email",
        "type": "text",
        "placeholder": "toi@exemple.fr"
       },
       []
      ],
      [
       "button",
       {
        "type": "submit"
       },
       [
        "S’inscrire"
       ]
      ],
      [
       "p",
       {
        "class": "message"
       },
       []
      ]
     ]
    ]
   ],
   "names": [
    "formulaire",
    "champ",
    "message",
    "email"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => { const r = freshRun(c); r.stage.querySelector(\"#email\").value = \"lea@mail.fr\"; submitForm(r.stage, \".newsletter\"); const t = txt(r.stage, \".message\"); if (t === \"Inscription de lea@mail.fr\") return true; return t === \"Écris ton adresse\" ? \"Le site dit que le champ est vide alors qu’il est rempli : `email` a été lu au chargement, quand le champ était encore vide.\" : false; }",
    "c => { const r = freshRun(c); r.stage.querySelector(\"#email\").value = \"a@b.fr\"; return submitForm(r.stage, \".newsletter\").defaultPrevented || \"Sans `event.preventDefault()`, la page se recharge et le message disparaît.\"; }",
    "c => { const r = freshRun(c); submitForm(r.stage, \".newsletter\"); return txt(r.stage, \".message\") === \"Écris ton adresse\"; }"
   ]
  }
 },
 {
  "id": "bip-gazette-compteur",
  "t": "Le compteur de caractères",
  "l": "<p>La Gazette ajoute un champ « Ton message » limité à 140 caractères. Il faut un compteur qui change <b>pendant</b> qu’on tape.</p><p>La page :</p><pre><code>&lt;div class=\"message-box\"&gt;\n  &lt;label for=\"texte\"&gt;Ton message&lt;/label&gt;\n  &lt;textarea id=\"texte\" rows=\"3\"&gt;&lt;/textarea&gt;\n  &lt;p class=\"compteur\"&gt;0 / 140&lt;/p&gt;\n&lt;/div&gt;</code></pre>",
  "q": "À chaque frappe dans <code>#texte</code> (événement <code>\"input\"</code>), affiche le nombre de caractères dans <code>.compteur</code> sous la forme <code>12 / 140</code>.<br>Si le nombre dépasse 140, ajoute la classe <code>trop</code> à <code>.compteur</code> ; sinon, enlève-la.<br>Teste dans l’onglet <b>Page</b>.",
  "h": "<code>texte.addEventListener(\"input\", () =&gt; { … });</code>",
  "c": [
   [
    "Après avoir tapé « Bonjour » : 7 / 140",
    true,
    "Après avoir tapé « Bonjour » : 7 / 140"
   ],
   [
    "Au-delà de 140 caractères, .compteur a la classe trop",
    true,
    "Au-delà de 140 caractères, .compteur a la classe trop"
   ],
   [
    "Si on efface, la classe trop disparaît",
    true,
    "Si on efface, la classe trop disparaît"
   ]
  ],
  "a": "const texte = document.querySelector(\"#texte\");\nconst compteur = document.querySelector(\".compteur\");\n\ntexte.addEventListener(\"input\", () => {\n  const nb = texte.value.length;\n  compteur.textContent = nb + \" / 140\";\n\n  if (nb > 140) {\n    compteur.classList.add(\"trop\");\n  } else {\n    compteur.classList.remove(\"trop\");\n  }\n});",
  "s": "const texte = document.querySelector(\"#texte\");\nconst compteur = document.querySelector(\".compteur\");\n\n",
  "bip": {
   "stage": [
    [
     "div",
     {
      "class": "message-box"
     },
     [
      [
       "label",
       {
        "for": "texte"
       },
       [
        "Ton message"
       ]
      ],
      [
       "textarea",
       {
        "id": "texte",
        "rows": "3"
       },
       []
      ],
      [
       "p",
       {
        "class": "compteur"
       },
       [
        "0 / 140"
       ]
      ]
     ]
    ]
   ],
   "names": [
    "texte",
    "compteur",
    "nb"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => { const r = freshRun(c); typeIn(r.stage, \"#texte\", \"Bonjour\", \"input\"); const t = txt(r.stage, \".compteur\"); return t === \"7 / 140\" || (t === \"0 / 140\" ? \"Le compteur ne bouge pas : écoutes-tu l’événement \\\"input\\\" sur #texte ?\" : false); }",
    "c => { const r = freshRun(c); typeIn(r.stage, \"#texte\", \"a\".repeat(141), \"input\"); return txt(r.stage, \".compteur\") === \"141 / 140\" && r.stage.querySelector(\".compteur\").classList.contains(\"trop\"); }",
    "c => { const r = freshRun(c); typeIn(r.stage, \"#texte\", \"a\".repeat(150), \"input\"); typeIn(r.stage, \"#texte\", \"ok\", \"input\"); return !r.stage.querySelector(\".compteur\").classList.contains(\"trop\") && txt(r.stage, \".compteur\") === \"2 / 140\"; }"
   ]
  }
 },
 {
  "id": "bip-gazette-mission",
  "t": "Le formulaire complet",
  "l": "<p>Commande finale de La Gazette : le formulaire de création de compte, avec ses messages d’erreur. Le jeu va tester 4 cas.</p><p>La page :</p><pre><code>&lt;form class=\"inscription\"&gt;\n  &lt;label for=\"prenom\"&gt;Prénom&lt;/label&gt;\n  &lt;input id=\"prenom\" type=\"text\"&gt;\n  &lt;label for=\"email\"&gt;E-mail&lt;/label&gt;\n  &lt;input id=\"email\" type=\"text\"&gt;\n  &lt;button type=\"submit\"&gt;Créer mon compte&lt;/button&gt;\n  &lt;p class=\"erreur\"&gt;&lt;/p&gt;\n  &lt;p class=\"succes\"&gt;&lt;/p&gt;\n&lt;/form&gt;</code></pre>",
  "q": "À l’envoi du formulaire, empêche le rechargement.<br>Si le prénom est vide : <code>.erreur</code> affiche <code>Le prénom est obligatoire</code>.<br>Sinon, si l’e-mail ne contient pas <code>@</code> : <code>.erreur</code> affiche <code>Adresse e-mail invalide</code>.<br>Sinon : <code>.erreur</code> est vidé et <code>.succes</code> affiche <code>Bienvenue Léa !</code> (avec le prénom tapé).",
  "h": "Le squelette : <code>formulaire.addEventListener(\"submit\", (event) =&gt; { event.preventDefault(); … });</code>",
  "c": [
   [
    "Prénom vide : Le prénom est obligatoire",
    true,
    "Prénom vide : Le prénom est obligatoire"
   ],
   [
    "E-mail sans @ : Adresse e-mail invalide",
    true,
    "E-mail sans @ : Adresse e-mail invalide"
   ],
   [
    "Tout est bon : Bienvenue Léa ! et plus d’erreur",
    true,
    "Tout est bon : Bienvenue Léa ! et plus d’erreur"
   ],
   [
    "Ça marche avec un autre prénom (test caché)",
    true,
    "Ça marche avec un autre prénom (test caché)"
   ],
   [
    "La page ne se recharge pas",
    true,
    "La page ne se recharge pas"
   ]
  ],
  "a": "const formulaire = document.querySelector(\".inscription\");\nconst champPrenom = document.querySelector(\"#prenom\");\nconst champEmail = document.querySelector(\"#email\");\nconst erreur = document.querySelector(\".erreur\");\nconst succes = document.querySelector(\".succes\");\n\nformulaire.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const prenom = champPrenom.value;\n  const email = champEmail.value;\n\n  if (prenom === \"\") {\n    erreur.textContent = \"Le prénom est obligatoire\";\n  } else if (!email.includes(\"@\")) {\n    erreur.textContent = \"Adresse e-mail invalide\";\n  } else {\n    erreur.textContent = \"\";\n    succes.textContent = \"Bienvenue \" + prenom + \" !\";\n  }\n});",
  "s": "const formulaire = document.querySelector(\".inscription\");\nconst champPrenom = document.querySelector(\"#prenom\");\nconst champEmail = document.querySelector(\"#email\");\nconst erreur = document.querySelector(\".erreur\");\nconst succes = document.querySelector(\".succes\");\n\n",
  "bip": {
   "stage": [
    [
     "form",
     {
      "class": "inscription"
     },
     [
      [
       "label",
       {
        "for": "prenom"
       },
       [
        "Prénom"
       ]
      ],
      [
       "input",
       {
        "id": "prenom",
        "type": "text"
       },
       []
      ],
      [
       "label",
       {
        "for": "email"
       },
       [
        "E-mail"
       ]
      ],
      [
       "input",
       {
        "id": "email",
        "type": "text"
       },
       []
      ],
      [
       "button",
       {
        "type": "submit"
       },
       [
        "Créer mon compte"
       ]
      ],
      [
       "p",
       {
        "class": "erreur"
       },
       []
      ],
      [
       "p",
       {
        "class": "succes"
       },
       []
      ]
     ]
    ]
   ],
   "names": [
    "formulaire",
    "champPrenom",
    "champEmail",
    "erreur",
    "succes",
    "prenom",
    "email"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => { const r = freshRun(c); r.stage.querySelector(\"#email\").value = \"lea@mail.fr\"; submitForm(r.stage, \".inscription\"); return txt(r.stage, \".erreur\") === \"Le prénom est obligatoire\"; }",
    "c => { const r = freshRun(c); r.stage.querySelector(\"#prenom\").value = \"Léa\"; r.stage.querySelector(\"#email\").value = \"lea.mail.fr\"; submitForm(r.stage, \".inscription\"); return txt(r.stage, \".erreur\") === \"Adresse e-mail invalide\"; }",
    "c => { const r = freshRun(c); const f = r.stage; f.querySelector(\"#prenom\").value = \"Léa\"; f.querySelector(\"#email\").value = \"x\"; submitForm(f, \".inscription\"); f.querySelector(\"#email\").value = \"lea@mail.fr\"; submitForm(f, \".inscription\"); if (txt(f, \".succes\") !== \"Bienvenue Léa !\") return false; return txt(f, \".erreur\") === \"\" || \"Le message d’erreur d’avant est resté affiché : vide `.erreur` quand tout est bon.\"; }",
    "c => { const r = freshRun(c); r.stage.querySelector(\"#prenom\").value = \"Axel\"; r.stage.querySelector(\"#email\").value = \"axel@mail.fr\"; submitForm(r.stage, \".inscription\"); return txt(r.stage, \".succes\") === \"Bienvenue Axel !\"; }",
    "c => submitForm(freshRun(c).stage, \".inscription\").defaultPrevented"
   ]
  }
 },
 {
  "id": "bip-escale-predire",
  "t": "Ce que dit l’étiquette",
  "l": "<p>Devine ce que la console affiche. Attention à l’id écrit avec une majuscule à la fin.</p><p>La page :</p><pre><code>&lt;button data-cible=\"profil\"&gt;Mon profil&lt;/button&gt;\n&lt;section id=\"profil\" hidden&gt;&lt;h2&gt;Profil&lt;/h2&gt;&lt;/section&gt;</code></pre>",
  "q": "Lisez la page et le code.",
  "h": "",
  "c": [],
  "x": "const bouton = document.querySelector(\"button\");\nconsole.log(bouton.dataset.cible);\nconsole.log(typeof bouton.dataset.cible);\nconst ecran = document.getElementById(\"profil\");\nconsole.log(ecran.hidden);\necran.hidden = false;\nconsole.log(ecran.hidden);\nconsole.log(document.getElementById(\"Profil\"));",
  "predict": [
   "profil",
   "string",
   "true",
   "false",
   "null"
  ],
  "why": [
   "<code>dataset.cible</code> lit l’attribut <code>data-cible</code> : profil.",
   "Un attribut HTML est <b>toujours</b> du texte : string.",
   "La section a l’attribut <code>hidden</code> dans le HTML : elle est cachée, donc <code>true</code>.",
   "On vient de la montrer : <code>hidden</code> vaut maintenant <code>false</code>.",
   "« Profil » avec une majuscule n’est pas « profil » : aucun élément trouvé, <code>getElementById</code> renvoie <code>null</code>."
  ]
 },
 {
  "id": "bip-escale-burger",
  "t": "Le menu burger",
  "l": "<p>Escale veut un menu qui s’ouvre et se ferme, comme sur toutes les applis mobiles. Complète le code, puis clique sur « Menu » dans l’onglet Page.</p><p>La page :</p><pre><code>&lt;header class=\"barre-appli\"&gt;\n  &lt;b&gt;Escale&lt;/b&gt;\n  &lt;button class=\"burger\" aria-expanded=\"false\"&gt;Menu&lt;/button&gt;\n&lt;/header&gt;\n&lt;nav class=\"menu\"&gt;\n  &lt;a href=\"#\"&gt;Réserver&lt;/a&gt;\n  &lt;a href=\"#\"&gt;Mes réservations&lt;/a&gt;\n  &lt;a href=\"#\"&gt;Contact&lt;/a&gt;\n&lt;/nav&gt;</code></pre>",
  "q": "Complète les cases vides.<br>Lance, puis clique sur « Menu » dans l’onglet <b>Page</b>, deux fois.<br>Réponds aux questions pour valider.",
  "h": "Case 1 : le sélecteur du bouton (une classe : avec un point).",
  "c": [
   [
    "Au chargement, le menu est fermé",
    true,
    "Au chargement, le menu est fermé"
   ],
   [
    "Après 1 clic : menu ouvert, le bouton dit Fermer",
    true,
    "Après 1 clic : menu ouvert, le bouton dit Fermer"
   ],
   [
    "Après 2 clics : menu fermé, le bouton dit Menu",
    true,
    "Après 2 clics : menu fermé, le bouton dit Menu"
   ]
  ],
  "a": "const burger = document.querySelector(\".burger\");\nconst menu = document.querySelector(\".menu\");\n\nburger.addEventListener(\"click\", () => {\n  menu.classList.toggle(\"ouvert\");\n\n  if (menu.classList.contains(\"ouvert\")) {\n    burger.textContent = \"Fermer\";\n    burger.setAttribute(\"aria-expanded\", \"true\");\n  } else {\n    burger.textContent = \"Menu\";\n    burger.setAttribute(\"aria-expanded\", \"false\");\n  }\n});",
  "s": "const burger = document.querySelector(___);\nconst menu = document.querySelector(\".menu\");\n\nburger.addEventListener(\"click\", () => {\n  menu.classList.___(\"ouvert\");\n\n  if (menu.classList.contains(___)) {\n    burger.textContent = \"Fermer\";\n    burger.setAttribute(\"aria-expanded\", \"true\");\n  } else {\n    burger.textContent = ___;\n    burger.setAttribute(\"aria-expanded\", \"false\");\n  }\n});",
  "bip": {
   "stage": [
    [
     "header",
     {
      "class": "barre-appli"
     },
     [
      [
       "b",
       {},
       [
        "Escale"
       ]
      ],
      [
       "button",
       {
        "class": "burger",
        "aria-expanded": "false"
       },
       [
        "Menu"
       ]
      ]
     ]
    ],
    [
     "nav",
     {
      "class": "menu"
     },
     [
      [
       "a",
       {
        "href": "#"
       },
       [
        "Réserver"
       ]
      ],
      [
       "a",
       {
        "href": "#"
       },
       [
        "Mes réservations"
       ]
      ],
      [
       "a",
       {
        "href": "#"
       },
       [
        "Contact"
       ]
      ]
     ]
    ]
   ],
   "names": [
    "burger",
    "menu"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => { const r = freshRun(c); return !r.stage.querySelector(\".menu\").classList.contains(\"ouvert\"); }",
    "c => { const r = freshRun(c); const b = r.stage.querySelector(\".burger\"); if (!b) return false; b.click(); if (!r.stage.querySelector(\".menu\").classList.contains(\"ouvert\")) return false; return norm(b.textContent) === \"Fermer\"; }",
    "c => { const r = freshRun(c); const b = r.stage.querySelector(\".burger\"); if (!b) return false; b.click(); b.click(); if (r.stage.querySelector(\".menu\").classList.contains(\"ouvert\")) return \"Au 2e clic, le menu doit se refermer : `toggle` fait les deux.\"; return norm(b.textContent) === \"Menu\"; }"
   ]
  }
 },
 {
  "id": "bip-escale-reparer",
  "t": "Le message invisible",
  "l": "<p>Bug chez Escale : quand on confirme une réservation, le message de remerciement n’apparaît pas, et le nom reste tapé dans le champ. Deux bugs, à toi.</p><p>La page :</p><pre><code>&lt;form id=\"form-resa\"&gt;\n  &lt;label for=\"nom\"&gt;Ton nom&lt;/label&gt;\n  &lt;input id=\"nom\" type=\"text\"&gt;\n  &lt;button type=\"submit\"&gt;Confirmer&lt;/button&gt;\n&lt;/form&gt;\n&lt;p class=\"merci\" hidden&gt;&lt;/p&gt;</code></pre>",
  "q": "Lance, puis teste dans l’onglet <b>Page</b> : tape un nom et clique sur Confirmer.<br>Le message doit apparaître, et le champ doit se vider.<br>Corrige les deux bugs.",
  "h": "Bug 1 : <code>hidden = true</code> cache l’élément. Pour le montrer, quelle valeur faut-il ?",
  "c": [
   [
    "Après l’envoi avec « Léa » : Merci Léa ! est visible",
    true,
    "Après l’envoi avec « Léa » : Merci Léa ! est visible"
   ],
   [
    "Après l’envoi, le champ du nom est vidé",
    true,
    "Après l’envoi, le champ du nom est vidé"
   ],
   [
    "Le message utilise le nom tapé (test caché avec « Axel »)",
    true,
    "Le message utilise le nom tapé (test caché avec « Axel »)"
   ]
  ],
  "a": "const formulaire = document.getElementById(\"form-resa\");\nconst champNom = document.getElementById(\"nom\");\nconst merci = document.querySelector(\".merci\");\n\nformulaire.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  merci.textContent = \"Merci \" + champNom.value + \" !\";\n  merci.hidden = false;\n  formulaire.reset();\n});",
  "s": "const formulaire = document.getElementById(\"form-resa\");\nconst champNom = document.getElementById(\"nom\");\nconst merci = document.querySelector(\".merci\");\n\nformulaire.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  merci.textContent = \"Merci \" + champNom.value + \" !\";\n  merci.hidden = true;\n});\n",
  "bip": {
   "stage": [
    [
     "form",
     {
      "id": "form-resa"
     },
     [
      [
       "label",
       {
        "for": "nom"
       },
       [
        "Ton nom"
       ]
      ],
      [
       "input",
       {
        "id": "nom",
        "type": "text"
       },
       []
      ],
      [
       "button",
       {
        "type": "submit"
       },
       [
        "Confirmer"
       ]
      ]
     ]
    ],
    [
     "p",
     {
      "class": "merci",
      "hidden": ""
     },
     []
    ]
   ],
   "names": [
    "formulaire",
    "champNom",
    "merci"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => { const r = freshRun(c); r.stage.querySelector(\"#nom\").value = \"Léa\"; submitForm(r.stage, \"#form-resa\"); const m = r.stage.querySelector(\".merci\"); if (txt(r.stage, \".merci\") !== \"Merci Léa !\") return false; return !m.hidden || \"Le texte est bon, mais le message est encore caché : regarde la valeur donnée à `hidden`.\"; }",
    "c => { const r = freshRun(c); r.stage.querySelector(\"#nom\").value = \"Léa\"; submitForm(r.stage, \"#form-resa\"); return r.stage.querySelector(\"#nom\").value === \"\" || \"Le nom est toujours tapé : il manque `formulaire.reset()`.\"; }",
    "c => { const r = freshRun(c); r.stage.querySelector(\"#nom\").value = \"Axel\"; submitForm(r.stage, \"#form-resa\"); return txt(r.stage, \".merci\") === \"Merci Axel !\"; }"
   ]
  }
 },
 {
  "id": "bip-escale-mission",
  "t": "Le parcours de réservation",
  "l": "<p>Commande finale d’Escale : l’appli complète, avec ses 3 écrans. Accueil, réservation, confirmation. Le jeu va tester tout le parcours.</p><p>La page :</p><pre><code>&lt;div class=\"appli\"&gt;\n  &lt;section class=\"ecran\" id=\"accueil\"&gt;\n    &lt;h2&gt;Escale&lt;/h2&gt;\n    &lt;p&gt;Réserve ta table en 30 secondes.&lt;/p&gt;\n    &lt;button data-cible=\"reservation\"&gt;Réserver&lt;/button&gt;\n  &lt;/section&gt;\n  &lt;section class=\"ecran\" id=\"reservation\" hidden&gt;\n    &lt;h2&gt;Réservation&lt;/h2&gt;\n    &lt;form id=\"form-resa\"&gt;\n      &lt;label for=\"nom\"&gt;Ton nom&lt;/label&gt;\n      &lt;input id=\"nom\" type=\"text\"&gt;\n      &lt;label for=\"couverts\"&gt;Nombre de personnes&lt;/label&gt;\n      &lt;input id=\"couverts\" type=\"number\" value=\"2\"&gt;\n      &lt;button type=\"submit\"&gt;Confirmer&lt;/button&gt;\n      &lt;p class=\"erreur\"&gt;&lt;/p&gt;\n    &lt;/form&gt;\n    &lt;button class=\"secondaire\" data-cible=\"accueil\"&gt;← Retour&lt;/button&gt;\n  &lt;/section&gt;\n  &lt;section class=\"ecran\" id=\"confirmation\" hidden&gt;\n    &lt;h2&gt;C’est réservé !&lt;/h2&gt;\n    &lt;p class=\"recap\"&gt;&lt;/p&gt;\n    &lt;button data-cible=\"accueil\"&gt;Retour à l’accueil&lt;/button&gt;\n  &lt;/section&gt;\n&lt;/div&gt;</code></pre>",
  "q": "Écris une fonction <code>afficherEcran(id)</code> : elle cache tous les <code>.ecran</code>, puis montre celui dont l’id est <code>id</code> (avec <code>getElementById</code>).<br>Pour chaque bouton qui a un attribut <code>data-cible</code> : au clic, appelle <code>afficherEcran(bouton.dataset.cible)</code>.<br>À l’envoi de <code>#form-resa</code> : empêche le rechargement. Si le nom est vide, <code>.erreur</code> affiche <code>Ton nom est obligatoire</code>.<br>Sinon : vide <code>.erreur</code>, écris dans <code>.recap</code> <code>Merci Léa, table pour 2 personnes réservée !</code> (avec le nom et le nombre tapés), vide le formulaire avec <code>reset()</code>, puis affiche l’écran <code>confirmation</code>.",
  "h": "La fonction : <code>function afficherEcran(id) { ecrans.forEach((ecran) =&gt; { ecran.hidden = true; }); document.getElementById(id).hidden = false; }</code>",
  "c": [
   [
    "afficherEcran(\"confirmation\") ne montre que l’écran confirmation",
    true,
    "afficherEcran(\"confirmation\") ne montre que l’écran confirmation"
   ],
   [
    "Clic sur « Réserver » : seul l’écran réservation est visible",
    true,
    "Clic sur « Réserver » : seul l’écran réservation est visible"
   ],
   [
    "Clic sur « ← Retour » : on revient à l’accueil",
    true,
    "Clic sur « ← Retour » : on revient à l’accueil"
   ],
   [
    "Nom vide : Ton nom est obligatoire, et on reste sur la réservation",
    true,
    "Nom vide : Ton nom est obligatoire, et on reste sur la réservation"
   ],
   [
    "« Léa », 2 personnes : écran confirmation et Merci Léa, table pour 2 personnes réservée !",
    true,
    "« Léa », 2 personnes : écran confirmation et Merci Léa, table pour 2 personnes réservée !"
   ],
   [
    "Après la réservation, le formulaire est vidé et l’erreur effacée",
    true,
    "Après la réservation, le formulaire est vidé et l’erreur effacée"
   ],
   [
    "Ça marche avec d’autres données (test caché : Axel, 4 personnes)",
    true,
    "Ça marche avec d’autres données (test caché : Axel, 4 personnes)"
   ],
   [
    "Tu lis la cible avec dataset, et la page ne se recharge pas",
    true,
    "Tu lis la cible avec dataset, et la page ne se recharge pas"
   ]
  ],
  "a": "const ecrans = document.querySelectorAll(\".ecran\");\nconst boutons = document.querySelectorAll(\"[data-cible]\");\nconst formulaire = document.getElementById(\"form-resa\");\nconst champNom = document.getElementById(\"nom\");\nconst champCouverts = document.getElementById(\"couverts\");\nconst erreur = document.querySelector(\".erreur\");\nconst recap = document.querySelector(\".recap\");\n\nfunction afficherEcran(id) {\n  ecrans.forEach((ecran) => {\n    ecran.hidden = true;\n  });\n  document.getElementById(id).hidden = false;\n}\n\nboutons.forEach((bouton) => {\n  bouton.addEventListener(\"click\", () => {\n    afficherEcran(bouton.dataset.cible);\n  });\n});\n\nformulaire.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const nom = champNom.value;\n  const couverts = champCouverts.value;\n\n  if (nom === \"\") {\n    erreur.textContent = \"Ton nom est obligatoire\";\n  } else {\n    erreur.textContent = \"\";\n    recap.textContent = \"Merci \" + nom + \", table pour \" + couverts + \" personnes réservée !\";\n    formulaire.reset();\n    afficherEcran(\"confirmation\");\n  }\n});",
  "s": "const ecrans = document.querySelectorAll(\".ecran\");\nconst boutons = document.querySelectorAll(\"[data-cible]\");\nconst formulaire = document.getElementById(\"form-resa\");\nconst champNom = document.getElementById(\"nom\");\nconst champCouverts = document.getElementById(\"couverts\");\nconst erreur = document.querySelector(\".erreur\");\nconst recap = document.querySelector(\".recap\");\n\n",
  "bip": {
   "stage": [
    [
     "div",
     {
      "class": "appli"
     },
     [
      [
       "section",
       {
        "class": "ecran",
        "id": "accueil"
       },
       [
        [
         "h2",
         {},
         [
          "Escale"
         ]
        ],
        [
         "p",
         {},
         [
          "Réserve ta table en 30 secondes."
         ]
        ],
        [
         "button",
         {
          "data-cible": "reservation"
         },
         [
          "Réserver"
         ]
        ]
       ]
      ],
      [
       "section",
       {
        "class": "ecran",
        "id": "reservation",
        "hidden": ""
       },
       [
        [
         "h2",
         {},
         [
          "Réservation"
         ]
        ],
        [
         "form",
         {
          "id": "form-resa"
         },
         [
          [
           "label",
           {
            "for": "nom"
           },
           [
            "Ton nom"
           ]
          ],
          [
           "input",
           {
            "id": "nom",
            "type": "text"
           },
           []
          ],
          [
           "label",
           {
            "for": "couverts"
           },
           [
            "Nombre de personnes"
           ]
          ],
          [
           "input",
           {
            "id": "couverts",
            "type": "number",
            "value": "2"
           },
           []
          ],
          [
           "button",
           {
            "type": "submit"
           },
           [
            "Confirmer"
           ]
          ],
          [
           "p",
           {
            "class": "erreur"
           },
           []
          ]
         ]
        ],
        [
         "button",
         {
          "class": "secondaire",
          "data-cible": "accueil"
         },
         [
          "← Retour"
         ]
        ]
       ]
      ],
      [
       "section",
       {
        "class": "ecran",
        "id": "confirmation",
        "hidden": ""
       },
       [
        [
         "h2",
         {},
         [
          "C’est réservé !"
         ]
        ],
        [
         "p",
         {
          "class": "recap"
         },
         []
        ],
        [
         "button",
         {
          "data-cible": "accueil"
         },
         [
          "Retour à l’accueil"
         ]
        ]
       ]
      ]
     ]
    ]
   ],
   "names": [
    "ecrans",
    "boutons",
    "formulaire",
    "champNom",
    "champCouverts",
    "erreur",
    "recap",
    "afficherEcran",
    "nom",
    "couverts"
   ],
   "helpers": "let silent = false, Ev0; const norm = s => String(s).replace(/\\s+/g, \" \").trim(), V = (r, n) => r && r.vars ? r.vars[n] : undefined, logTexts = r => r ? r.logs.map(l => norm(l.text)) : [], hasText = (r, s) => logTexts(r).includes(norm(s)), txt = (st, sel) => { const e = st && st.querySelector(sel); return e ? norm(e.textContent) : null; }, submitForm = (st, sel) => { const f = st.querySelector(sel), ev = new Ev0(\"submit\"); if (f) f.dispatchEvent(ev); return ev; }, typeIn = (st, sel, v, evt) => { const e = st.querySelector(sel); if (!e) return; e.value = v; if (evt) e.dispatchEvent(new Ev0(evt)); };\nconst visible = (st, id) => { const e = st.querySelector(\"#\" + id); return !!e && !e.hidden; };\r\n\nconst whichVisible = st => [\"accueil\", \"reservation\", \"confirmation\"].filter(x => visible(st, x)).join(\", \") || \"aucun\";\r\n\nconst onlyVisible = (st, id) => [\"accueil\", \"reservation\", \"confirmation\"].every(x => visible(st, x) === (x === id));\r\n",
   "tests": [
    "c => { const r = freshRun(c); const f = V(r, \"afficherEcran\"); if (typeof f !== \"function\") return \"Crée d’abord la fonction `afficherEcran(id)`.\"; try { f(\"confirmation\"); } catch (e) { return /getElementById\\(\\s*[\"'`]#|getElementById\\(\\s*\"#\"\\s*\\+/.test(c.code) ? \"Avec `getElementById`, on écrit l’id **sans** le # : `document.getElementById(id)`.\" : \"`afficherEcran` plante : \" + e.message; } return onlyVisible(r.stage, \"confirmation\") || \"Écrans visibles : \" + whichVisible(r.stage) + \". Il faut cacher tous les écrans, puis montrer seulement le bon.\"; }",
    "c => { const r = freshRun(c); const b = r.stage.querySelector('#accueil [data-cible]'); if (!b) return false; b.click(); return onlyVisible(r.stage, \"reservation\") || \"Après le clic, écrans visibles : \" + whichVisible(r.stage) + \".\"; }",
    "c => { const r = freshRun(c); r.stage.querySelector('#accueil [data-cible]').click(); r.stage.querySelector('#reservation [data-cible=\"accueil\"]').click(); return onlyVisible(r.stage, \"accueil\") || \"Écrans visibles : \" + whichVisible(r.stage) + \".\"; }",
    "c => { const r = freshRun(c); r.stage.querySelector('#accueil [data-cible]').click(); const avant = whichVisible(r.stage); submitForm(r.stage, \"#form-resa\"); if (txt(r.stage, \".erreur\") !== \"Ton nom est obligatoire\") return false; return whichVisible(r.stage) === avant || \"L’erreur s’affiche, mais l’écran a changé : on doit rester sur la réservation.\"; }",
    "c => { const r = freshRun(c); const st = r.stage; st.querySelector('#accueil [data-cible]').click(); st.querySelector(\"#nom\").value = \"Léa\"; submitForm(st, \"#form-resa\"); if (txt(st, \".recap\") !== \"Merci Léa, table pour 2 personnes réservée !\") { if (txt(st, \".erreur\") === \"Ton nom est obligatoire\") return \"Le nom était bien tapé, mais ton code a lu un champ vide : lis `champNom.value` **avant** `formulaire.reset()`.\"; return txt(st, \".recap\") ? \"Le récap affiche « \" + txt(st, \".recap\") + \" ».\" : false; } return onlyVisible(st, \"confirmation\") || \"Le récap est bon, mais l’écran confirmation n’est pas le seul visible (\" + whichVisible(st) + \").\"; }",
    "c => { const r = freshRun(c); const st = r.stage; st.querySelector('#accueil [data-cible]').click(); submitForm(st, \"#form-resa\"); st.querySelector(\"#nom\").value = \"Léa\"; submitForm(st, \"#form-resa\"); if (st.querySelector(\"#nom\").value !== \"\") return \"Le nom est resté dans le champ : il manque `formulaire.reset()`.\"; if (!txt(st, \".recap\")) return \"La réservation n’a pas abouti : regarde l’objectif précédent.\"; return txt(st, \".erreur\") === \"\" || \"L’ancienne erreur est restée affichée : vide `.erreur` quand tout est bon.\"; }",
    "c => { const r = freshRun(c); const st = r.stage; st.querySelector('#accueil [data-cible]').click(); st.querySelector(\"#nom\").value = \"Axel\"; st.querySelector(\"#couverts\").value = \"4\"; submitForm(st, \"#form-resa\"); return txt(st, \".recap\") === \"Merci Axel, table pour 4 personnes réservée !\"; }",
    "c => { if (!/\\.dataset\\.cible/.test(c.code)) return \"Lis l’écran à ouvrir avec `bouton.dataset.cible`.\"; const r = freshRun(c); return submitForm(r.stage, \"#form-resa\").defaultPrevented || \"Ajoute `event.preventDefault()` au début du submit.\"; }"
   ]
  }
 }
]);

// v2-final
{ const toD = n => [n[0], { ...n[1], ...('hidden' in n[1] ? { hidden: 'hidden' } : {}) }, n[2].filter(x => typeof x === 'string').join(' '), n[2].filter(x => typeof x !== 'string').map(toD)];
  EXTRA_MANUEL.forEach(l => { if (l.bip && l.bip.stage) l.d = l.bip.stage.filter(x => typeof x !== 'string').map(toD); }); }
