// Shows each project file. The code comes from the real files, so it always matches the finished app.
(async () => {
  const box = document.querySelector('#files'), arabic = document.documentElement.lang === 'ar';
  for (const name of ['index.html', 'style.css', 'data.js', 'page.js', 'main.js', 'fish.json']) {
    const part = document.createElement('section'), title = document.createElement('h3'), code = document.createElement('pre');
    title.textContent = name;
    code.tabIndex = 0; code.setAttribute('role', 'group'); code.setAttribute('aria-label', `${arabic ? 'كود' : 'Code de'} ${name}`);
    part.append(title, code); box.append(part);
    try {
      const r = await fetch(name);
      if (!r.ok) throw new Error();
      code.textContent = await r.text();
    } catch { code.textContent = arabic ? 'لم يُحمَّل هذا الملف. راجع اتصالك وافتح الصفحة من جديد.' : 'Ce fichier n’a pas été chargé. Vérifiez la connexion et rouvrez la page.'; }
  }
})();
