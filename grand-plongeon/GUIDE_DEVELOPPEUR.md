# Grand Plongeon : guide du développeur

Titre provisoire. Un seul jeu pour apprendre JavaScript, en français, sans aucun audio.

- **Base** : deep-js (moteur, sous-marin, 114 niveaux, 17 zones). Il ne contient pas d’audio.
- **Ajouts** : 52 activités de javascript_avance (Bip), 20 enquêtes de codedetective, 12 missions de robiko. **Total : 198.**
- **Écartés** : le projet Python, tous les fichiers audio, la synthèse vocale, et 17 missions de robiko qui répètent des notions de deep-js (ou, pour P6.1, sans écoutille à atteindre).

## 1. Règles pédagogiques

1. Chaque notion est apprise (leçon deep-js), puis lue (Observer), devinée (Prédire), complétée, réparée et enfin utilisée pour un client.
2. L’ordre interne de deep-js ne change jamais. On insère seulement entre ses niveaux.
3. L’ordre interne de chaque client Bip est conservé.
4. Une enquête n’arrive qu’après la notion nécessaire à sa réparation.
5. Écarts assumés avec l’ordre de Bip : les fonctions viennent avant les conditions (comme dans deep-js) ; Lumen vient après `filter` ; Panier Malin vient avant La Gazette et Escale.
6. Quelques missions Bip présentent une notion avant deep-js (par exemple `>=` chez Bobine) : leur leçon d’origine doit rester affichée.

## 2. Installation et fichiers

Voir `DEMARRAGE_RAPIDE.md`. Les scripts complets sont dans `tools/` (`installer.js`, `convert.js`, `patch.js`, `order.js`).

## 4. L’ordre dans le code : `tools/order.js`

```js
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
const EXTRA = new Map([...EXTRA_RO, ...EXTRA_CD, ...EXTRA_BIP, ...EXTRA_MANUEL].map(l => [l.id, l]));
const extras = key => (ORDER[key] || []).map(id => EXTRA.get(id)).filter(Boolean);
ZONES.forEach((z, i) => {
  z.levels = [...z.levels.flatMap(l => [l, ...extras(l.id)])];
});
const LEVELS = ZONES.flatMap((z, zi) => z.levels.map((l, i) => Object.assign(l, { zone: z, zi, i })));
LEVELS.forEach((l, n) => { l.n = n; });
```

## 7. Porter les 17 missions restantes

Ajouter chaque mission dans `tools/stubs/extra-manuel.js` (avant installation) ou `js/extra-manuel.js` (après) avec l’id `bip-…`. `order.js` la place automatiquement.

| Champ | Rôle |
|---|---|
| `id`, `t` | identifiant et titre |
| `l`, `q`, `h` | leçon, consigne, indice |
| `s`, `a` | code de départ, solution |
| `c` | tests `[expression, attendu, libellé]` ou `{m: regex, t: libellé}` |
| `d` | page : `[balise, attributs, texte, enfants]` |

Missions avec une page (Pixa, Gazette, Escale, Panier Malin) :

```js
d: [['form', { id: 'inscription' }, '', [
      ['input', { id: 'email' }],
      ['p', { id: 'message', hidden: 'hidden' }, 'Merci !']]]],
// dans un test : envoyer le formulaire
c: [['(document.querySelector("#inscription").dispatchEvent({ type: "submit", preventDefault() {} }), document.querySelector("#message").textContent)', 'Merci !', 'Le message s’affiche']],
```

Le faux DOM de deep-js est limité : pas de `innerHTML` avec des balises, sélecteurs simples seulement. Ajuster la mission ou étendre `runner.js`.

- [ ] N° 92 `chemin-recuperer` : un `b: const boutique = …` avec `data`, puis une variable et un test `c` par étape de `tasks`.
- [ ] N° 93 `chemin-modifier` : un `b: const boutique = …` avec `data`, puis une variable et un test `c` par étape de `tasks`.
- [ ] N° 94 `chemin-supprimer` : un `b: const boutique = …` avec `data`, puis une variable et un test `c` par étape de `tasks`.
- [ ] N° 125 `pixa-predire` : page requise : `d` + `predict` avec les lignes attendues.
- [ ] N° 126 `pixa-completer` : `template` : remplacer chaque `{{…}}` par `___` pour `s`, garder le contenu pour `a` ; traduire chaque `goals` en `c`.
- [ ] N° 127 `pixa-mission` : `starter` → `s`, `solution` → `a`, `goals` → `c`, `hints[0]` → `h`.
- [ ] N° 129 `malin-predire` : page requise : `d` + `predict` avec les lignes attendues.
- [ ] N° 130 `malin-completer` : `template` : remplacer chaque `{{…}}` par `___` pour `s`, garder le contenu pour `a` ; traduire chaque `goals` en `c`.
- [ ] N° 132 `malin-bouton` : `template` : remplacer chaque `{{…}}` par `___` pour `s`, garder le contenu pour `a` ; traduire chaque `goals` en `c`.
- [ ] N° 133 `malin-mission` : `starter` → `s`, `solution` → `a`, `goals` → `c`, `hints[0]` → `h`.
- [ ] N° 141 `gazette-reparer` : `starter` → `s`, `solution` → `a`, `goals` → `c`.
- [ ] N° 142 `gazette-compteur` : `goals` → `c`.
- [ ] N° 143 `gazette-mission` : `starter` → `s`, `solution` → `a`, `goals` → `c`, `hints[0]` → `h`.
- [ ] N° 145 `escale-predire` : page requise : `d` + `predict` avec les lignes attendues.
- [ ] N° 146 `escale-burger` : `template` : remplacer chaque `{{…}}` par `___` pour `s`, garder le contenu pour `a` ; traduire chaque `goals` en `c`.
- [ ] N° 147 `escale-reparer` : `starter` → `s`, `solution` → `a`, `goals` → `c`.
- [ ] N° 148 `escale-mission` : `starter` → `s`, `solution` → `a`, `goals` → `c`, `hints[0]` → `h`.

## 8. L’ordre ultime, activité par activité

« Prêt » : déjà dans deep-js. « Auto » : produit par le convertisseur. « Manuel » : à porter.

### Zone 1 : Sunlit Shallows (Basics)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 1 | First commands | deep-js `commands` | Prêt |
| 2 | Premier ordre | robiko P1.1 | Auto |
| 3 | L’ordre des lignes | robiko P2.1 | Auto |
| 4 | Values in brackets | deep-js `arguments` | Prêt |
| 5 | Variables | deep-js `variables` | Prêt |
| 6 | Numbers | deep-js `numbers` | Prêt |
| 7 | Boss: build a message | deep-js `strings` | Prêt |
| 8 | Bug hunt: the broken sign | deep-js `bug-basics` | Prêt |
| 9 | Challenge: dive time | deep-js `try-basics` | Prêt |

### Zone 2 : Tide Pools (Values and text)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 10 | Kinds of values | deep-js `types` | Prêt |
| 11 | Text to number and back | deep-js `convert` | Prêt |
| 12 | Text tools | deep-js `text` | Prêt |
| 13 | Rounding and random | deep-js `round` | Prêt |
| 14 | Boss: read the error | deep-js `fixit` | Prêt |
| 15 | La fiche produit (Observer) | Bip C1 `pain-observer` | Auto |
| 16 | Devine la console (Prédire) | Bip C1 `pain-predire` | Auto |
| 17 | Le site affiche n’importe quoi (Réparer) | Bip C1 `pain-reparer` | Auto |
| 18 | La bannière du jour (Mission client) | Bip C1 `pain-mission` | Porté (modèle) |
| 19 | Le calcul du panier (Observer) | Bip C2 `bobine-observer` | Auto |
| 20 | Le stock qui bouge (Prédire) | Bip C2 `bobine-predire` | Auto |
| 21 | La livraison offerte (Compléter) | Bip C2 `bobine-completer` | Auto |
| 22 | Le récap du panier (Mission client) | Bip C2 `bobine-mission` | Auto |

### Zone 3 : Coral Arches (Functions)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 23 | Make a command | deep-js `functions` | Prêt |
| 24 | Give an answer back | deep-js `return` | Prêt |
| 25 | Default values | deep-js `defaults` | Prêt |
| 26 | Arrow functions | deep-js `arrows` | Prêt |
| 27 | Boss: air planner | deep-js `compose` | Prêt |
| 28 | Bug hunt: silent functions | deep-js `bug-functions` | Prêt |
| 29 | Challenge: ticket office | deep-js `try-functions` | Prêt |
| 30 | La fonction qui grimpe | robiko P7.2 | Auto |
| 31 | La machine à TTC (Observer) | Bip C6 `lou-observer` | Auto |
| 32 | Afficher ou renvoyer ? (Prédire) | Bip C6 `lou-predire` | Auto |
| 33 | L’addition à undefined (Réparer) | Bip C6 `lou-reparer` | Auto |
| 34 | Partager l’addition (Mission client) | Bip C6 `lou-mission` | Auto |
| 35 | Enquête : Le crime de syntaxe | codedetective #1 Syntax Crime | Auto |
| 36 | Enquête : La mauvaise variable | codedetective #3 Wrong Variable | Auto |

### Zone 4 : Kelp Maze (Choices and loops)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 37 | If and else | deep-js `if` | Prêt |
| 38 | And, or, not | deep-js `logic` | Prêt |
| 39 | For loops | deep-js `for` | Prêt |
| 40 | Pourquoi répéter ? | robiko P3.1 | Auto |
| 41 | Le compteur i | robiko P3.2 | Auto |
| 42 | Deux ordres par tour | robiko P3.3 | Auto |
| 43 | Deux boucles de suite | robiko P3.4 | Auto |
| 44 | While loops | deep-js `while` | Prêt |
| 45 | Tant que c’est libre | robiko P6.2 | Auto |
| 46 | Plusieurs directions | robiko P6.3 | Auto |
| 47 | Compter ses pas | robiko P6.4 | Auto |
| 48 | Boss: sonar | deep-js `sonar` | Prêt |
| 49 | Bug hunt: one too few | deep-js `bug-loops` | Prêt |
| 50 | Challenge: prime numbers | deep-js `try-loops` | Prêt |
| 51 | Toutes les perles | robiko P9.2 | Auto |
| 52 | La grande mission | robiko P9.3 | Auto |
| 53 | Le conseil du jour (Observer) | Bip C3 `ciel-observer` | Auto |
| 54 | Alerte vent (Prédire) | Bip C3 `ciel-predire` | Auto |
| 55 | La canicule invisible (Réparer) | Bip C3 `ciel-reparer` | Auto |
| 56 | Le prix du ciné (Réparer) | Bip C3 `ciel-accolades` | Auto |
| 57 | La carte météo (Mission client) | Bip C3 `ciel-mission` | Auto |
| 58 | Enquête : L’accolade disparue | codedetective #2 Missing Bracket | Auto |
| 59 | Enquête : La condition inversée | codedetective #4 Broken Condition | Auto |
| 60 | Enquête : La boucle trop courte | codedetective #5 Loop Mistake | Auto |

### Zone 5 : Current Crossing (Better choices and loops)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 61 | Equal, and almost true | deep-js `equality` | Prêt |
| 62 | Choose in one line | deep-js `ternary` | Prêt |
| 63 | Switch | deep-js `switch` | Prêt |
| 64 | Stop or skip | deep-js `breaks` | Prêt |
| 65 | Where a name lives | deep-js `scope` | Prêt |
| 66 | Boss: loops in loops | deep-js `nested` | Prêt |

### Zone 6 : Treasure Wreck (Arrays and objects)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 67 | Arrays | deep-js `arrays` | Prêt |
| 68 | Walk through a list | deep-js `forof` | Prêt |
| 69 | Objects | deep-js `objects` | Prêt |
| 70 | Lists of objects | deep-js `records` | Prêt |
| 71 | Boss: count the treasure | deep-js `counting` | Prêt |
| 72 | Bug hunt: the lost item | deep-js `bug-arrays` | Prêt |
| 73 | Challenge: the winner | deep-js `try-arrays` | Prêt |
| 74 | La playlist (Observer) | Bip C4 `onde-observer` | Auto |
| 75 | Les cases du tableau (Prédire) | Bip C4 `onde-predire` | Auto |
| 76 | Pourquoi length - 1 ? (Prédire) | Bip C4 `onde-dernier` | Auto |
| 77 | La lecture en boucle (Observer) | Bip C4 `onde-boucle` | Auto |
| 78 | Afficher la playlist (Mission client) | Bip C4 `onde-mission` | Auto |
| 79 | Les boîtes dans les boîtes (Observer) | Bip C11 `accolades-observer` | Auto |
| 80 | Objet ou bloc ? (Observer) | Bip C11 `accolades-objet` | Auto |
| 81 | Le total qui s’affiche trois fois (Réparer) | Bip C11 `accolades-reparer` | Auto |
| 82 | Enquête : Le bug fantôme | codedetective #16 The Phantom Bug | Auto |
| 83 | Enquête : Le faux maximum | codedetective #9 Logic Trap | Auto |
| 84 | Enquête : Le tableau trop loin | codedetective #6 Array Trouble | Auto |

### Zone 7 : Cargo Bay (List and object tools)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 85 | Add and remove | deep-js `listtools` | Prêt |
| 86 | Cut and join lists | deep-js `cutting` | Prêt |
| 87 | Objects that act | deep-js `methods` | Prêt |
| 88 | Loop over an object | deep-js `objkeys` | Prêt |
| 89 | Look inside safely | deep-js `safe` | Prêt |
| 90 | Boss: the shared box | deep-js `copies` | Prêt |
| 91 | Le chemin décomposé (Observer) | Bip C10 `chemin-observer` | Auto |
| 92 | Récupérer une donnée (Chemin) | Bip C10 `chemin-recuperer` | **Manuel** |
| 93 | Modifier et ajouter (Chemin) | Bip C10 `chemin-modifier` | **Manuel** |
| 94 | Supprimer (Chemin) | Bip C10 `chemin-supprimer` | **Manuel** |
| 95 | Enquête : La boucle sans fin | codedetective #8 Infinite Loop | Auto |
| 96 | Enquête : La fiche absente | codedetective #7 Null Pointer | Auto |

### Zone 8 : Jelly Drift (Modern JavaScript)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 97 | Change every item | deep-js `mapping` | Prêt |
| 98 | Pick items | deep-js `filter` | Prêt |
| 99 | Many into one | deep-js `reduce` | Prêt |
| 100 | Unpack and copy | deep-js `spread` | Prêt |
| 101 | Boss: best catch | deep-js `pipeline` | Prêt |
| 102 | Bug hunt: empty answers | deep-js `bug-modern` | Prêt |
| 103 | Challenge: sort the catch | deep-js `try-modern` | Prêt |
| 104 | La fiche d’une photo (Observer) | Bip C5 `lumen-observer` | Auto |
| 105 | La liste des fiches (Compléter) | Bip C5 `lumen-completer` | Auto |
| 106 | Le tri des photos populaires (Prédire) | Bip C5 `lumen-predire` | Auto |
| 107 | La galerie filtrée (Mission client) | Bip C5 `lumen-mission` | Auto |
| 108 | Enquête : L’état corrompu | codedetective #15 State Corruption | Auto |
| 109 | Enquête : La panne en production | codedetective #18 Production Crash | Auto |

### Zone 9 : Tool Shed Reef (Everyday tools)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 110 | Sort anything | deep-js `sorting` | Prêt |
| 111 | Ask about a list | deep-js `someevery` | Prêt |
| 112 | Any number of values | deep-js `rest` | Prêt |
| 113 | Save objects as text | deep-js `json` | Prêt |
| 114 | Search with patterns | deep-js `regex` | Prêt |
| 115 | Dates | deep-js `dates` | Prêt |
| 116 | Boss: the logbook | deep-js `logbook` | Prêt |

### Zone 10 : Sunken Computer (Web pages)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 117 | Find and change | deep-js `select` | Prêt |
| 118 | Change the look | deep-js `classes` | Prêt |
| 119 | Build elements | deep-js `create` | Prêt |
| 120 | React to clicks | deep-js `events` | Prêt |
| 121 | Boss: task list | deep-js `todo` | Prêt |
| 122 | Bug hunt: the dead button | deep-js `bug-web` | Prêt |
| 123 | Challenge: shopping basket | deep-js `try-web` | Prêt |
| 124 | Le profil qui change (Observer) | Bip C7 `pixa-observer` | Auto |
| 125 | Ce que renvoie la page (Prédire) | Bip C7 `pixa-predire` | **Manuel** |
| 126 | Le bouton J’aime (Compléter) | Bip C7 `pixa-completer` | **Manuel** |
| 127 | Le mode sombre (Mission client) | Bip C7 `pixa-mission` | **Manuel** |
| 128 | Fabriquer la liste (Observer) | Bip C9 `malin-observer` | Auto |
| 129 | Compter les éléments (Prédire) | Bip C9 `malin-predire` | **Manuel** |
| 130 | La fonction afficher (Compléter) | Bip C9 `malin-completer` | **Manuel** |
| 131 | Supprimer un élément (Observer) | Bip C9 `malin-supprimer` | Auto |
| 132 | Le bouton ✕ (Compléter) | Bip C9 `malin-bouton` | **Manuel** |
| 133 | L’appli de courses (Mission client) | Bip C9 `malin-mission` | **Manuel** |

### Zone 11 : Signal Station (Interactive pages)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 134 | Settings of an element | deep-js `attributes` | Prêt |
| 135 | What happened? | deep-js `eventobj` | Prêt |
| 136 | One listener for many | deep-js `delegation` | Prêt |
| 137 | Forms | deep-js `forms` | Prêt |
| 138 | Timers | deep-js `timers` | Prêt |
| 139 | Boss: remember me | deep-js `storage` | Prêt |
| 140 | L’envoi du formulaire (Observer) | Bip C8 `gazette-observer` | Auto |
| 141 | L’inscription fantôme (Réparer) | Bip C8 `gazette-reparer` | **Manuel** |
| 142 | Le compteur de caractères (Coder) | Bip C8 `gazette-compteur` | **Manuel** |
| 143 | Le formulaire complet (Mission client) | Bip C8 `gazette-mission` | **Manuel** |
| 144 | Changer d’écran (Observer) | Bip C12 `escale-observer` | Auto |
| 145 | Ce que dit l’étiquette (Prédire) | Bip C12 `escale-predire` | **Manuel** |
| 146 | Le menu burger (Compléter) | Bip C12 `escale-burger` | **Manuel** |
| 147 | Le message invisible (Réparer) | Bip C12 `escale-reparer` | **Manuel** |
| 148 | Le parcours de réservation (Mission client) | Bip C12 `escale-mission` | **Manuel** |

### Zone 12 : Twilight Reef (Closures, classes, errors)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 149 | Closures | deep-js `closures` | Prêt |
| 150 | Classes | deep-js `class` | Prêt |
| 151 | Build on a class | deep-js `extends` | Prêt |
| 152 | Handle errors | deep-js `errors` | Prêt |
| 153 | Boss: air tank | deep-js `private` | Prêt |
| 154 | Bug hunt: broken plans | deep-js `bug-classes` | Prêt |
| 155 | Challenge: the air lock | deep-js `try-classes` | Prêt |
| 156 | Enquête : L’échec silencieux | codedetective #17 Silent Failure | Auto |
| 157 | Enquête : Le mystère de la portée | codedetective #10 Scope Mystery | Auto |
| 158 | Enquête : La fuite de mémoire | codedetective #13 Memory Leak | Auto |

### Zone 13 : Engine Room (How JavaScript works)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 159 | Who is this? | deep-js `this` | Prêt |
| 160 | Choose this yourself | deep-js `bind` | Prêt |
| 161 | Prototypes | deep-js `proto` | Prêt |
| 162 | More class tools | deep-js `static` | Prêt |
| 163 | Your own errors | deep-js `customerr` | Prêt |
| 164 | Lock an object | deep-js `freeze` | Prêt |
| 165 | Boss: wrap a function | deep-js `wrap` | Prêt |

### Zone 14 : Midnight Zone (Async code)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 166 | Promises | deep-js `promises` | Prêt |
| 167 | Async and await | deep-js `await` | Prêt |
| 168 | Wait for many | deep-js `all` | Prêt |
| 169 | When loading fails | deep-js `asyncerr` | Prêt |
| 170 | Boss: try again | deep-js `retry` | Prêt |
| 171 | Bug hunt: too early | deep-js `bug-async` | Prêt |
| 172 | Challenge: two at a time | deep-js `try-async` | Prêt |
| 173 | Enquête : La promesse non attendue | codedetective #11 Async Disaster | Auto |
| 174 | Enquête : La course désordonnée | codedetective #12 Race Condition | Auto |

### Zone 15 : The Trench (Expert patterns)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 175 | Recursion | deep-js `recursion` | Prêt |
| 176 | Remember answers | deep-js `memo` | Prêt |
| 177 | Generators | deep-js `generators` | Prêt |
| 178 | Debounce | deep-js `debounce` | Prêt |
| 179 | Boss: event system | deep-js `emitter` | Prêt |
| 180 | Bug hunt: the endless dive | deep-js `bug-expert` | Prêt |
| 181 | Challenge: truly equal | deep-js `try-expert` | Prêt |
| 182 | Enquête : La récursion sans fond | codedetective #14 Recursive Nightmare | Auto |

### Zone 16 : The Abyss (Master class)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 183 | Promise chains | deep-js `chain` | Prêt |
| 184 | What runs first? | deep-js `eventloop` | Prêt |
| 185 | Time limits | deep-js `race` | Prêt |
| 186 | Make it loop | deep-js `iterators` | Prêt |
| 187 | Data in pieces | deep-js `asyncgen` | Prêt |
| 188 | Build with functions | deep-js `curry` | Prêt |
| 189 | Proxy | deep-js `proxy` | Prêt |
| 190 | Memory | deep-js `weak` | Prêt |
| 191 | Boss: a data store | deep-js `store` | Prêt |
| 192 | Enquête : La course contre la montre | codedetective #19 Race Against Time | Auto |
| 193 | Enquête : Le bug impossible | codedetective #20 The Impossible Bug | Auto |

### Zone 17 : Back to the Surface (Final project)

| N° | Activité | Source | Portage |
|---|---|---|---|
| 194 | Step 1: split the code | deep-js `proj-files` | Prêt |
| 195 | Step 2: load the data | deep-js `proj-load` | Prêt |
| 196 | Step 3: when loading fails | deep-js `proj-fail` | Prêt |
| 197 | Step 4: show the fish | deep-js `proj-page` | Prêt |
| 198 | Final boss: the whole app | deep-js `proj-app` | Prêt |

## 9. Critères de fin

1. Le test affiche `OK` et les 198 activités sont présentes.
2. Quiz, prédictions, grille, enquête et projet final essayés dans un navigateur.
3. Plus aucun texte anglais à l’écran.
4. Auteurs confirmés dans `README.md` et `LICENSE`.
5. Essai avec quelques débutants, puis mise en ligne.

Ne pas reprendre la configuration Firebase ni le code formateur en clair de Bip.
