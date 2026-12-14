"""Bouwt frontend/ uit tools/src (app.html + course.json) + state.js + tail.js. Gebruik: python3 tools/build.py"""
import sys, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "tools/src/app.html").read_text().split("\n")
course = (root / "tools/src/course.json").read_text().strip()
out = root / "frontend"; out.mkdir(exist_ok=True)

def L(a, b): return "\n".join(src[a-1:b])   # 1-gebaseerd, inclusief
def idx(prefix, start=0):
    """1-gebaseerd regelnummer van de eerste regel die met prefix begint (zoekt vanaf regel `start`)."""
    for i in range(start, len(src)):
        if src[i].startswith(prefix): return i + 1
    raise SystemExit("marker niet gevonden: " + prefix)
I_STYLE, I_STYLE_END = idx("<style>"), idx("</style>")
I_C, I_STATE, I_H, I_ROUTER = idx("const C = "), idx("/* ---- state ---- */"), idx("const h=s=>"), idx("/* ---- router ---- */")

css = L(I_STYLE + 1, I_STYLE_END - 1)
css = css[css.index("*{box-sizing"):]   # eigen thema-tokens komen ervoor
tokens = (root/"tools/theme-tokens.css").read_text()
restyle = (root/"tools/theme-restyle.css").read_text()
extra = """
[hidden]{display:none!important}
/* --- login, beheer, alleen-lezen --- */
.auth{max-width:420px;margin:8vh auto 0;display:flex;flex-direction:column;gap:20px}
.err{color:var(--accent);margin:0;min-height:1.2em;font-size:.92rem}
.small{font-size:.85rem}
.viewas{display:flex;gap:12px;flex-wrap:wrap;align-items:center;justify-content:space-between;background:var(--soft);border:1px solid var(--accent);padding:10px 14px;margin-bottom:24px}
.viewas>*{min-width:0}
.card{background:var(--surface);border:1px solid var(--line);padding:16px;display:flex;flex-direction:column;gap:10px}
.pcard{gap:12px}.linkbox{border-color:var(--accent)}
.btn.sm{padding:6px 12px;font-size:.88rem}
.cols2{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.pill.on{background:var(--accent);color:var(--accent-ink)}
#sv{font-size:.8rem;color:var(--muted);min-width:5.5em;text-align:right}
.bar{gap:12px}
#lo{white-space:nowrap}
body.anon .hp,body.anon .nav{display:none}
input[disabled],textarea[disabled],select[disabled]{opacity:.85;cursor:not-allowed}
.chk input[disabled]+.box{cursor:not-allowed}
"""
appcss = (root/"tools/theme-app.css").read_text()
(out/"styles.css").write_text(tokens + css + extra + restyle + appcss)
import shutil; shutil.copytree(root/"tools/fonts", out/"fonts", dirs_exist_ok=True)
for f in ("manifest.json","sw.js","pwa.js"): shutil.copy(root/"tools/pwa"/f, out/f)
shutil.copytree(root/"tools/pwa/icons", out/"icons", dirs_exist_ok=True)
(out/"theme.js").write_text((root/"tools/theme.js").read_text())

js = L(I_C + 1, I_STATE - 1)                       # na `const C = ...` t/m voor '/* ---- state ---- */'
head = L(I_C - 1, I_C).replace("<script>", "").replace("/*COURSE*/null", "window.COURSE")
state = (root/"tools/state.js").read_text()
rest = L(I_H, I_ROUTER - 1)                     # helpers t/m vMateriaal, voor '/* ---- router ---- */'
# back-up sectie -> account sectie
rest = re.sub(r'<section class="sec"><div class="sechead"><h2>Back-up</h2></div>.*?<div id="bkout"></div></section>', '${accountHtml()}', rest, flags=re.S)
assert "bkout" not in rest and "accountHtml" in rest
tail = (root/"tools/tail.js").read_text()
live = (root/"tools/live.js").read_text() + "\n" + (root/"tools/media.js").read_text() + "\n" + (root/"tools/moments.js").read_text()
app = head + "\n" + js + "\n" + state + "\n" + rest + "\n" + live + "\n" + tail
assert "localStorage" not in app and "bindBackup" not in app and "persist" not in app, "oude opslag nog aanwezig"
(out/"app.js").write_text("'use strict';\n" + app.lstrip())
(out/"course.js").write_text("window.COURSE = " + course + ";\n")

(out/"index.html").write_text("""<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>90 Day Run</title>
<link rel="preload" href="/fonts/anton-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<meta name="theme-color" content="#0e0e0e">
<link rel="manifest" href="/manifest.json">
<link rel="icon" type="image/png" sizes="32x32" href="/icons/favicon-32.png">
<link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="90 Day Run">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<script src="/theme.js"></script>
</head>
<body class="anon">
<div class="wrap">
  <header class="top">
    <div class="bar">
      <a class="brand" href="#start">90 Day <b>Run</b></a>
      <div class="hp"><span class="mono" id="hpl"></span><div class="track"><i id="hpb"></i></div></div>
      <span id="sv" role="status" aria-live="polite"></span>
      <div class="theme" role="group" aria-label="Weergave"><button type="button" data-theme-set="light" aria-label="Licht" title="Licht"></button><button type="button" data-theme-set="dark" aria-label="Donker" title="Donker"></button><button type="button" data-theme-set="red" aria-label="Rood" title="Rood"></button></div>
      <button class="btn ghost sm" id="lo" type="button" hidden>Uitloggen</button>
    </div>
    <nav class="nav" id="nav" aria-label="Hoofdmenu"></nav>
  </header>
  <main id="app"><div class="skel" aria-label="Laden"><i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i></div></main>
</div>
<script src="/course.js"></script>
<script src="/app.js"></script>
<script src="/pwa.js"></script>
</body>
</html>
""")
print("ok", {p.name: p.stat().st_size for p in out.iterdir()})
