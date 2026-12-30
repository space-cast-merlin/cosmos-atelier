#!/usr/bin/env python3
"""Build the magazine article page for S01E02 from its lesson markdown.

Template for the remaining season-1 episodes: same shell, new lesson file.
"""
import html
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "content/s01e02/S01E02_Sun_Lesson_FA.md"
OUT = ROOT / "episodes/s01e02.html"


def inline(text: str) -> str:
    text = html.escape(text)
    text = re.sub(r"\[([^\]]+)\]\((https?://[^)]+)\)",
                  r'<a href="\2" target="_blank" rel="noopener noreferrer">\1</a>', text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", text)
    return text


def convert(md: str):
    md = md.replace("فا��له", "فاصله")
    lines = md.splitlines()
    body, toc = [], []
    i, sec = 0, 0
    in_list = False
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
            body.append(f'<div class="formula" dir="ltr">{" ".join(formula)}</div>')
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


def main():
    article, toc = convert(SRC.read_text(encoding="utf-8"))
    toc_html = "\n".join(f'<a href="#{sid}">{html.escape(t)}</a>' for sid, t in toc)
    page = f"""<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>خورشید: راکتور هسته‌ای آسمان | آتلیه کیهان — فصل ۱، قسمت ۲</title>
<meta name="description" content="مقالهٔ علمی کامل قسمت ۲ آتلیه کیهان: هم‌جوشی هسته‌ای، ولگردی تصادفی فوتون، وارونگی دمای تاج خورشید و کاوشگر پارکر — با منابع اولیهٔ NASA و ESA و هر سه نسخهٔ فیلم قسمت." />
<meta name="theme-color" content="#07080B" />
<link rel="canonical" href="https://space-cast-merlin.github.io/cosmos-atelier/episodes/s01e02.html" />
<meta property="og:type" content="article" />
<meta property="og:title" content="خورشید: راکتور هسته‌ای آسمان | آتلیه کیهان" />
<meta property="og:description" content="نوری که امروز روی پوست شما می‌نشیند، صدها هزار سال پیش در قلب خورشید متولد شده است." />
<meta property="og:url" content="https://space-cast-merlin.github.io/cosmos-atelier/episodes/s01e02.html" />
<meta property="og:image" content="https://space-cast-merlin.github.io/cosmos-atelier/images/s01e02_sun_corona.jpg" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ccircle cx='32' cy='32' r='28' fill='%2307080B'/%3E%3Ccircle cx='32' cy='32' r='10' fill='%23E0A358'/%3E%3Cellipse cx='32' cy='32' rx='26' ry='9' fill='none' stroke='%23F2EDE4' stroke-width='3' transform='rotate(-18 32 32)'/%3E%3C/svg%3E" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=DM+Mono:wght@400;500&family=Noto+Naskh+Arabic:wght@400;500;600;700&family=Vazirmatn:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
<style>
:root{{--bg:#07080B;--bg2:#0D0F15;--ink:#F2EDE4;--soft:rgba(242,237,228,.78);--muted:rgba(242,237,228,.55);--line:rgba(242,237,228,.13);--gold:#E0A358;--gold-rgb:224,163,88;--serif:'Noto Naskh Arabic',Georgia,serif;--sans:'Vazirmatn',system-ui,sans-serif;--mono:'DM Mono',ui-monospace,monospace;--ease:cubic-bezier(.22,1,.36,1)}}
*{{box-sizing:border-box}}html{{scroll-behavior:smooth}}body{{margin:0;background:var(--bg);color:var(--ink);font-family:var(--sans);line-height:2}}
::selection{{background:rgba(var(--gold-rgb),.35)}}
#progress{{position:fixed;top:0;right:0;height:3px;width:0;background:linear-gradient(90deg,var(--gold),#F5D9A8);z-index:60}}
header.top{{position:fixed;top:0;inset-inline:0;z-index:50;display:flex;align-items:center;gap:1rem;padding:.8rem clamp(1rem,4vw,2.5rem);background:linear-gradient(rgba(7,8,11,.82),rgba(7,8,11,0));backdrop-filter:blur(6px)}}
.brand{{color:var(--ink);text-decoration:none;font-family:var(--serif);font-size:1.15rem}}
.brand small{{display:block;font-family:var(--mono);font-size:.58rem;letter-spacing:.16em;color:var(--muted)}}
.top nav{{margin-inline-start:auto;display:flex;gap:.4rem;flex-wrap:wrap}}
.top nav a{{color:var(--soft);text-decoration:none;font-size:.88rem;padding:.35rem .85rem;border:1px solid var(--line);border-radius:999px;transition:all .25s var(--ease)}}
.top nav a:hover{{color:var(--ink);border-color:rgba(var(--gold-rgb),.6)}}
.hero{{position:relative;min-height:92svh;display:flex;align-items:flex-end;overflow:hidden}}
.hero img.bg{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:saturate(1.05)}}
.hero::after{{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,8,11,.25),rgba(7,8,11,.08) 40%,rgba(7,8,11,.94) 88%)}}
.hero-in{{position:relative;z-index:2;max-width:1180px;margin:0 auto;padding:8rem clamp(1.2rem,5vw,3rem) 4.5rem;width:100%}}
.kicker{{font-family:var(--mono);letter-spacing:.14em;font-size:.78rem;color:var(--gold)}}
h1{{font-family:var(--serif);font-weight:700;font-size:clamp(2.4rem,7vw,5.2rem);line-height:1.25;margin:.6rem 0 1rem;max-width:14ch}}
.lede{{font-size:clamp(1.05rem,2.4vw,1.35rem);color:var(--soft);max-width:46rem;line-height:2.1}}
.meta{{display:flex;gap:1.4rem;flex-wrap:wrap;margin-top:1.6rem;font-family:var(--mono);font-size:.8rem;color:var(--muted)}}
.meta b{{color:var(--gold);font-weight:500}}
.specs{{max-width:1180px;margin:0 auto;padding:0 clamp(1.2rem,5vw,3rem);display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));border-block:1px solid var(--line)}}
.spec{{padding:1.2rem .8rem;text-align:center}}
.spec span{{display:block;font-size:.8rem;color:var(--muted)}}
.spec strong{{font-family:var(--mono);font-weight:500;color:var(--gold);font-size:1.05rem}}
.layout{{max-width:1180px;margin:0 auto;padding:3.5rem clamp(1.2rem,5vw,3rem) 2rem;display:grid;grid-template-columns:220px minmax(0,1fr);gap:3.5rem}}
aside.toc{{position:sticky;top:6rem;align-self:start;display:flex;flex-direction:column;gap:.2rem}}
aside.toc p{{font-family:var(--mono);font-size:.7rem;letter-spacing:.14em;color:var(--muted);margin:0 0 .6rem}}
aside.toc a{{color:var(--soft);text-decoration:none;padding:.35rem .7rem;border-inline-start:2px solid var(--line);font-size:.92rem;transition:all .25s var(--ease)}}
aside.toc a:hover{{color:var(--gold);border-color:var(--gold)}}
article{{max-width:44rem;font-size:1.08rem}}
article p{{color:var(--soft);margin:0 0 1.5rem}}
article p:first-of-type{{font-size:1.22rem;color:var(--ink)}}
article h2{{font-family:var(--serif);font-size:clamp(1.7rem,4vw,2.4rem);line-height:1.5;margin:3.2rem 0 1.2rem;scroll-margin-top:6rem}}
article h2::before{{content:"";display:block;width:3.2rem;height:2px;background:var(--gold);margin-bottom:1rem}}
article h3{{font-family:var(--serif);font-size:1.35rem;margin:2.4rem 0 1rem}}
article strong{{color:var(--ink)}}
article a{{color:var(--gold);text-decoration-color:rgba(var(--gold-rgb),.45);text-underline-offset:4px}}
article ul{{padding-inline-start:1.2rem;color:var(--soft)}}
article li{{margin-bottom:1rem}}
.formula{{direction:ltr;text-align:center;font-family:'Cormorant Garamond',Georgia,serif;font-size:2rem;color:var(--gold);padding:1.6rem;border:1px solid var(--line);border-radius:18px;background:var(--bg2);margin:2rem 0}}
.film{{max-width:1180px;margin:2rem auto;padding:0 clamp(1.2rem,5vw,3rem)}}
.film h2{{font-family:var(--serif);font-size:clamp(1.7rem,4vw,2.4rem)}}
.film video{{width:100%;aspect-ratio:16/9;background:#000;border-radius:20px;border:1px solid var(--line)}}
.film-links{{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem}}
.film-links a{{color:var(--ink);text-decoration:none;border:1px solid var(--line);border-radius:999px;padding:.45rem 1.1rem;transition:all .25s var(--ease)}}
.film-links a:hover{{border-color:rgba(var(--gold-rgb),.7);color:var(--gold)}}
.next{{max-width:1180px;margin:4rem auto 0;padding:3rem clamp(1.2rem,5vw,3rem);border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:2rem;flex-wrap:wrap;align-items:center}}
.next p{{color:var(--muted);margin:0}}
.next h3{{font-family:var(--serif);font-size:1.8rem;margin:.3rem 0}}
.next a{{color:var(--gold);text-decoration:none;border:1px solid rgba(var(--gold-rgb),.55);border-radius:999px;padding:.6rem 1.4rem}}
footer{{padding:2.5rem clamp(1.2rem,5vw,3rem);border-top:1px solid var(--line);color:var(--muted);display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;font-size:.9rem}}
@media(max-width:820px){{.layout{{grid-template-columns:1fr}}aside.toc{{position:static;flex-direction:row;flex-wrap:wrap}}aside.toc p{{width:100%}}}}
@media(prefers-reduced-motion:reduce){{html{{scroll-behavior:auto}}*{{transition:none!important}}}}
</style>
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
  <img class="bg" src="../images/s01e02_sun_corona.jpg" alt="تاج خورشید" />
  <div class="hero-in">
    <p class="kicker">SEASON 01 · EPISODE 02 · STELLAR ENGINE</p>
    <h1>خورشید: راکتور هسته‌ای آسمان</h1>
    <p class="lede">نوری که امروز صبح روی پوست شما نشست، صدها هزار سال پیش در قلب خورشید متولد شده است. این مقالهٔ علمی کامل قسمت دوم است؛ از هم‌جوشی هسته‌ای تا کاوشگری که از میان تاج خورشید گذشت.</p>
    <div class="meta"><span>فصل <b>۱</b> · قسمت <b>۲ از ۸</b></span><span>منابع: <b>NASA · ESA</b></span><span>فیلم: <b>۳ نسخه</b></span></div>
  </div>
</section>

<section class="specs" aria-label="مشخصات خورشید">
  <div class="spec"><span>ردهٔ طیفی</span><strong>G2V</strong></div>
  <div class="spec"><span>دمای هسته</span><strong>1.57×10⁷ K</strong></div>
  <div class="spec"><span>دمای فتوسفر</span><strong>5,778 K</strong></div>
  <div class="spec"><span>توان تابشی</span><strong>3.828×10²⁶ W</strong></div>
  <div class="spec"><span>جرم</span><strong>1.989×10³⁰ kg</strong></div>
  <div class="spec"><span>سفر نور تا زمین</span><strong>08m 19s</strong></div>
</section>

<div class="layout">
  <aside class="toc"><p>در این مقاله</p>{toc_html}</aside>
  <article>
{article}
  </article>
</div>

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

<section class="next">
  <div><p>قسمت بعدی · فصل ۱، قسمت ۳ از ۸</p><h3>ماه و جزرومد</h3><p>گرانش آرام ماه چطور اقیانوس‌های زمین را به رقص درمی‌آورد و طول شبانه‌روز را تغییر می‌دهد.</p></div>
  <a href="../index.html#gallery">بازگشت به قسمت‌ها</a>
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
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(page, encoding="utf-8")
    print(f"wrote {OUT} {len(page.encode())} bytes, {len(toc)} sections")


if __name__ == "__main__":
    main()
