# Facultatif (Python + Playwright) : dans grand-plongeon/, lancer « python3 -m http.server 8765 », puis ce fichier.
import json, sys
from playwright.sync_api import sync_playwright
URL = 'http://localhost:%s/index.html' % (sys.argv[1] if len(sys.argv) > 1 else 8765)
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); errors = []
    g.on('pageerror', lambda e: errors.append(str(e))); g.goto(URL); g.wait_for_load_state('load')
    ids = g.evaluate('LEVELS.map(l => l.id)')
    g.evaluate('ids => localStorage.setItem("deepjs1", JSON.stringify({done: Object.fromEntries(ids.map(i => [i, 1]))}))', ids); g.reload(); g.wait_for_load_state('load')
    failed, skipped, previews = [], [], 0
    for i in ids[int(sys.argv[2]):int(sys.argv[3])] if len(sys.argv) > 3 else ids:
        g.evaluate('i => location.hash = i', i); g.wait_for_timeout(50)
        kind = g.evaluate('i => { const l = LEVELS.find(x => x.id === i); return l.quiz ? "quiz" : l.predict ? "predict" : l.f ? "multi" : "code" }', i)
        try:
            if kind == 'multi': skipped.append(i); continue
            if kind == 'quiz':
                for n, a in enumerate(g.evaluate('i => LEVELS.find(x => x.id === i).quiz.map(q => q.a)', i)): g.check(f'input[name="q{n}"][value="{a}"]', timeout=2000)
                g.click('#check', timeout=2000)
            elif kind == 'predict':
                g.fill('#guess', g.evaluate('i => LEVELS.find(x => x.id === i).predict.join("\\n")', i), timeout=2000); g.click('#check', timeout=2000)
            else:
                if g.evaluate('i => { const l = LEVELS.find(x => x.id === i); return !!(l.d && l.bip) }', i): previews += g.locator('#crt > *').count() > 0
                g.fill('#src', g.evaluate('i => LEVELS.find(x => x.id === i).a', i), timeout=2000); g.click('#run', timeout=2000)
            g.wait_for_selector('.win', timeout=15000)
        except Exception: failed.append(i); print('échec', i, flush=True)
    print('essayées', len(ids[int(sys.argv[2]):int(sys.argv[3])] if len(sys.argv) > 3 else ids) - len(skipped), '| échecs', len(failed), failed, '| non essayées', skipped, '| aperçus', previews, '| erreurs JS', errors[:5])
    b.close()
