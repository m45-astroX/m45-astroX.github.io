"""Build tweet.html and tweet/*.html from tweet/*.md (UTF-8)."""
from pathlib import Path
from datetime import date
from html import escape
from html.parser import HTMLParser
import re
import xml.etree.ElementTree as ET
from urllib.parse import quote
import mistune

ROOT = Path(__file__).resolve().parent
DIR = ROOT / 'tweet'
SITE = 'https://m45-astrox.github.io/'
md = mistune.create_markdown(escape=False, plugins=['table', 'strikethrough'])

class PlainText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
    def handle_data(self, data):
        self.parts.append(data)
    def handle_starttag(self, tag, attrs):
        if tag in {'p','br','li','h1','h2','h3','h4','blockquote'}:
            self.parts.append(' ')

def excerpt(rendered):
    parser = PlainText()
    parser.feed(rendered)
    text = ' '.join(''.join(parser.parts).split())
    return text[:180] + ('…' if len(text) > 180 else '')

def page(title, main, prefix='', description='天体写真や天体観測についてのツイート。'):
    home = (ROOT / 'index.html').read_text(encoding='utf-8')
    header = re.search(r'<header\b.*?</header>', home, re.S).group()
    footer = re.search(r'<footer\b.*?</footer>', home, re.S).group()
    header = re.sub(r'\s+aria-current="[^"]*"', '', header)
    header = header.replace('href="tweet.html"', 'href="tweet.html" aria-current="'+('true' if prefix else 'page')+'"')
    header = re.sub(r'href="(?!https?:|mailto:|#|/)([^"]+)"', lambda m: 'href="'+prefix+m[1]+'"', header)
    body_class = "tweet-body" if prefix else "tweet-body tweet-index-body"
    return f'''<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b1020">
  <meta name="description" content="{escape(description, quote=True)}">
  <title>{escape(title)} | 青木悠馬</title>
  <link rel="stylesheet" href="{prefix}assets/style.css">
</head>
<body class="{body_class}">
  <a class="skip-link" href="#main">本文へ移動</a>
  {header}
  {main}
  {footer}
  <script src="{prefix}assets/script.js"></script>
</body>
</html>
'''

def read_post(path):
    raw = path.read_text(encoding='utf-8-sig')
    match = re.match(r'\A---\s*\n(.*?)\n---[ \t]*\n(.*)\Z', raw, re.S)
    if not match:
        raise ValueError(f'{path.name}: 冒頭に title と date を指定してください')
    meta = dict(line.split(':', 1) for line in match[1].splitlines() if ':' in line)
    meta = {k.strip(): v.strip() for k,v in meta.items()}
    day = date.fromisoformat(meta['date'])
    title = meta['title']
    if not title or not match[2].strip():
        raise ValueError(f'{path.name}: タイトルまたは本文が空です')
    body = md(match[2].strip())
    return dict(title=title, day=day, body=body, summary=excerpt(body), path=path, url=quote(path.stem)+'.html')

def stamp(post):
    return f'<time class="tweet-date" datetime="{post["day"].isoformat()}">{post["day"]:%Y.%m.%d}</time>'

def build():
    posts = sorted((read_post(p) for p in DIR.glob('*.md')), key=lambda p:(p['day'],p['path'].name), reverse=True)
    cards = []
    for p in posts:
        title, summary, url = escape(p['title']), escape(p['summary']), p['url']
        cards.append(f'''<article class="tweet-card">
          {stamp(p)}
          <h2><a href="tweet/{url}">{title}</a></h2>
          <p class="tweet-excerpt">{summary}</p>
          <a class="tweet-more" href="tweet/{url}" aria-label="{title}を読む">Read more <span aria-hidden="true">→</span></a>
        </article>''')
        article = f'''<main id="main" class="tweet-main">
      <article class="tweet-article wrap">
        <a class="tweet-back" href="../tweet.html">← ツイート一覧</a>
        <header class="tweet-article-heading">{stamp(p)}<h1>{title}</h1></header>
        <div class="tweet-markdown">{p['body']}</div>
        <a class="tweet-back tweet-back-bottom" href="../tweet.html">← ツイート一覧に戻る</a>
      </article>
    </main>'''
        p['path'].with_suffix('.html').write_text(page(p['title'],article,'../',p['summary']),encoding='utf-8')
    listing = f'''<main id="main" class="tweet-main tweet-list-main">
      <section class="hero inner-hero" aria-labelledby="tweet-title">
        <canvas class="nightscape" data-nightscape aria-hidden="true"></canvas>
        <div class="hero-inner wrap"><h1 id="tweet-title">ツイート</h1></div>
      </section>
      <section class="wrap tweet-index" aria-labelledby="tweet-title">
        <div class="tweet-heading"><p>天体写真や天体観測についてのツイート。</p></div>
        <div class="tweet-grid">{''.join(cards)}</div>
      </section>
    </main>'''
    (ROOT/'tweet.html').write_text(page('ツイート',listing), encoding='utf-8')
    sitemap = ROOT/'sitemap.xml'
    if sitemap.exists():
        ns='http://www.sitemaps.org/schemas/sitemap/0.9'
        ET.register_namespace('',ns)
        tree=ET.parse(sitemap); root=tree.getroot()
        for node in list(root):
            loc=node.find(f'{{{ns}}}loc')
            if loc is not None and (loc.text or '').startswith(SITE+'tweet/'):
                root.remove(node)
        existing={n.text for n in root.iter(f'{{{ns}}}loc')}
        for url in [SITE+'tweet.html']+[SITE+'tweet/'+p['url'] for p in posts]:
            if url not in existing:
                node=ET.SubElement(root,f'{{{ns}}}url'); ET.SubElement(node,f'{{{ns}}}loc').text=url
        ET.indent(tree,space='\t'); tree.write(sitemap,encoding='utf-8',xml_declaration=True)
    print(f'{len(posts)} posts generated.')

if __name__=='__main__':
    build()
