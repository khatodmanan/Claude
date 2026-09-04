#!/usr/bin/env python3
"""Build a single-file, clickable preview of the Rutvik site.

The site itself is five ordinary HTML files. This script stitches them into one
document with hash routing so the whole thing can be shared as a single link.
Preview only — it is not what gets deployed.

    python3 tools/build-preview.py

Writes rutvik/preview.html
"""

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "rutvik"
OUT = ROOT / "preview.html"

PAGES = [
    ("home", "index.html"),
    ("products", "products.html"),
    ("applications", "applications.html"),
    ("company", "company.html"),
    ("contact", "contact.html"),
]
FILE_TO_SLUG = {f: s for s, f in PAGES}


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def block(html, tag, attrs=""):
    """Return the inner HTML of the first <tag attrs ...> ... </tag>."""
    open_re = re.compile(r"<%s\b[^>]*%s[^>]*>" % (tag, re.escape(attrs)))
    m = open_re.search(html)
    if not m:
        raise SystemExit("missing <%s %s>" % (tag, attrs))
    end = html.index("</%s>" % tag, m.end())
    return html[m.end():end]


def relink(html):
    """Rewrite page-to-page links into hash routes."""
    def sub(m):
        target, frag = m.group(1), m.group(2) or ""
        slug = FILE_TO_SLUG.get(target)
        if not slug:
            return m.group(0)
        frag = frag.lstrip("#")
        return 'href="#%s%s"' % (slug, "/" + frag if frag else "")

    html = re.sub(r'href="([a-z]+\.html)(#[\w-]+)?"', sub, html)
    # In-page anchors that stay on the contact page.
    html = html.replace('href="#enquiry"', 'href="#contact/enquiry"')
    return html


# ---------------------------------------------------------------- assemble --
index = read("index.html")
css = (ROOT / "css" / "site.css").read_text(encoding="utf-8")

header = relink(block(index, "header", 'class="site-head"'))
footer = relink(block(index, "footer", 'class="site-foot"'))

views = []
for slug, filename in PAGES:
    main = relink(block(read(filename), "main", 'id="main"'))
    views.append(
        '<div class="pageview" id="v-%s" data-view="%s"%s>\n%s\n</div>'
        % (slug, slug, "" if slug == "home" else " hidden", main)
    )

preview_css = """
/* preview shell — not part of the deployed site */
.pageview[hidden]{ display:none !important }
.pv-flag{
  background:var(--ink); color:var(--paper);
  font-family:var(--f-mono); font-size:10.5px; letter-spacing:.1em;
  text-transform:uppercase; text-align:center; padding:7px 16px;
}
"""

doc = f"""<title>Rutvik International Website</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap">
<style>
{css}
{preview_css}
</style>

<p class="pv-flag">Preview build &mdash; five pages in one file. Values shown dotted are awaiting real content.</p>

<header class="site-head">{header}</header>

<main id="main">
{chr(10).join(views)}
</main>

<footer class="site-foot">{footer}</footer>

<a class="wa" href="#contact/enquiry">WhatsApp enquiry</a>

<script>
(function () {{
  'use strict';

  var views = document.querySelectorAll('.pageview');
  var navLinks = document.querySelectorAll('.nav a');

  function route() {{
    var raw = (location.hash || '#home').slice(1);
    var parts = raw.split('/');
    var slug = parts[0] || 'home';
    var frag = parts[1];

    var found = false;
    Array.prototype.forEach.call(views, function (v) {{
      var match = v.getAttribute('data-view') === slug;
      v.hidden = !match;
      if (match) found = true;
    }});
    if (!found) {{
      document.getElementById('v-home').hidden = false;
      slug = 'home';
    }}

    Array.prototype.forEach.call(navLinks, function (a) {{
      var href = a.getAttribute('href') || '';
      if (href.slice(1).split('/')[0] === slug) {{
        a.setAttribute('aria-current', 'page');
      }} else {{
        a.removeAttribute('aria-current');
      }}
    }});

    var target = frag && document.getElementById(frag);
    if (target) {{
      target.scrollIntoView({{ behavior: 'auto', block: 'start' }});
    }} else {{
      window.scrollTo(0, 0);
    }}
  }}

  window.addEventListener('hashchange', route);
  route();

  // Mobile menu, same behaviour as the real site.
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {{
    burger.addEventListener('click', function () {{
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }});
    nav.addEventListener('click', function (e) {{
      if (e.target.tagName === 'A') {{
        nav.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      }}
    }});
  }}

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  // The enquiry form is inert in the preview.
  var form = document.getElementById('enquiry');
  if (form) {{
    form.addEventListener('submit', function (e) {{
      e.preventDefault();
      var sent = document.getElementById('sent');
      if (sent) {{
        sent.textContent = 'Preview build \\u2014 on the live site this opens WhatsApp with the enquiry composed.';
        sent.hidden = false;
      }}
    }});
  }}
}})();
</script>
"""

OUT.write_text(doc, encoding="utf-8")
print("wrote %s (%d KB)" % (OUT, len(doc) // 1024))
