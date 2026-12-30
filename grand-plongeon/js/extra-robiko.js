const EXTRA_RO = [
 {
  "id": "ro-01",
  "t": "Premier ordre",
  "l": "<p>Amenez le sous-marin sur l’écoutille.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Amenez le sous-marin sur l’écoutille.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "sub.right();\nsub.right();\nsub.right();\n",
  "g": [
   "######",
   "#S..E#",
   "######"
  ],
  "c": []
 },
 {
  "id": "ro-02",
  "t": "L’ordre des lignes",
  "l": "<p>Suivez le couloir sans toucher les rochers.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Suivez le couloir sans toucher les rochers.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "sub.right();\nsub.right();\nsub.down();\nsub.down();\nsub.right();\n",
  "g": [
   "######",
   "#S..##",
   "###.##",
   "###.E#",
   "######"
  ],
  "c": []
 },
 {
  "id": "ro-03",
  "t": "La fonction qui grimpe",
  "l": "<p>Créez climb() et montez l’escalier.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Créez climb() et montez l’escalier.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "function climb() {\n  sub.right();\n  sub.up();\n}\n\nfor (let i = 0; i < 4; i++) {\n  climb();\n}\nsub.right();\n",
  "g": [
   "########",
   "#####.E#",
   "####..##",
   "###..###",
   "##..####",
   "#S.#####",
   "########"
  ],
  "c": []
 },
 {
  "id": "ro-04",
  "t": "Pourquoi répéter ?",
  "l": "<p>Utilisez une boucle for.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Utilisez une boucle for.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "for (let i = 0; i < 6; i++) {\n  sub.right();\n}\n",
  "g": [
   "#########",
   "#S.....E#",
   "#########"
  ],
  "c": []
 },
 {
  "id": "ro-05",
  "t": "Le compteur i",
  "l": "<p>Avancez et affichez i à chaque tour.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Avancez et affichez i à chaque tour.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "for (let i = 0; i < 4; i++) {\n  sub.right();\n  console.log(i);\n}\n",
  "g": [
   "#######",
   "#S...E#",
   "#######"
  ],
  "c": []
 },
 {
  "id": "ro-06",
  "t": "Deux ordres par tour",
  "l": "<p>Descendez l’escalier avec une boucle.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Descendez l’escalier avec une boucle.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "for (let i = 0; i < 4; i++) {\n  sub.right();\n  sub.down();\n}\n",
  "g": [
   "#######",
   "#S.####",
   "##..###",
   "###..##",
   "####..#",
   "#####E#",
   "#######"
  ],
  "c": []
 },
 {
  "id": "ro-07",
  "t": "Deux boucles de suite",
  "l": "<p>Une boucle par ligne droite.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Une boucle par ligne droite.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "for (let i = 0; i < 7; i++) {\n  sub.right();\n}\n\nfor (let i = 0; i < 3; i++) {\n  sub.down();\n}\n",
  "g": [
   "##########",
   "#S.......#",
   "########.#",
   "########.#",
   "########E#",
   "##########"
  ],
  "c": []
 },
 {
  "id": "ro-08",
  "t": "Tant que c’est libre",
  "l": "<p>Utilisez while et sub.canMove.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Utilisez while et sub.canMove.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "while (sub.canMove(\"right\")) {\n  sub.right();\n}\n",
  "g": [
   "############",
   "#S........E#",
   "############"
  ],
  "c": []
 },
 {
  "id": "ro-09",
  "t": "Plusieurs directions",
  "l": "<p>Enchaînez trois boucles while.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Enchaînez trois boucles while.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "while (sub.canMove(\"right\")) {\n  sub.right();\n}\n\nwhile (sub.canMove(\"down\")) {\n  sub.down();\n}\n\nwhile (sub.canMove(\"left\")) {\n  sub.left();\n}\n",
  "g": [
   "########",
   "#S....##",
   "#####.##",
   "#####.##",
   "#E....##",
   "########"
  ],
  "c": []
 },
 {
  "id": "ro-10",
  "t": "Compter ses pas",
  "l": "<p>Comptez vos pas et affichez le total.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Comptez vos pas et affichez le total.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "let steps = 0;\n\nwhile (sub.canMove(\"right\")) {\n  sub.right();\n  steps++;\n}\n\nconsole.log(steps);\n",
  "g": [
   "##########",
   "#S......E#",
   "##########"
  ],
  "c": []
 },
 {
  "id": "ro-11",
  "t": "Toutes les perles",
  "l": "<p>Écrivez walk(dir) et ramassez toutes les perles.</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Écrivez walk(dir) et ramassez toutes les perles.",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "function walk(dir) {\n  while (sub.canMove(dir)) {\n    sub[dir]();\n  }\n}\n\nwalk(\"right\");\nwalk(\"down\");\nwalk(\"left\");\nwalk(\"down\");\nwalk(\"right\");\n",
  "g": [
   "#########",
   "#So.o.o.#",
   "#######.#",
   "#.o.o.o.#",
   "#.#######",
   "#o.o.o.E#",
   "#########"
  ],
  "c": []
 },
 {
  "id": "ro-12",
  "t": "La grande mission",
  "l": "<p>Parcourez une liste de directions avec walk(dir).</p><p>Le sous-marin obéit à <code>sub.right()</code>, <code>sub.left()</code>, <code>sub.up()</code>, <code>sub.down()</code>.</p>",
  "q": "Parcourez une liste de directions avec walk(dir).",
  "h": "Comptez les cases sur la carte avant d’écrire.",
  "s": "// Écrivez votre code ici\n",
  "a": "const route = [\"right\", \"down\", \"left\", \"down\", \"right\"];\n\nfunction walk(dir) {\n  while (sub.canMove(dir)) {\n    sub[dir]();\n  }\n}\n\nfor (const d of route) {\n  walk(d);\n}\n\nconsole.log(sub.pearls);\n",
  "g": [
   "#########",
   "#S.o.o..#",
   "#######o#",
   "#.o..o..#",
   "#o#######",
   "#.o.o..E#",
   "#########"
  ],
  "c": []
 }
];
