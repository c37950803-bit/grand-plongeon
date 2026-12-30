const EXTRA_BIP = [
 {
  "id": "bip-pain-observer",
  "t": "La fiche produit",
  "l": "<p>Bienvenue à l’agence ! Notre premier client est une boulangerie. Avant d’écrire du code, on va regarder du code s’exécuter, ligne par ligne.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "let produit = \"Croissant\";\nlet prix = 1.2;\nlet enStock = true;\nconsole.log(produit);\nconsole.log(prix);\nprix = 1.3;\nconsole.log(produit + \" : \" + prix + \" €\");",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Juste après la ligne 6, que contient <code>prix</code> ?",
    "opts": [
     "<code>1.2</code>",
     "<code>1.3</code>",
     "<code>\"1.3\"</code> (du texte)"
    ],
    "a": 1,
    "why": "La ligne 6 remplace l’ancienne valeur. Pas de guillemets : c’est toujours un nombre."
   },
   {
    "q": "Pourquoi <code>enStock</code> est un booléen et pas un texte comme \"oui\" ?",
    "opts": [
     "C’est plus court à écrire",
     "Il n’y a que deux réponses possibles : vrai ou faux",
     "Un texte ne peut pas aller dans une variable"
    ],
    "a": 1,
    "why": "Un booléen répond à une question oui/non. Le site pourra ensuite dire : si <code>enStock</code> est vrai, j’affiche « En stock »."
   },
   {
    "q": "Combien de lignes s’affichent dans la console ?",
    "opts": [
     "2",
     "3",
     "7"
    ],
    "a": 1,
    "why": "Seules les lignes avec <code>console.log</code> affichent quelque chose : 4, 5 et 7. Les autres travaillent en silence, dans la mémoire."
   }
  ]
 },
 {
  "id": "bip-pain-predire",
  "t": "Devine la console",
  "l": "<p>Un bon développeur sait ce que son code va faire <b>avant</b> de le lancer. Lis ce code et devine ce qui va s’afficher.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "let pain = \"Baguette\";\nlet quantite = 3;\nconsole.log(pain);\nconsole.log(\"pain\");\nconsole.log(quantite + 2);\nconsole.log(\"3\" + 2);",
  "h": "",
  "c": [],
  "predict": [
   "Baguette",
   "pain",
   "5",
   "32"
  ],
  "why": [
   "<code>pain</code> sans guillemets : JavaScript ouvre la boîte, qui contient Baguette.",
   "Avec des guillemets, c’est juste le mot « pain » : JavaScript ne regarde pas la boîte.",
   "<code>quantite</code> vaut 3, et 3 + 2 = 5 : deux nombres, donc une addition.",
   "<code>\"3\"</code> est du texte : le <code>+</code> colle au lieu d’additionner. Résultat : 32."
  ]
 },
 {
  "id": "bip-bobine-observer",
  "t": "Le calcul du panier",
  "l": "<p>Client suivant : une boutique de vêtements. Regarde comment le panier calcule le total, étape par étape.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const prixTshirt = 25;\nconst prixCasquette = 15;\nlet total = 0;\ntotal = total + prixTshirt;\ntotal = total + prixCasquette * 2;\nconst livraisonGratuite = total >= 50;\nconsole.log(\"Total : \" + total + \" €\");\nconsole.log(livraisonGratuite);",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Après la ligne 4, que vaut <code>total</code> ?",
    "opts": [
     "0",
     "25",
     "40"
    ],
    "a": 1,
    "why": "0 + 25 = 25."
   },
   {
    "q": "Après la ligne 5, que vaut <code>total</code> ?",
    "opts": [
     "80",
     "55",
     "65"
    ],
    "a": 1,
    "why": "La multiplication passe avant : 15 × 2 = 30, puis 25 + 30 = 55."
   },
   {
    "q": "Pourquoi <code>prixTshirt</code> est en <code>const</code> et <code>total</code> en <code>let</code> ?",
    "opts": [
     "<code>const</code> est pour les nombres, <code>let</code> pour le texte",
     "Le prix ne change pas, le total grandit à chaque article",
     "C’est au hasard"
    ],
    "a": 1,
    "why": "<code>const</code> protège une valeur fixe ; <code>let</code> autorise les changements."
   },
   {
    "q": "Que contient <code>livraisonGratuite</code> ?",
    "opts": [
     "<code>true</code>",
     "<code>\"oui\"</code>",
     "<code>55</code>"
    ],
    "a": 0,
    "why": "Une comparaison donne toujours un booléen. 55 &gt;= 50 est vrai."
   }
  ]
 },
 {
  "id": "bip-bobine-predire",
  "t": "Le stock qui bouge",
  "l": "<p>La boutique gère son stock. Devine ce que la console va afficher : attention, chaque ligne part de la valeur <b>actuelle</b>.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "let stock = 10;\nstock = stock - 3;\nconsole.log(stock);\nstock = stock * 2;\nconsole.log(stock);\nconsole.log(stock > 10);\nconsole.log(stock === \"14\");\nconsole.log(10 % 3);",
  "h": "",
  "c": [],
  "predict": [
   "7",
   "14",
   "true",
   "false",
   "1"
  ],
  "why": [
   "10 - 3 = 7 : la boîte <code>stock</code> contient maintenant 7.",
   "On repart de 7, pas de 10 : 7 × 2 = 14.",
   "14 &gt; 10 est vrai : une comparaison affiche true ou false.",
   "<code>===</code> vérifie aussi le type : 14 est un nombre, \"14\" un texte. Donc false.",
   "<code>%</code> donne le reste de la division : 10 = 3 × 3 + 1. Il reste 1."
  ]
 },
 {
  "id": "bip-ciel-observer",
  "t": "Le conseil du jour",
  "l": "<p>Nouveau client : une appli météo. Elle donne un conseil différent selon le temps. Regarde le code <b>choisir son chemin</b>.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const temperature = 8;\nconst pluie = true;\nlet conseil = \"\";\n\nif (temperature < 10) {\n  conseil = \"Prends un manteau\";\n} else {\n  conseil = \"Un pull suffit\";\n}\n\nif (pluie && temperature > 0) {\n  conseil = conseil + \" et un parapluie\";\n}\n\nconsole.log(conseil);",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Quelle ligne n’est jamais exécutée ?",
    "opts": [
     "Ligne 6",
     "Ligne 8",
     "Ligne 12"
    ],
    "a": 1,
    "why": "8 &lt; 10 est vrai : JavaScript entre dans le if et saute le else. Le pas à pas ne passe jamais par la ligne 8."
   },
   {
    "q": "Que veut dire <code>&amp;&amp;</code> à la ligne 11 ?",
    "opts": [
     "ET : les deux conditions doivent être vraies",
     "OU : une seule suffit",
     "NON"
    ],
    "a": 0,
    "why": "<code>pluie &amp;&amp; temperature &gt; 0</code> : il faut qu’il pleuve ET qu’il fasse plus de 0°."
   },
   {
    "q": "Qu’affiche la console ?",
    "opts": [
     "Prends un manteau",
     "Prends un manteau et un parapluie",
     "Un pull suffit et un parapluie"
    ],
    "a": 1,
    "why": "Le premier if choisit « Prends un manteau », le second ajoute « et un parapluie »."
   }
  ]
 },
 {
  "id": "bip-ciel-predire",
  "t": "Alerte vent",
  "l": "<p>L’appli affiche un niveau de vent. Devine ce qui s’affiche : attention, plusieurs conditions sont vraies…</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const vent = 45;\nif (vent > 80) {\n  console.log(\"Alerte tempête\");\n} else if (vent > 40) {\n  console.log(\"Vent fort\");\n} else if (vent > 20) {\n  console.log(\"Venteux\");\n} else {\n  console.log(\"Calme\");\n}\nconsole.log(\"Fin\");",
  "h": "",
  "c": [],
  "predict": [
   "Vent fort",
   "Fin"
  ],
  "why": [
   "45 &gt; 80 ? Non. 45 &gt; 40 ? Oui : JavaScript exécute ce bloc… puis ignore tous les suivants, même si 45 &gt; 20 est vrai aussi.",
   "Cette ligne est en dehors du if : elle s’exécute dans tous les cas."
  ]
 },
 {
  "id": "bip-onde-observer",
  "t": "La playlist",
  "l": "<p>Client suivant : une appli de musique. Une playlist, c’est une <b>liste</b> de titres. En JavaScript, on dit un tableau.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const playlist = [\"Intro\", \"Soleil\", \"Nuit\"];\nconsole.log(playlist[0]);\nconsole.log(playlist.length);\nplaylist.push(\"Bonus\");\nconsole.log(playlist.length);\nconst derniere = playlist[playlist.length - 1];\nconsole.log(derniere);\nconsole.log(playlist.includes(\"Nuit\"));",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "À quel index se trouve \"Soleil\" ?",
    "opts": [
     "0",
     "1",
     "2"
    ],
    "a": 1,
    "why": "Intro est en 0, Soleil en 1, Nuit en 2."
   },
   {
    "q": "Après la ligne 4, combien de titres contient la playlist ?",
    "opts": [
     "3",
     "4",
     "5"
    ],
    "a": 1,
    "why": "<code>push</code> a ajouté un titre : 3 + 1 = 4."
   },
   {
    "q": "Pourquoi <code>playlist.length - 1</code> pour le dernier titre ?",
    "opts": [
     "Parce que les index commencent à 0 : avec 4 titres, le dernier est en case 3",
     "Parce que le dernier titre ne compte pas",
     "Pour l’enlever"
    ],
    "a": 0,
    "why": "4 titres, cases 0, 1, 2, 3. La case 4 n’existe pas."
   }
  ]
 },
 {
  "id": "bip-onde-predire",
  "t": "Les cases du tableau",
  "l": "<p>Devine ce que la console affiche. Une des lignes cherche une case qui n’existe pas : que fait JavaScript dans ce cas ?</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const notes = [12, 8, 15];\nconsole.log(notes[1]);\nconsole.log(notes[3]);\nnotes.push(10);\nconsole.log(notes.length);\nconsole.log(notes.includes(8));\nconsole.log(notes[notes.length - 1]);",
  "h": "",
  "c": [],
  "predict": [
   "8",
   "",
   "4",
   "true",
   "10"
  ],
  "why": [
   "Index 1 = la deuxième case : 8.",
   "Il n’y a que les cases 0, 1 et 2. La case 3 n’existe pas : JavaScript renvoie <code>undefined</code> (pas d’erreur !).",
   "<code>push</code> a ajouté 10 : il y a maintenant 4 notes.",
   "8 est bien dans le tableau : true.",
   "La dernière case (4 - 1 = 3) contient le 10 qu’on vient d’ajouter."
  ]
 },
 {
  "id": "bip-onde-dernier",
  "t": "Pourquoi length - 1 ?",
  "l": "<p><code>length - 1</code>, tout le monde l’écrit, peu de gens savent pourquoi. Avec ce code, tu vas le comprendre une bonne fois pour toutes. Regarde d’abord le schéma.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const file = [\"Léa\", \"Tom\", \"Inès\", \"Axel\"];\nconsole.log(file.length);\nconsole.log(file[file.length]);\nconsole.log(file[file.length - 1]);\nfile.push(\"Zoé\");\nconsole.log(file[file.length - 1]);\nconsole.log(file[3]);",
  "h": "",
  "c": [],
  "predict": [
   "4",
   "",
   "Axel",
   "Zoé",
   "Axel"
  ],
  "why": [
   "On compte : Léa, Tom, Inès, Axel. Il y en a 4.",
   "<code>file.length</code> vaut 4, donc on demande la case <code>[4]</code>. Les cases vont de 0 à 3 : la case 4 n’existe pas → <code>undefined</code>.",
   "4 - 1 = 3 : la case 3 est la dernière. C’est Axel.",
   "Après <code>push</code>, il y a 5 éléments : <code>length - 1</code> vaut maintenant 4, la case de Zoé. Le même code vise toujours le dernier.",
   "<code>[3]</code> écrit à la main vise toujours la case 3, même quand la liste grandit : Axel n’est plus le dernier."
  ]
 },
 {
  "id": "bip-onde-boucle",
  "t": "La lecture en boucle",
  "l": "<p>Pour lire tous les titres, on ne va pas écrire une ligne par titre. Regarde la boucle <code>forEach</code> tourner, tour après tour.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const titres = [\"Intro\", \"Soleil\", \"Nuit\"];\nlet duree = 0;\n\ntitres.forEach((titre) => {\n  console.log(\"Lecture : \" + titre);\n  duree = duree + 3;\n});\n\nconsole.log(\"Durée totale : \" + duree + \" min\");",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Combien de fois la ligne 5 est-elle exécutée ?",
    "opts": [
     "1",
     "3",
     "4"
    ],
    "a": 1,
    "why": "Une fois par élément du tableau : 3 titres, 3 tours."
   },
   {
    "q": "Pendant le 2e tour, que vaut <code>titre</code> ?",
    "opts": [
     "Intro",
     "Soleil",
     "titres"
    ],
    "a": 1,
    "why": "Tour 1 : Intro, tour 2 : Soleil, tour 3 : Nuit."
   },
   {
    "q": "Pourquoi <code>let duree</code> est créé avant la boucle ?",
    "opts": [
     "Pour qu’il garde sa valeur entre les tours ; dedans, il repartirait de 0 à chaque tour",
     "Parce que forEach interdit let",
     "Pour aller plus vite"
    ],
    "a": 0,
    "why": "Une variable créée dans la boucle est recréée à chaque tour."
   }
  ]
 },
 {
  "id": "bip-lumen-observer",
  "t": "La fiche d’une photo",
  "l": "<p>Notre cliente est photographe. Une photo a plusieurs infos : titre, année, catégorie, likes. Pour les ranger ensemble, on utilise un <b>objet</b>.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const photo = {\n  titre: \"Port de Nice\",\n  annee: 2024,\n  categorie: \"ville\",\n  likes: 120\n};\n\nconsole.log(photo.titre);\nphoto.likes = photo.likes + 1;\nconsole.log(photo.likes);\nphoto.lieu = \"Nice\";\nconsole.log(photo);",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Après la ligne 9, que vaut <code>photo.likes</code> ?",
    "opts": [
     "120",
     "121",
     "\"1201\""
    ],
    "a": 1,
    "why": "120 + 1 = 121 : likes est un nombre."
   },
   {
    "q": "Que fait la ligne 11 ?",
    "opts": [
     "Elle ajoute une nouvelle propriété <code>lieu</code> à l’objet",
     "Elle provoque une erreur car lieu n’existe pas",
     "Elle remplace le titre"
    ],
    "a": 0,
    "why": "Écrire dans une propriété qui n’existe pas la crée."
   },
   {
    "q": "Pourquoi un objet plutôt que 4 variables séparées ?",
    "opts": [
     "Toutes les infos d’une même photo restent ensemble, sous un seul nom",
     "C’est plus rapide pour l’ordinateur",
     "Les variables sont limitées à 3"
    ],
    "a": 0,
    "why": "Un objet = une fiche. Et une liste de fiches, c’est la mission suivante."
   }
  ]
 },
 {
  "id": "bip-lumen-predire",
  "t": "Le tri des photos populaires",
  "l": "<p>La photographe veut afficher ses photos populaires. Devine ce que va afficher ce code avec <code>filter</code>.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const photos = [\n  { titre: \"Port\", likes: 120 },\n  { titre: \"Mont\", likes: 40 },\n  { titre: \"Plage\", likes: 300 }\n];\nconst populaires = photos.filter((photo) => photo.likes > 100);\nconsole.log(populaires.length);\nconsole.log(populaires[0].titre);\nconsole.log(populaires[1].titre);\nconsole.log(photos.length);",
  "h": "",
  "c": [],
  "predict": [
   "2",
   "Port",
   "Plage",
   "3"
  ],
  "why": [
   "<code>filter</code> garde seulement les photos où <code>photo.likes &gt; 100</code> est vrai : Port (120) et Plage (300). Donc 2.",
   "Le nouveau tableau commence par Port.",
   "La 2e photo gardée est Plage : Mont a été écartée, donc Plage remonte en case 1.",
   "<code>filter</code> crée un <b>nouveau</b> tableau : <code>photos</code> n’a pas changé, il contient toujours 3 photos."
  ]
 },
 {
  "id": "bip-chemin-observer",
  "t": "Le chemin décomposé",
  "l": "<p>Tu mets des points et des crochets un peu au hasard ? Normal, personne ne t’a montré le chemin. Ici, on le découpe en 4 étapes, une variable par étape. Regarde la Mémoire.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const boutique = {\n  nom: \"Pain d'Or\",\n  rayons: [\n    { nom: \"Pains\", produits: [\"Baguette\", \"Campagne\"] },\n    { nom: \"Viennoiseries\", produits: [\"Croissant\", \"Chausson\"] }\n  ]\n};\n\nconst lesRayons = boutique.rayons;\nconst viennoiseries = lesRayons[1];\nconst produits = viennoiseries.produits;\nconst premier = produits[0];\nconsole.log(premier);\n\nconsole.log(boutique.rayons[1].produits[0]);",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Que contient <code>lesRayons</code> après la ligne 9 ?",
    "opts": [
     "Le texte \"Pains\"",
     "Un tableau de 2 rayons (2 objets)",
     "La boutique entière"
    ],
    "a": 1,
    "why": "<code>.rayons</code> ouvre l’étiquette rayons, qui contient un tableau."
   },
   {
    "q": "Pourquoi <code>[1]</code> pour les Viennoiseries ?",
    "opts": [
     "C’est le 2e rayon, et les numéros commencent à 0",
     "C’est le 1er rayon",
     "Parce qu’il y a 1 produit"
    ],
    "a": 0,
    "why": "Pains est en [0], Viennoiseries en [1]."
   },
   {
    "q": "Dans <code>boutique.rayons[1].produits[0]</code>, pourquoi des points ET des crochets ?",
    "opts": [
     "C’est au choix, les deux marchent pareil",
     "Le point ouvre un objet par son étiquette, le crochet choisit une case d’un tableau par son numéro",
     "Les crochets sont pour les nombres décimaux"
    ],
    "a": 1,
    "why": "On regarde ce qu’on a obtenu juste avant : objet → point, tableau → crochet."
   },
   {
    "q": "Les lignes 13 et 15 affichent-elles la même chose ?",
    "opts": [
     "Oui : la ligne 15 fait les 4 étapes d’un coup",
     "Non, la ligne 15 affiche undefined",
     "Non, la ligne 15 affiche tout le tableau"
    ],
    "a": 0,
    "why": "Un long chemin, c’est juste plusieurs petites étapes collées."
   }
  ]
 },
 {
  "id": "bip-lou-observer",
  "t": "La machine à TTC",
  "l": "<p>Le restaurant Chez Lou calcule des prix TTC partout. Plutôt que d’écrire le calcul 50 fois, on fabrique une <b>fonction</b>. Regarde JavaScript <b>sauter</b> dedans.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "function calculerTTC(prixHT) {\n  const taxe = prixHT / 10;\n  return prixHT + taxe;\n}\n\nconst plat = calculerTTC(20);\nconst dessert = calculerTTC(8);\nconsole.log(plat);\nconsole.log(dessert);",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Combien de fois la ligne 2 est-elle exécutée ?",
    "opts": [
     "0",
     "1",
     "2"
    ],
    "a": 2,
    "why": "Une fois par appel : lignes 6 et 7."
   },
   {
    "q": "Pendant l’appel de la ligne 7, que vaut <code>prixHT</code> ?",
    "opts": [
     "20",
     "8",
     "undefined"
    ],
    "a": 1,
    "why": "Le paramètre reçoit la valeur donnée entre parenthèses : <code>calculerTTC(8)</code>."
   },
   {
    "q": "Que fait <code>return</code> ?",
    "opts": [
     "Il affiche la valeur dans la console",
     "Il renvoie la valeur à l’endroit de l’appel, qui la range dans plat ou dessert",
     "Il recommence la fonction"
    ],
    "a": 1,
    "why": "<code>return</code> donne le résultat ; c’est la ligne de l’appel qui décide quoi en faire."
   }
  ]
 },
 {
  "id": "bip-lou-predire",
  "t": "Afficher ou renvoyer ?",
  "l": "<p>Piège classique : deux fonctions qui ont l’air de faire la même chose. Devine ce qui s’affiche.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "function double(n) {\n  return n * 2;\n}\nfunction afficherDouble(n) {\n  console.log(n * 2);\n}\n\nconst a = double(5);\nconst b = afficherDouble(5);\nconsole.log(a);\nconsole.log(b);",
  "h": "",
  "c": [],
  "predict": [
   "10",
   "10",
   ""
  ],
  "why": [
   "La ligne 9 appelle <code>afficherDouble(5)</code> : la fonction <b>affiche</b> 10… mais ne renvoie rien. (La ligne 8 n’affiche rien : <code>double</code> renvoie sans afficher.)",
   "<code>a</code> contient ce que <code>double(5)</code> a <b>renvoyé</b> : 10.",
   "<code>afficherDouble</code> n’a pas de <code>return</code> : elle renvoie <code>undefined</code>. C’est ce qui a été rangé dans <code>b</code>."
  ]
 },
 {
  "id": "bip-accolades-observer",
  "t": "Les boîtes dans les boîtes",
  "l": "<p>Tu mets des accolades un peu partout pour que l’erreur disparaisse ? On va apprendre à les <b>lire</b>. Chaque <code>{</code> ouvre une boîte, sa <code>}</code> la ferme. Suis le pas à pas : regarde dans quelle boîte on se trouve.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const notes = [14, 8, 17];\nlet reussies = 0;\n\nfunction compter(liste) {\n  liste.forEach((note) => {\n    if (note >= 10) {\n      reussies = reussies + 1;\n    }\n  });\n  console.log(reussies + \" notes réussies\");\n}\n\ncompter(notes);",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "La <code>}</code> de la ligne 8 ferme quelle boîte ?",
    "opts": [
     "La boîte du if (ligne 6)",
     "La boîte du forEach (ligne 5)",
     "La boîte de la fonction (ligne 4)"
    ],
    "a": 0,
    "why": "La dernière boîte encore ouverte avant la ligne 8, c’est celle du if."
   },
   {
    "q": "Combien de fois la ligne 7 est-elle exécutée ?",
    "opts": [
     "3 fois",
     "2 fois",
     "1 fois"
    ],
    "a": 1,
    "why": "Elle est dans la boucle (3 tours) ET dans le if (seulement 14 et 17 passent) : 2 fois."
   },
   {
    "q": "Si on déplaçait la ligne 10 juste avant la ligne 8, que se passerait-il ?",
    "opts": [
     "Rien ne changerait",
     "Le message s’afficherait à chaque note réussie (2 fois), car il serait dans le if et dans la boucle",
     "Le code planterait"
    ],
    "a": 1,
    "why": "Même ligne, autre boîte : elle s’exécuterait autant de fois que la boîte s’ouvre."
   },
   {
    "q": "Pourquoi la ligne 9 s’écrit <code>});</code> et pas juste <code>}</code> ?",
    "opts": [
     "Par habitude",
     "<code>}</code> ferme la fonction fléchée, <code>)</code> ferme la parenthèse ouverte par <code>forEach(</code>",
     "C’est une erreur"
    ],
    "a": 1,
    "why": "Ligne 5, on a ouvert une parenthèse <code>forEach(</code> puis une accolade <code>{</code>. On les ferme dans l’ordre inverse : <code>}</code> puis <code>)</code>."
   }
  ]
 },
 {
  "id": "bip-accolades-objet",
  "t": "Objet ou bloc ?",
  "l": "<p>Piège : les accolades servent à <b>deux</b> choses différentes. Parfois elles ouvrent une boîte de code, parfois elles créent un objet. Apprends à les distinguer.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const meteo = { ville: \"Nice\", temperature: 8 };\n\nfunction conseil(m) {\n  if (m.temperature < 10) {\n    return \"Manteau\";\n  }\n  return \"Pull\";\n}\n\nconst villes = [{ nom: \"Nice\" }, { nom: \"Gap\" }];\nvilles.forEach((v) => {\n  console.log(v.nom + \" : \" + conseil(meteo));\n});",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "L’accolade de la ligne 1 crée…",
    "opts": [
     "un bloc de code",
     "un objet (une fiche avec des étiquettes)",
     "une fonction"
    ],
    "a": 1,
    "why": "Après <code>=</code>, avec des <code>nom: valeur</code> séparés par des virgules : un objet."
   },
   {
    "q": "L’accolade de la ligne 3 ouvre…",
    "opts": [
     "le corps de la fonction (un bloc)",
     "un objet",
     "un tableau"
    ],
    "a": 0,
    "why": "Après <code>function conseil(m)</code> : un bloc d’instructions."
   },
   {
    "q": "À la ligne 10, que sont les <code>{ }</code> dans les <code>[ ]</code> ?",
    "opts": [
     "Des blocs if",
     "Des objets, rangés dans un tableau",
     "Des erreurs"
    ],
    "a": 1,
    "why": "Un tableau d’objets, comme les produits d’une boutique ou les projets d’un portfolio."
   },
   {
    "q": "Comment reconnaître une accolade d’objet ?",
    "opts": [
     "Elle est toujours au début d’une ligne",
     "Elle contient des étiquettes <code>nom: valeur</code> séparées par des virgules",
     "Elle est suivie de return"
    ],
    "a": 1,
    "why": "Objet = données (étiquettes et virgules). Bloc = instructions (points-virgules)."
   }
  ]
 },
 {
  "id": "bip-pixa-observer",
  "t": "Le profil qui change",
  "l": "<p>Jusqu’ici, notre code parlait dans la console. Le réseau social Pixa veut que JavaScript change <b>la page elle-même</b>. Regarde la page à chaque étape.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const titre = document.querySelector(\".pseudo\");\nconst bio = document.querySelector(\".bio\");\nconst carte = document.querySelector(\".profil\");\nconsole.log(titre.textContent);\ntitre.textContent = \"@lea.photo\";\nbio.textContent = \"Photographe à Nice\";\ncarte.classList.add(\"verifie\");",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Que contient <code>titre</code> après la ligne 1 ?",
    "opts": [
     "Le texte @utilisateur",
     "L’élément HTML <code>&lt;h2 class=\"pseudo\"&gt;</code> de la page",
     "Le mot \".pseudo\""
    ],
    "a": 1,
    "why": "<code>querySelector</code> renvoie l’élément lui-même. Son texte, on le lit avec <code>.textContent</code>."
   },
   {
    "q": "À quelle ligne le badge « Compte vérifié » apparaît-il ?",
    "opts": [
     "Ligne 5",
     "Ligne 7",
     "Il était déjà là"
    ],
    "a": 1,
    "why": "La ligne 7 ajoute la classe ; le CSS affiche alors le badge."
   },
   {
    "q": "Pourquoi ajouter une classe plutôt que d’écrire le style en JavaScript ?",
    "opts": [
     "JavaScript ne peut pas changer les couleurs",
     "Le CSS garde le design, le JS dit seulement « ce compte est vérifié » : chacun son rôle",
     "C’est obligatoire"
    ],
    "a": 1,
    "why": "Le designer peut changer le badge dans le CSS sans toucher au JavaScript."
   }
  ]
 },
 {
  "id": "bip-gazette-observer",
  "t": "L’envoi du formulaire",
  "l": "<p>La Gazette veut un formulaire d’inscription. Regarde ce qui se passe quand un visiteur tape son e-mail et clique sur S’inscrire. Le jeu simule le clic pour toi.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const formulaire = document.querySelector(\".newsletter\");\nconst champ = document.querySelector(\"#email\");\nconst message = document.querySelector(\".message\");\n\nformulaire.addEventListener(\"submit\", (event) => {\n  event.preventDefault();\n  const email = champ.value;\n  if (email.includes(\"@\")) {\n    message.textContent = \"Merci, \" + email + \" est inscrit !\";\n  } else {\n    message.textContent = \"Adresse invalide\";\n  }\n});",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Quand la ligne 6 (<code>event.preventDefault()</code>) s’exécute-t-elle ?",
    "opts": [
     "Au chargement de la page",
     "Seulement quand le formulaire est envoyé",
     "Jamais"
    ],
    "a": 1,
    "why": "Elle est dans la fonction de l’écouteur : elle attend l’événement submit."
   },
   {
    "q": "À quoi sert <code>event.preventDefault()</code> ?",
    "opts": [
     "À vérifier l’adresse",
     "À empêcher le navigateur de recharger la page à l’envoi",
     "À effacer le champ"
    ],
    "a": 1,
    "why": "Sans ça, la page se recharge et notre message disparaît aussitôt."
   },
   {
    "q": "Que contient <code>email</code> à la ligne 8 ?",
    "opts": [
     "L’élément input",
     "Le texte tapé par le visiteur : lea@mail.fr",
     "Toujours une chaîne vide"
    ],
    "a": 1,
    "why": "<code>champ.value</code> donne le contenu du champ au moment où on le lit."
   }
  ]
 },
 {
  "id": "bip-escale-observer",
  "t": "Changer d’écran",
  "l": "<p>Escale veut une appli de réservation avec plusieurs écrans. Pas besoin de plusieurs pages HTML : tous les écrans sont dans la même page, et JavaScript n’en montre qu’un. Le jeu va cliquer sur « Réserver » pour toi.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const boutons = document.querySelectorAll(\"[data-cible]\");\nconst ecrans = document.querySelectorAll(\".ecran\");\n\nboutons.forEach((bouton) => {\n  bouton.addEventListener(\"click\", () => {\n    const cible = bouton.dataset.cible;\n    ecrans.forEach((ecran) => {\n      ecran.hidden = true;\n    });\n    document.getElementById(cible).hidden = false;\n  });\n});",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Que contient <code>cible</code> à la ligne 6, quand on clique sur « Réserver » ?",
    "opts": [
     "Le bouton",
     "Le texte \"reservation\", lu dans data-cible",
     "Le texte \"Réserver\""
    ],
    "a": 1,
    "why": "<code>dataset.cible</code> lit la valeur de l’attribut <code>data-cible</code>, pas le texte du bouton."
   },
   {
    "q": "Pourquoi cacher <b>tous</b> les écrans avant d’en montrer un ?",
    "opts": [
     "Pour être sûr qu’un seul écran reste visible, quel que soit celui affiché avant",
     "Parce que hidden ne marche qu’une fois",
     "Ce n’est pas utile"
    ],
    "a": 0,
    "why": "On ne sait pas quel écran était ouvert : on remet tout à zéro, puis on montre le bon."
   },
   {
    "q": "Pour ajouter un 3e écran « profil », que faut-il changer dans le JavaScript ?",
    "opts": [
     "Rien : une section .ecran avec id=\"profil\" et un bouton data-cible=\"profil\" suffisent",
     "Ajouter un nouvel addEventListener",
     "Réécrire la boucle"
    ],
    "a": 0,
    "why": "Le code est générique : c’est le HTML qui dit quel bouton ouvre quel écran."
   }
  ]
 },
 {
  "id": "bip-malin-observer",
  "t": "Fabriquer la liste",
  "l": "<p>Dernier client : une appli de liste de courses. Ici, le HTML est presque vide : c’est JavaScript qui <b>fabrique</b> les éléments. Regarde-les apparaître.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const liste = document.querySelector(\".liste\");\nconst articles = [\"Pain\", \"Lait\", \"Pommes\"];\n\narticles.forEach((article) => {\n  const li = document.createElement(\"li\");\n  li.textContent = article;\n  liste.appendChild(li);\n});",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "À quelle ligne le premier article apparaît-il sur la page ?",
    "opts": [
     "Ligne 5 (createElement)",
     "Ligne 6 (textContent)",
     "Ligne 7 (appendChild)"
    ],
    "a": 2,
    "why": "Avant <code>appendChild</code>, l’élément n’existe qu’en mémoire."
   },
   {
    "q": "Combien d’éléments <code>li</code> sont fabriqués en tout ?",
    "opts": [
     "1",
     "3",
     "4"
    ],
    "a": 1,
    "why": "Un par tour de boucle, donc un par article."
   },
   {
    "q": "Pourquoi <code>createElement</code> est-il dans le forEach ?",
    "opts": [
     "Pour fabriquer un nouveau li à chaque article ; sinon on réutiliserait toujours le même",
     "createElement ne marche que dans une boucle",
     "Pour aller plus vite"
    ],
    "a": 0,
    "why": "Un élément ne peut être qu’à un seul endroit de la page : il en faut un par article."
   }
  ]
 },
 {
  "id": "bip-malin-supprimer",
  "t": "Supprimer un élément",
  "l": "<p>Une appli de courses doit pouvoir <b>retirer</b> un article. Il y a trois façons de supprimer selon ce qu’on vise : une case de tableau, plusieurs éléments par condition, ou un élément de la page.</p>",
  "q": "Lisez le code, puis répondez.",
  "x": "const courses = [\"Pain\", \"Lait\", \"Pommes\", \"Riz\"];\n\nconst i = courses.indexOf(\"Lait\");\ncourses.splice(i, 1);\nconsole.log(courses);\n\nconst sansRiz = courses.filter((article) => article !== \"Riz\");\nconsole.log(sansRiz);\nconsole.log(courses);\n\nconst premier = document.querySelector(\".liste li\");\npremier.remove();",
  "h": "",
  "c": [],
  "quiz": [
   {
    "q": "Que fait <code>courses.splice(i, 1)</code> ?",
    "opts": [
     "Il enlève 1 élément à la position i, dans le tableau lui-même",
     "Il crée un nouveau tableau sans Lait",
     "Il vide le tableau"
    ],
    "a": 0,
    "why": "splice modifie directement <code>courses</code>."
   },
   {
    "q": "Après la ligne 7, <code>courses</code> contient-il encore Riz ?",
    "opts": [
     "Non, filter l’a supprimé",
     "Oui : filter crée un nouveau tableau, l’original ne change pas",
     "Il contient seulement Riz"
    ],
    "a": 1,
    "why": "C’est pour ça qu’on range le résultat : <code>const sansRiz = …</code> (ou <code>courses = courses.filter(…)</code> avec un <code>let</code>)."
   },
   {
    "q": "Après <code>premier.remove()</code>, le tableau <code>courses</code> a-t-il changé ?",
    "opts": [
     "Oui, Pain est supprimé du tableau",
     "Non : remove() agit sur la page, pas sur le tableau",
     "Le tableau est vidé"
    ],
    "a": 1,
    "why": "Page et données sont deux choses séparées. Une appli doit garder les deux synchronisées."
   }
  ]
 }
];

{ const l = EXTRA_BIP.find(x => x.id === 'bip-lou-predire'); if (l) l.predict = ['10', '10', 'undefined']; }
