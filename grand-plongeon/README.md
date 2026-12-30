# Grand Plongeon

[![Release](https://img.shields.io/github/v/release/c37950803-bit/grand-plongeon?label=release&color=blue)](https://github.com/c37950803-bit/grand-plongeon/releases)
[![Licence : voir LICENSE](https://img.shields.io/badge/licence-voir%20LICENSE-red.svg)](LICENSE)
[![JavaScript : 90,0 %](https://img.shields.io/badge/JavaScript-90%2C0%20%25-f7df1e.svg)](https://github.com/c37950803-bit/grand-plongeon/search?l=javascript)
[![CSS : 5,6 %](https://img.shields.io/badge/CSS-5%2C6%20%25-1572b6.svg)](https://github.com/c37950803-bit/grand-plongeon/search?l=css)
[![HTML : 4,0 %](https://img.shields.io/badge/HTML-4%2C0%20%25-e34f26.svg)](https://github.com/c37950803-bit/grand-plongeon/search?l=html)
[![Python : 0,4 %](https://img.shields.io/badge/Python-0%2C4%20%25-3776ab.svg)](https://github.com/c37950803-bit/grand-plongeon/search?l=Python)

Un jeu de navigateur pour apprendre JavaScript en pilotant un sous-marin avec du vrai code. 198 activités, 17 zones, aucun audio, aucun compte.

## Lancer et vérifier

```sh
node tools_v2/apply.js            # depuis le dossier parent, une seule fois
cd grand-plongeon && npx serve .  # puis ouvrir l'adresse affichée
```

Prérequis : Node 18 ou plus, et la version 1 installée dans `grand-plongeon/`.

## Ce que chaque projet a apporté

### deep-js : le socle (114 activités)

| Élément technique | Rôle dans Grand Plongeon |
|---|---|
| `js/levels.js` | 17 zones ; chaque niveau porte leçon, consigne, départ, indice, solution et tests |
| `js/runner.js` | exécute le code du joueur dans un Web Worker isolé, avec limite de temps et fausse page |
| `js/app.js` | écrans, éditeur, progression enregistrée dans le navigateur |
| `js/art.js`, `css/`, `fonts/`, `icons/` | univers sous-marin |
| `sw.js`, `manifest.webmanifest` | jeu hors ligne et écran d’accueil |
| `project/` | projet final multi-fichiers |

Retiré : arabe, statistiques, application Android.

### javascript_avance, « Bip Agence » (52 activités)

| Élément technique | Réutilisation |
|---|---|
| Parcours Observer, Prédire, Compléter, Réparer, Coder, Mission client | insérés après les notions nécessaires |
| Fonctions de test des missions (`goals`) | exécutées telles quelles dans le bac à sable (`js/bip-runner.js`) |
| Pages des clients (`stage`) | converties pour une mini page simulée |
| Missions « chemin » (lire, modifier, supprimer) | converties en exercices de code |

Non repris : mode pas à pas, suivi formateur, Firebase.

### codedetective (20 enquêtes)

Le code bogué devient le code de départ, le code corrigé la solution, les cas visibles et cachés les tests. Titres et dossiers réécrits en français.

### robiko (12 missions)

Les cartes en grille (`R`, `G`, `*`) sont converties au format deep-js (`S`, `E`, `o`) et les solutions traduites en ordres `sub.right()`. Consignes réécrites en français. Aucun audio repris.

### 1302A-Group14

Étudié pour la comparaison, non repris (Python).

## Architecture

| Fichier | Contenu |
|---|---|
| `js/order.js` | l’ordre pédagogique des activités |
| `js/extra-*.js` | activités ajoutées |
| `js/bip-runner.js` | jugement des missions Bip |
| `js/fr.js`, `js/lang.js` | français |
| `tools_v2/`, `tests_v2/` | installation et contrôles |

## État

| Sujet | État | Pourquoi |
|---|---|---|
| 198 activités | fait | |
| Libellés des tests, interface, titres | en français | |
| Leçons de deep-js | en français (114 sur 114) | traduites à la main, lots 1 à 4 dans `tools_v2/traductions/` |
| Projet final | pages en français | les textes produits par le code restent en anglais, car des exercices les attendent |
| Auteurs | retrouvés, à confirmer | seul un humain peut confirmer une identité |
| Essai automatique dans un navigateur (Chromium) | 193 activités réussies | les 5 étapes du projet final, à plusieurs fichiers, n’ont pas été essayées ; l’aspect visuel n’a pas été relu |
| Essai avec des débutants | à faire | demande de vraies personnes |

## Usage de l’intelligence artificielle

Ce projet a été réalisé avec une aide importante de **Claude**, l’IA développée par **Anthropic**.

- **Claude a fait** : comparer les projets, proposer l’ordre pédagogique, écrire les scripts de conversion, le bac à sable des missions Bip, les tests, les traductions et les documents.
- **Les humains ont fait** : choisir le projet et les exigences, fournir les sources et les autorisations, lancer l’installation.
- **Limites** : l’ordre pédagogique n’a pas été validé par un enseignant ni par des élèves ; le code et les traductions doivent être relus.

## Auteurs

| Projet | Auteur |
|---|---|
| [deep-js](https://github.com/Elsayed-Mohamed95/deep-js) | Elsayed Mohamed (Elsayed-Mohamed95) |
| [javascript_avance](https://github.com/Diurndesign/javascript_avance) | Diurndesign |
| [codedetective](https://github.com/zonasameh99-commits/codedetective) | zonasameh99-commits *(signature git, à confirmer)* |
| [robiko](https://github.com/rana1jaber/robiko) | Rana Jaber *(signature git, à confirmer)* |

## Contributeurs

| Contributeur | Rôle |
|---|---|
| **[VOTRE NOM]** | choix du projet, exigences, sources, autorisations, installation |
| **Claude** (Anthropic) | aide à la conception, au code, aux tests, aux traductions et à la documentation |

## Remerciements

- **Elsayed Mohamed** : pour un bac à sable en Web Worker sûr et un format de niveau assez clair pour accueillir 84 activités de plus.
- **Diurndesign** : pour des tests écrits comme des fonctions, réutilisables sans réécriture, et un cycle observer, prédire, réparer, produire.
- **zonasameh99-commits** : pour des défis livrés avec code bogué, solution, cas visibles et cachés.
- **Rana Jaber** : pour des cartes en texte simple, faciles à convertir, et une entrée en douceur.
- **Anthropic** : merci pour Claude, qui a assisté l’analyse, l’outillage, les tests et la rédaction. Ce remerciement ne signifie pas qu’Anthropic soutient ou approuve le projet.

Polices JetBrains Mono, Lilita One et Nunito Sans : SIL Open Font License.

## Licence

Contenus repris avec autorisation. Voir `LICENSE`. La licence de deep-js interdit d’utiliser son contenu pour entraîner des modèles d’IA.
