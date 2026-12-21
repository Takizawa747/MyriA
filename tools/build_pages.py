#!/usr/bin/env python3
"""Builds web/myria/terms/index.html and web/myria/privacy/index.html from docs/*/<lang>.md.

Only the small Markdown subset used in docs/ is supported: headings, paragraphs,
bullet lists, **bold**, `code` and bare https links.
"""
import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LANGS = [("en", "English"), ("az", "Azərbaycanca"), ("tr", "Türkçe"), ("ru", "Русский")]
TITLES = {"terms": "Terms of Service", "privacy": "Privacy Policy"}


def inline(text: str) -> str:
    t = html.escape(text, quote=False)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)
    t = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\"'>])(https://[^\s<)]+[^\s<).,])", r'<a href="\1">\1</a>', t)
    return t


def md_to_html(md: str) -> str:
    out, para, items = [], [], []

    def flush():
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>")
            para.clear()
        if items:
            out.append("<ul>" + "".join(f"<li>{inline(i)}</li>" for i in items) + "</ul>")
            items.clear()

    for line in md.splitlines():
        s = line.strip()
        if not s:
            flush()
        elif s.startswith("#"):
            flush()
            level = min(len(s) - len(s.lstrip("#")) + 1, 4)
            out.append(f"<h{level}>{inline(s.lstrip('#').strip())}</h{level}>")
        elif s.startswith("- "):
            if para:
                flush()
            items.append(s[2:])
        else:
            if items:
                flush()
            para.append(s)
    flush()
    return "\n".join(out)


PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · Myric Authenticator</title>
<meta name="theme-color" content="#0c0a16">
<link rel="icon" href="../icon.png">
<link rel="stylesheet" href="../style.css">
</head>
<body>
<header class="nav">
  <div class="wrap">
    <a class="brand" href="../"><img src="../icon.png" alt=""> Myric Authenticator</a>
    <nav class="nav-links"><a href="../#features">Features</a><a href="../#privacy">Privacy</a><a href="../#security">Security</a><a href="../#faq">FAQ</a></nav>
  </div>
</header>
<main class="doc">
<nav class="langs">{nav}</nav>
{sections}
</main>
<footer>
  <div class="wrap">
    <span>© 2026 Myric</span>
    <nav><a href="../terms/">Terms of Service</a><a href="../privacy/">Privacy Policy</a><a href="https://github.com/Takizawa747/MyriA">GitHub</a></nav>
  </div>
</footer>
</body>
</html>
"""


def build(kind: str) -> None:
    nav = " ".join(f'<a href="#{code}">{name}</a>' for code, name in LANGS)
    sections = []
    for code, _ in LANGS:
        md = (ROOT / "docs" / kind / f"{code}.md").read_text(encoding="utf-8")
        sections.append(f'<section id="{code}" lang="{code}">\n{md_to_html(md)}\n</section>')
    target = ROOT / "web" / "myria" / kind / "index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(PAGE.format(title=TITLES[kind], nav=nav, sections="\n".join(sections)), encoding="utf-8")
    print("wrote", target.relative_to(ROOT))


if __name__ == "__main__":
    for kind in TITLES:
        build(kind)
