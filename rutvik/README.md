# Rutvik International — website

Five-page static site. Plain HTML and CSS, one small JS file, no build step and
no dependencies. Open `index.html` in a browser and it works.

```
rutvik/
├── index.html          Home
├── products.html       Grade tables, packing & shipment
├── applications.html   Ten application groups with grade families
├── company.html        What we do, terms of business, registrations
├── contact.html        Enquiry form and contacts
├── css/site.css        Everything — design tokens at the top
├── js/site.js          Mobile menu, footer year, form handling
├── favicon.svg
├── assets/             Photographs go here
└── CONTENT.md          Everything still to be filled in
```

## Before it goes live

The site is complete; the content is not. Every value awaiting real
information is marked `class="ph"` and renders greyed with a dotted underline.

```bash
grep -rn 'class="ph"' *.html     # find every fill-in
```

`CONTENT.md` lists them grouped by what you need to look up. Work through that
first — then delete the `.ph` rule from `css/site.css`.

Two items need care rather than typing:

- **Grade tables (`products.html`).** The rows are the correct structure with
  typical industry values. Replace them with grades Rutvik actually supplies and
  verify every density and MFI figure against the producer datasheet.
- **Producer names and logos.** Do not display SABIC, Borouge, ExxonMobil, Dow
  or any other principal's name or mark without written distributor
  authorisation. Naming sourcing *regions* is safe; badging *principals* is not.

## Wiring up the enquiry form

`contact.html` has the form; pick one delivery route.

**Netlify Forms** — add `netlify` to the `<form>` tag, leave `action` empty.
Submissions appear in the Netlify dashboard.

**Formspree** — set `action="https://formspree.io/f/XXXXXXXX"` on the form.

**Neither** — leave `action` empty and set `data-whatsapp` to the real number
(country code, digits only). On submit the form validates, composes the whole
enquiry as a message and opens WhatsApp. This is the default and it works out
of the box once the number is real.

Replace `910000000000` everywhere — the form's `data-whatsapp`, the floating
WhatsApp button on each page, and the `tel:` links.

## Deploying

Any static host. Cloudflare Pages or Netlify, free tier, SSL included:

1. Push this repo.
2. Create a project pointing at it, build command empty, **output directory
   `rutvik`**.
3. Add the domain and follow the DNS instructions.

For a bare-metal host, upload the contents of `rutvik/` to the web root.

## Also worth doing at launch

- Email on the domain (Google Workspace or Zoho). A Gmail address on a
  container-scale enquiry undoes the rest of the site.
- Google Business Profile at the registered address, and a LinkedIn company page.
- A one-page product catalogue PDF — buyers forward PDFs internally.
- Analytics (Plausible or GA4). Track enquiries, not pageviews.

## Design system

Set in `css/site.css`, tokens at the top of the file.

| | |
|---|---|
| Accent | Resin green `#0E5A4C` — the only accent, no gradients |
| Ground | Paper `#EFF1ED`, ink `#131816` |
| Headings | Archivo 600/700, tight tracking |
| Body | Newsreader |
| Data | IBM Plex Mono — grades, specs, codes, labels |

Committed to a single light palette by design. Photography is meant to be used
large and sparingly — six to ten real images in `assets/`. If a good photograph
does not exist, use none; stock imagery costs more credibility than it adds.
