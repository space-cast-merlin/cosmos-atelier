#!/usr/bin/env python3
"""Build magazine article pages for all season-1 episodes.

Metadata (title, kicker, summary, specs, accent, hero image) is read from
the EPISODES array in js/cosmos.js so articles and homepage never drift.
Article bodies come from content/s01eNN/S01ENN_*_Lesson_FA.md.
"""
import html
import json
import pathlib
import re
import subprocess

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://space-cast-merlin.github.io/cosmos-atelier"

DUMP_JS = """
const fs=require('fs');
let src=fs.readFileSync(process.argv[1],'utf8');
let img=src.match(/const IMG = \\{[\\s\\S]*?\\};/)[0].replace('const IMG','global.IMG');
let eps=src.match(/const EPISODES = \\[[\\s\\S]*?\\n  \\];/)[0].replace('const EPISODES','global.EPISODES');
eval(img); eval(eps);
console.log(JSON.stringify(global.EPISODES.map(e=>({id:e.id,order:e.order,accent:e.accent,rgb:e.rgb,img:e.img,titleFa:e.titleFa,kickerEn:e.kickerEn,summaryFa:e.summaryFa,specs:e.specs}))));
"""


def inline(text):
    text = html.escape(text)
    text = re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)",
                  r'<a href="\2" target="_blank" rel="noopener noreferrer">\1</a>', text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", text)
    text = re.sub(r"\$([^$]+)\$", r'<span dir="ltr">\1</span>', text)
    return text


def convert(md):
    md = md.replace("فا��له", "فاصله")
    lines = md.splitlines()
    body, toc = [], []
    i, sec, in_list = 0, 0, False
    while i < len(lines):
        line = lines[i].rstrip()
        i += 1
        if line.startswith("# "):
            continue
        if line.startswith("## ") or line.startswith("### "):
            if in_list:
                body.append("</ul>"); in_list = False
            level = 2 if line.startswith("## ") else 3
            title = line[level + 1:].strip()
            sec += 1
            sid = f"sec-{sec}"
            if level == 2:
                toc.append((sid, title))
            body.append(f'<h{level} id="{sid}">{inline(title)}</h{level}>')
            continue
        single = re.fullmatch(r"\$\$(.+)\$\$", line.strip())
        if single:
            if in_list:
                body.append("</ul>"); in_list = False
            body.append(f'<div class="formula" dir="ltr">{html.escape(single.group(1).strip())}</div>')
            continue
        if line.strip() == "$$":
            formula = []
            while i < len(lines) and lines[i].strip() != "$$":
                formula.append(lines[i].strip()); i += 1
            i += 1
            body.append(f'<div class="formula" dir="ltr">{html.escape(" ".join(formula))}</div>')
            continue
        if line.startswith("- "):
            if not in_list:
                body.append("<ul>"); in_list = True
            body.append(f"<li>{inline(line[2:])}</li>")
            continue
        if in_list:
            body.append("</ul>"); in_list = False
        if line.strip():
            body.append(f"<p>{inline(line)}</p>")
    if in_list:
        body.append("</ul>")
    return "\n".join(body), toc


def style_for(ep):
    shell = (ROOT / "episodes/s01e02.html").read_text(encoding="utf-8")
    css = re.search(r"<style>(.*?)</style>", shell, re.S).group(1)
    css = css.replace("--gold:#E0A358", f"--gold:{ep['accent']}")
    css = css.replace("--gold-rgb:224,163,88", f"--gold-rgb:{ep['rgb'].replace(' ', '')}")
    return css


FILM_E02 = """
<section class="film" id="film">
  <h2>فیلم قسمت دوم</h2>
  <video controls playsinline preload="metadata" poster="../assets/s01e02/Astronomy_S01E02_Thumb_FA.jpg" aria-label="پخش فیلم قسمت دوم، نسخهٔ فشردهٔ وب">
    <source src="https://github.com/space-cast-merlin/cosmos-atelier/releases/download/s01e02-videos/Astronomy_S01E02_Sun_FA.mp4" type="video/mp4" />
  </video>
  <div class="film-links">
    <a href="https://github.com/space-cast-merlin/cosmos-atelier/releases/download/s01e02-videos/Astronomy_S01E02_Sun_FA.mp4">نسخهٔ فشردهٔ وب (۳:۱۴) ↗</a>
    <a href="https://github.com/space-cast-merlin/cosmos-atelier/releases/download/s01e02-videos/Sun_S01E02_Documentary_FA.mp4">نسخهٔ مستند ↗</a>
    <a href="https://github.com/space-cast-merlin/cosmos-atelier/releases/download/s01e02-videos/Sun_S01E02_NatGeo_Ultimate_FA.mp4">نسخهٔ NatGeo ↗</a>
  </div>
</section>
"""


def build(ep, episodes):
    nn = f"{ep['order']:02d}"
    src = next((ROOT / f"content/s01e{nn}").glob(f"S01E{nn}_*_Lesson_FA.md"))
    md = src.read_text(encoding="utf-8")
    title = md.splitlines()[0].split("—", 1)[1].strip()
    article, toc = convert(md)
    toc_html = "\n".join(f'<a href="#{sid}">{html.escape(t)}</a>' for sid, t in toc)
    specs = "\n".join(
        f'  <div class="spec"><span>{html.escape(s["kFa"])}</span><strong>{html.escape(s["v"])}</strong></div>'
        for s in ep["specs"])
    img = ep["img"].replace("./", "../")
    img_abs = BASE + ep["img"].replace("./", "/")
    if ep["order"] == 2:
        film = FILM_E02
        film_meta = "فیلم: <b>۳ نسخه</b>"
    elif ep["order"] == 1:
        film = '<section class="film"><h2>فیلم قسمت</h2><p style="color:var(--soft)">قسمت ۱ ویدیو ندارد و قابل بازیابی نیست؛ مقالهٔ علمی کامل آن همین صفحه است.</p></section>'
        film_meta = "فیلم: <b>ندارد</b>"
    else:
        film = '<section class="film"><h2>فیلم قسمت</h2><p style="color:var(--soft)">فیلم این قسمت هنوز ساخته نشده است؛ مقالهٔ علمی کامل آن همین صفحه است و فیلم پس از ساخت در همین جایگاه می‌نشیند.</p></section>'
        film_meta = "فیلم: <b>در راه</b>"
    if ep["order"] < 8:
        nxt = episodes[ep["order"]]
        next_html = f"""<div><p>قسمت بعدی · فصل ۱، قسمت {nxt['order']} از ۸</p><h3>{html.escape(nxt['titleFa'])}</h3><p>{html.escape(nxt['summaryFa'])}</p></div>
  <a href="s01e{nxt['order']:02d}.html">مقالهٔ قسمت بعدی</a>"""
    else:
        next_html = """<div><p>پس از مرز منظومهٔ شمسی</p><h3>کهکشان راه شیری</h3><p>از ابر اورت بیرون بزنید و ساختار مارپیچی خانهٔ بزرگ‌تر ما را در شبیه‌ساز زنده ببینید.</p></div>
  <a href="../milky-way.html">ورود به کهکشان راه شیری</a>"""
    page = f"""<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>{html.escape(title)} | آتلیه کیهان — فصل ۱، قسمت {ep['order']}</title>
<meta name="description" content="{html.escape(ep['summaryFa'])}" />
<meta name="theme-color" content="#07080B" />
<link rel="canonical" href="{BASE}/episodes/s01e{nn}.html" />
<meta property="og:type" content="article" />
<meta property="og:title" content="{html.escape(title)} | آتلیه کیهان" />
<meta property="og:description" content="{html.escape(ep['summaryFa'])}" />
<meta property="og:url" content="{BASE}/episodes/s01e{nn}.html" />
<meta property="og:image" content="{img_abs}" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='28' fill='%2307080B'/%3E%3Ccircle cx='32' cy='32' r='10' fill='%23E0A358'/%3E%3Cellipse cx='32' cy='32' rx='26' ry='9' fill='none' stroke='%23F2EDE4' stroke-width='3' transform='rotate(-18 32 32)'/%3E%3C/svg%3E" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=DM+Mono:wght@400;500&family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Vazirmatn:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
<style>{style_for(ep)}</style>
</head>
<body>
<div id="progress"></div>
<header class="top">
  <a class="brand" href="../index.html">آتلیه کیهان<small>COSMOS ATELIER</small></a>
  <nav>
    <a href="../index.html#observatory">رصدخانه</a>
    <a href="../index.html#gallery">قسمت‌ها</a>
    <a href="../milky-way.html">کهکشان راه شیری</a>
    <a href="../index.html#archive">بایگانی فصل اول</a>
  </nav>
</header>

<section class="hero">
  <img class="bg" src="{img}" alt="{html.escape(ep['titleFa'])}" />
  <div class="hero-in">
    <p class="kicker">{html.escape(ep['kickerEn'])}</p>
    <h1>{html.escape(title)}</h1>
    <p class="lede">{html.escape(ep['summaryFa'])}</p>
    <div class="meta"><span>فصل <b>۱</b> · قسمت <b>{ep['order']} از ۸</b></span><span>منابع: <b>NASA · ESA · JPL</b></span><span>{film_meta}</span></div>
  </div>
</section>

<section class="specs" aria-label="مشخصات علمی">
{specs}
</section>

<div class="layout">
  <aside class="toc"><p>در این مقاله</p>{toc_html}</aside>
  <article>
{article}
  </article>
</div>
{film}
<section class="next">
  {next_html}
</section>

<footer>
  <span>آتلیه کیهان · COSMOS ATELIER — مجلهٔ مستند نجوم</span>
  <span>منابع علمی: NASA · ESA · NASA JPL</span>
</footer>
<script>
(function(){{var bar=document.getElementById('progress');function onScroll(){{var h=document.documentElement;var max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?(h.scrollTop/max)*100:0)+'%'}}addEventListener('scroll',onScroll,{{passive:true}});onScroll();}})();
</script>
</body>
</html>
"""
    out = ROOT / f"episodes/s01e{nn}.html"
    out.write_text(page, encoding="utf-8")
    print(f"wrote {out.name} {len(page.encode())} bytes, {len(toc)} sections, {len(md.split())} words")


def main():
    raw = subprocess.run(["node", "-e", DUMP_JS, str(ROOT / "js/cosmos.js")],
                         capture_output=True, text=True, check=True).stdout
    episodes = json.loads(raw)
    for ep in episodes:
        build(ep, episodes)


if __name__ == "__main__":
    main()
