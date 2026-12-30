# Démarrage rapide

1. Décompressez `kit_outils.zip` dans un **dossier vide**.
2. Vérifiez que vos dossiers `deep-js`, `javascript_avance`, `codedetective` et `robiko` sont réunis (le nom de chaque export HTML sans `_code.html` donne le nom du dossier). Il faut les vrais dossiers : les exports HTML ne contiennent ni polices ni icônes.
3. Dans le dossier du kit :

```sh
node tools/installer.js "CHEMIN/VERS/VOS/PROJETS" && npx serve .
```

4. **Ouvrez `AUTEURS_A_VERIFIER.md`, retrouvez les auteurs de codedetective et robiko** et reportez-les dans `README.md` et `LICENSE`.

## Ensuite, seulement ces fichiers

| Fichier | Où | Quoi |
|---|---|---|
| `js/fr.js` | `FR_LECONS` (déjà pré-rempli) | remplacer l’anglais de `l`, `q`, `h` |
| `js/levels.js` | tableaux `c` | traduire les libellés des tests |
| `js/extra-manuel.js` | avant le `];` final | les 17 missions restantes |
| `project/` | `index.html`, `guide.html` | traduire |
| `manifest.webmanifest` | `name`, `short_name`, `description`, `lang` | français |

Bloc à copier pour une mission :

```js
{ id: 'bip-ID', t: 'Titre', l: '<p>Leçon</p>', q: 'Consigne', h: 'Indice',
  s: '// code de départ\n', a: 'const total = 3;',
  c: [['total', 3, 'total vaut 3']] },
```

Après chaque zone : `node tests/levels.test.js`.
