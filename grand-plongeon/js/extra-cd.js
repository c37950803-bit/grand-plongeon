const EXTRA_CD = [
 {
  "id": "cd-01",
  "t": "Enquête : Le crime de syntaxe",
  "l": "<p><b>Dossier 1.</b> La fonction refuse de démarrer.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function greet(name {\n    return \"Hello, \" + name + \"!\";\n}",
  "a": "function greet(name) {\n    return \"Hello, \" + name + \"!\";\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "greet(\"Ana\")",
    "Hello, Ana!",
    "Cas visible 1"
   ],
   [
    "greet(\"\")",
    "Hello, !",
    "Cas caché 1"
   ],
   [
    "greet(\"Detective\")",
    "Hello, Detective!",
    "Cas caché 2"
   ]
  ]
 },
 {
  "id": "cd-02",
  "t": "Enquête : L’accolade disparue",
  "l": "<p><b>Dossier 2.</b> Le classement plante avant de répondre.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function classify(score) {\n    if (score >= 60) {\n        return \"pass\";\n\n    return \"fail\";\n}",
  "a": "function classify(score) {\n    if (score >= 60) {\n        return \"pass\";\n    }\n    return \"fail\";\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "classify(75)",
    "pass",
    "Cas visible 1"
   ],
   [
    "classify(60)",
    "pass",
    "Cas caché 1"
   ],
   [
    "classify(59)",
    "fail",
    "Cas caché 2"
   ],
   [
    "classify(0)",
    "fail",
    "Cas caché 3"
   ]
  ]
 },
 {
  "id": "cd-03",
  "t": "Enquête : La mauvaise variable",
  "l": "<p><b>Dossier 3.</b> Un nom utilisé n’existe pas.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function double(value) {\n    let result = valeu * 2;\n    return result;\n}",
  "a": "function double(value) {\n    let result = value * 2;\n    return result;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "double(4)",
    8,
    "Cas visible 1"
   ],
   [
    "double(0)",
    0,
    "Cas caché 1"
   ],
   [
    "double(-3)",
    -6,
    "Cas caché 2"
   ]
  ]
 },
 {
  "id": "cd-04",
  "t": "Enquête : La condition inversée",
  "l": "<p><b>Dossier 4.</b> Des mineurs passent le contrôle.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function isAdult(age) {\n    return age < 18;\n}",
  "a": "function isAdult(age) {\n    return age >= 18;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "isAdult(20)",
    true,
    "Cas visible 1"
   ],
   [
    "isAdult(18)",
    true,
    "Cas caché 1"
   ],
   [
    "isAdult(17)",
    false,
    "Cas caché 2"
   ],
   [
    "isAdult(0)",
    false,
    "Cas caché 3"
   ]
  ]
 },
 {
  "id": "cd-05",
  "t": "Enquête : La boucle trop courte",
  "l": "<p><b>Dossier 5.</b> La somme de 1 à n est fausse.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function sumUpTo(n) {\n    let total = 0;\n    for (let i = 1; i < n; i++) {\n        total += i;\n    }\n    return total;\n}",
  "a": "function sumUpTo(n) {\n    let total = 0;\n    for (let i = 1; i <= n; i++) {\n        total += i;\n    }\n    return total;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "sumUpTo(5)",
    15,
    "Cas visible 1"
   ],
   [
    "sumUpTo(1)",
    1,
    "Cas caché 1"
   ],
   [
    "sumUpTo(0)",
    0,
    "Cas caché 2"
   ],
   [
    "sumUpTo(10)",
    55,
    "Cas caché 3"
   ]
  ]
 },
 {
  "id": "cd-06",
  "t": "Enquête : Le tableau trop loin",
  "l": "<p><b>Dossier 6.</b> La caisse plante sur le dernier article.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function calculateTotal(items) {\n    let total = 0;\n    for (let i = 0; i <= items.length; i++) {\n        total += items[i].price;\n    }\n    return total;\n}",
  "a": "function calculateTotal(items) {\n    let total = 0;\n    for (let i = 0; i < items.length; i++) {\n        total += items[i].price;\n    }\n    return total;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "calculateTotal([{\"price\":10},{\"price\":20},{\"price\":30}])",
    60,
    "Cas visible 1"
   ],
   [
    "calculateTotal([])",
    0,
    "Cas caché 1"
   ],
   [
    "calculateTotal([{\"price\":5}])",
    5,
    "Cas caché 2"
   ]
  ]
 },
 {
  "id": "cd-07",
  "t": "Enquête : La fiche absente",
  "l": "<p><b>Dossier 7.</b> La fonction plante quand l’utilisateur manque.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function getUserLabel(user) {\n    return user.name.toUpperCase();\n}",
  "a": "function getUserLabel(user) {\n    if (!user || !user.name) {\n        return \"UNKNOWN\";\n    }\n    return user.name.toUpperCase();\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "getUserLabel({\"name\":\"ana\"})",
    "ANA",
    "Cas visible 1"
   ],
   [
    "getUserLabel(null)",
    "UNKNOWN",
    "Cas caché 1"
   ],
   [
    "getUserLabel({})",
    "UNKNOWN",
    "Cas caché 2"
   ]
  ]
 },
 {
  "id": "cd-08",
  "t": "Enquête : La boucle sans fin",
  "l": "<p><b>Dossier 8.</b> Le compte à rebours ne s’arrête jamais.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function countdown(n) {\n    let steps = [];\n    let i = n;\n    while (i > 0) {\n        steps.push(i);\n    }\n    return steps;\n}",
  "a": "function countdown(n) {\n    let steps = [];\n    let i = n;\n    while (i > 0) {\n        steps.push(i);\n        i--;\n    }\n    return steps;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "countdown(3)",
    [
     3,
     2,
     1
    ],
    "Cas visible 1"
   ],
   [
    "countdown(0)",
    [],
    "Cas caché 1"
   ],
   [
    "countdown(1)",
    [
     1
    ],
    "Cas caché 2"
   ]
  ]
 },
 {
  "id": "cd-09",
  "t": "Enquête : Le faux maximum",
  "l": "<p><b>Dossier 9.</b> La fonction renvoie souvent le premier nombre.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function findMax(numbers) {\n    let max = numbers[0];\n    for (let i = 1; i < numbers.length; i++) {\n        if (numbers[i] > max) {\n            max = numbers[0];\n        }\n    }\n    return max;\n}",
  "a": "function findMax(numbers) {\n    let max = numbers[0];\n    for (let i = 1; i < numbers.length; i++) {\n        if (numbers[i] > max) {\n            max = numbers[i];\n        }\n    }\n    return max;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "findMax([3,7,2,9,4])",
    9,
    "Cas visible 1"
   ],
   [
    "findMax([5])",
    5,
    "Cas caché 1"
   ],
   [
    "findMax([-1,-5,-2])",
    -1,
    "Cas caché 2"
   ]
  ]
 },
 {
  "id": "cd-10",
  "t": "Enquête : Le mystère de la portée",
  "l": "<p><b>Dossier 10.</b> Trois compteurs donnent le même résultat.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function makeCounters() {\n    let counters = [];\n    for (var i = 0; i < 3; i++) {\n        counters.push(function () {\n            return i;\n        });\n    }\n    return counters.map(function (fn) { return fn(); });\n}",
  "a": "function makeCounters() {\n    let counters = [];\n    for (let i = 0; i < 3; i++) {\n        counters.push(function () {\n            return i;\n        });\n    }\n    return counters.map(function (fn) { return fn(); });\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "makeCounters()",
    [
     0,
     1,
     2
    ],
    "Cas visible 1"
   ],
   [
    "makeCounters()",
    [
     0,
     1,
     2
    ],
    "Cas caché 1"
   ]
  ]
 },
 {
  "id": "cd-11",
  "t": "Enquête : La promesse non attendue",
  "l": "<p><b>Dossier 11.</b> La fonction rend un résultat faux au lieu du double.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function fetchAndDouble(value) {\n    return new Promise(function (resolve) {\n        resolve(value * 2);\n    });\n}\n\nasync function process(value) {\n    let result = fetchAndDouble(value);\n    return result * 1;\n}",
  "a": "function fetchAndDouble(value) {\n    return new Promise(function (resolve) {\n        resolve(value * 2);\n    });\n}\n\nasync function process(value) {\n    let result = await fetchAndDouble(value);\n    return result * 1;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "process(5)",
    10,
    "Cas visible 1"
   ],
   [
    "process(0)",
    0,
    "Cas caché 1"
   ],
   [
    "process(-2)",
    -4,
    "Cas caché 2"
   ]
  ]
 },
 {
  "id": "cd-12",
  "t": "Enquête : La course désordonnée",
  "l": "<p><b>Dossier 12.</b> Les étapes ne sont pas attendues.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "async function runInOrder(delays) {\n    let results = [];\n    delays.forEach(async function (d) {\n        let value = await new Promise(function (resolve) {\n            setTimeout(function () { resolve(d); }, 0);\n        });\n        results.push(value);\n    });\n    return results;\n}",
  "a": "async function runInOrder(delays) {\n    let results = [];\n    for (const d of delays) {\n        let value = await new Promise(function (resolve) {\n            setTimeout(function () { resolve(d); }, 0);\n        });\n        results.push(value);\n    }\n    return results;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "runInOrder([3,1,2])",
    [
     3,
     1,
     2
    ],
    "Cas visible 1"
   ],
   [
    "runInOrder([])",
    [],
    "Cas caché 1"
   ]
  ]
 },
 {
  "id": "cd-13",
  "t": "Enquête : La fuite de mémoire",
  "l": "<p><b>Dossier 13.</b> La suppression d’un écouteur fait l’inverse.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function createTracker() {\n    let listeners = [];\n    return {\n        add: function (fn) { listeners.push(fn); },\n        remove: function (fn) {\n            listeners = listeners.filter(function (item) { return item === fn; });\n        },\n        invoke: function () { listeners.forEach(function (fn) { fn(); }); },\n        count: function () { return listeners.length; }\n    };\n}",
  "a": "function createTracker() {\n    let listeners = [];\n    return {\n        add: function (fn) { listeners.push(fn); },\n        remove: function (fn) {\n            listeners = listeners.filter(function (item) { return item !== fn; });\n        },\n        invoke: function () { listeners.forEach(function (fn) { fn(); }); },\n        count: function () { return listeners.length; }\n    };\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "(() => { function trackerTest() {\n    const t = createTracker();\n    let log = [];\n    function a() { log.push('a'); }\n    function b() { log.push('b'); }\n    t.add(a);\n    t.add(b);\n    t.remove(a);\n    t.invoke();\n    return log.join(',');\n}\n return trackerTest(); })()",
    "b",
    "Cas visible 1"
   ],
   [
    "(() => { function trackerTest() {\n    const t = createTracker();\n    let log = [];\n    function a() { log.push('a'); }\n    function b() { log.push('b'); }\n    t.add(a);\n    t.add(b);\n    t.remove(a);\n    t.invoke();\n    return log.join(',');\n}\n return trackerTest(); })()",
    "b",
    "Cas caché 1"
   ]
  ]
 },
 {
  "id": "cd-14",
  "t": "Enquête : La récursion sans fond",
  "l": "<p><b>Dossier 14.</b> La pile d’appels déborde.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function factorial(n) {\n    return n * factorial(n - 1);\n}",
  "a": "function factorial(n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n * factorial(n - 1);\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "factorial(5)",
    120,
    "Cas visible 1"
   ],
   [
    "factorial(0)",
    1,
    "Cas caché 1"
   ],
   [
    "factorial(1)",
    1,
    "Cas caché 2"
   ],
   [
    "factorial(6)",
    720,
    "Cas caché 3"
   ]
  ]
 },
 {
  "id": "cd-15",
  "t": "Enquête : L’état corrompu",
  "l": "<p><b>Dossier 15.</b> La remise modifie la commande d’origine.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function applyDiscount(cart, percent) {\n    cart.forEach(function (item) {\n        item.price = item.price - (item.price * percent / 100);\n    });\n    return cart;\n}",
  "a": "function applyDiscount(cart, percent) {\n    return cart.map(function (item) {\n        return Object.assign({}, item, {\n            price: item.price - (item.price * percent / 100)\n        });\n    });\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "(() => { function discountTest() {\n    const original = [{ price: 100 }, { price: 200 }];\n    const discounted = applyDiscount(original, 10);\n    return [discounted[0].price, discounted[1].price, original[0].price, original[1].price];\n}\n return discountTest(); })()",
    [
     90,
     180,
     100,
     200
    ],
    "Cas visible 1"
   ],
   [
    "(() => { function discountTest() {\n    const original = [{ price: 100 }, { price: 200 }];\n    const discounted = applyDiscount(original, 10);\n    return [discounted[0].price, discounted[1].price, original[0].price, original[1].price];\n}\n return discountTest(); })()",
    [
     90,
     180,
     100,
     200
    ],
    "Cas caché 1"
   ]
  ]
 },
 {
  "id": "cd-16",
  "t": "Enquête : Le bug fantôme",
  "l": "<p><b>Dossier 16.</b> Les nombres en texte se collent.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function sumStrings(values) {\n    let total = 0;\n    for (const v of values) {\n        total += v;\n    }\n    return total;\n}",
  "a": "function sumStrings(values) {\n    let total = 0;\n    for (const v of values) {\n        total += Number(v);\n    }\n    return total;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "sumStrings([\"1\",\"2\",\"3\"])",
    6,
    "Cas visible 1"
   ],
   [
    "sumStrings([])",
    0,
    "Cas caché 1"
   ],
   [
    "sumStrings([\"10\",\"20\"])",
    30,
    "Cas caché 2"
   ]
  ]
 },
 {
  "id": "cd-17",
  "t": "Enquête : L’échec silencieux",
  "l": "<p><b>Dossier 17.</b> La division par zéro passe inaperçue.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function safeDivide(a, b) {\n    try {\n        return a / b;\n    } catch (e) {\n        return 0;\n    }\n}",
  "a": "function safeDivide(a, b) {\n    if (b === 0) {\n        return null;\n    }\n    return a / b;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "safeDivide(10, 2)",
    5,
    "Cas visible 1"
   ],
   [
    "safeDivide(10, 0)",
    null,
    "Cas caché 1"
   ],
   [
    "safeDivide(0, 5)",
    0,
    "Cas caché 2"
   ]
  ]
 },
 {
  "id": "cd-18",
  "t": "Enquête : La panne en production",
  "l": "<p><b>Dossier 18.</b> La fusion des réglages vise le mauvais objet.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "function mergeSettings(defaults, overrides) {\n    let result = {};\n    for (const key in defaults) {\n        result[key] = overrides[key] !== undefined ? overrides[key] : defaults[key];\n    }\n    return result;\n}\n\nfunction applyUserSettings(defaults, overrides) {\n    return mergeSettings(defaults, overrides.theme);\n}",
  "a": "function mergeSettings(defaults, overrides) {\n    let result = {};\n    for (const key in defaults) {\n        result[key] = overrides[key] !== undefined ? overrides[key] : defaults[key];\n    }\n    return result;\n}\n\nfunction applyUserSettings(defaults, overrides) {\n    return mergeSettings(defaults, overrides);\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "applyUserSettings({\"sound\":true,\"volume\":5}, {\"volume\":8})",
    {
     "sound": true,
     "volume": 8
    },
    "Cas visible 1"
   ],
   [
    "applyUserSettings({\"sound\":true}, {})",
    {
     "sound": true
    },
    "Cas caché 1"
   ]
  ]
 },
 {
  "id": "cd-19",
  "t": "Enquête : La course contre la montre",
  "l": "<p><b>Dossier 19.</b> La fonction attend le plus lent.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "async function firstToFinish(delays) {\n    const tasks = delays.map(function (d) {\n        return new Promise(function (resolve) {\n            setTimeout(function () { resolve(d); }, d);\n        });\n    });\n    const results = await Promise.all(tasks);\n    return results[0];\n}",
  "a": "async function firstToFinish(delays) {\n    const tasks = delays.map(function (d) {\n        return new Promise(function (resolve) {\n            setTimeout(function () { resolve(d); }, d);\n        });\n    });\n    return await Promise.race(tasks);\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "firstToFinish([30,5,20])",
    5,
    "Cas visible 1"
   ],
   [
    "firstToFinish([1,2,3])",
    1,
    "Cas caché 1"
   ]
  ]
 },
 {
  "id": "cd-20",
  "t": "Enquête : Le bug impossible",
  "l": "<p><b>Dossier 20.</b> Tous les badges ont le même rang.</p>",
  "q": "Trouvez le bug et corrigez-le sans changer le nom de la fonction.",
  "s": "async function buildBadgeList(names) {\n    let badges = [];\n    let pending = [];\n    for (var i = 0; i < names.length; i++) {\n        pending.push(Promise.resolve().then(function () {\n            badges.push(names[i] + \" - Rank \" + i);\n        }));\n    }\n    await Promise.all(pending);\n    return badges;\n}",
  "a": "async function buildBadgeList(names) {\n    let badges = [];\n    let pending = [];\n    for (let i = 0; i < names.length; i++) {\n        pending.push(Promise.resolve().then(function () {\n            badges.push(names[i] + \" - Rank \" + i);\n        }));\n    }\n    await Promise.all(pending);\n    return badges;\n}",
  "h": "Lisez le message d’erreur, puis testez une ligne à la fois avec console.log.",
  "c": [
   [
    "buildBadgeList([\"Ana\",\"Leo\",\"Sam\"])",
    [
     "Ana - Rank 0",
     "Leo - Rank 1",
     "Sam - Rank 2"
    ],
    "Cas visible 1"
   ],
   [
    "buildBadgeList([\"X\"])",
    [
     "X - Rank 0"
    ],
    "Cas caché 1"
   ]
  ]
 }
];
