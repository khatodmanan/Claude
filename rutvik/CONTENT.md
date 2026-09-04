# Content to fill in

Everything the site is waiting on, grouped by where you will find it. Each entry
names the file and what the placeholder currently reads.

Find them all at any time with:

```bash
grep -rn 'class="ph"' *.html
```

---

## 1 — From the incorporation and tax records

| Item | Appears in | Placeholder |
|---|---|---|
| CIN | all 5 pages (footer), `company.html` | `U00000XX0000PTC000000` |
| GSTIN | all 5 pages (footer), `company.html` | `00XXXXX0000X0XX` |
| IEC code | all 5 pages (footer), `company.html` | `0000000000` |
| Registered office address | all 5 pages (footer), `company.html`, `contact.html` | `Address line, city, state, PIN` |
| Year of incorporation | `index.html` facts strip | `20XX` |

## 2 — Contact details

| Item | Appears in | Notes |
|---|---|---|
| Sales contact — name, designation, direct mobile | `contact.html`, footers | A named person outperforms a generic inbox |
| Accounts contact — name, designation, direct mobile | `contact.html` | |
| WhatsApp number | every page (float button), `contact.html` form `data-whatsapp` | Digits only with country code, e.g. `919876543210` |
| Domain email addresses | footers, `contact.html` | `sales@` and `accounts@` are pre-written — set the mailbox up or change them |
| Working hours | `contact.html` | |

## 3 — Four numbers for the home page

These sit on the credentials rule directly under the hero and need to be true
and defensible — a buyer may ask you to substantiate them.

- Year established
- MT handled annually
- Number of sourcing origins
- Number of customers served

## 4 — Commercial terms

| Item | Appears in |
|---|---|
| Minimum order quantity | `products.html`, `company.html` |
| Indicative lead time by origin | `products.html`, `company.html` |
| Payment terms actually offered | `company.html` |
| Sourcing regions you will state publicly | `company.html` |
| Memberships held (Plexconcil, FIEO, chamber) with certificate numbers | `company.html` |
| Bankers — bank and branch name only, never an account number | `company.html` |

## 5 — The grade tables — `products.html`

The most important content on the site, and the thing competitors in this
bracket almost never publish.

For each polymer grade you supply regularly:

- Grade family name as you would quote it
- Type (metallocene LLDPE, LLDPE, LDPE, HDPE, EVA, POE …)
- Density in g/cm³
- MFI in g/10 min
- Comonomer (C4 butene / C6 hexene / C8 octene / VA % / —)
- Typical application

For each film:

- PET or BOPP
- Gauges stocked, in microns
- Surface and treatment options
- Typical application

Two rules:

1. **Verify every number against the producer datasheet.** The values currently
   in the table are typical industry figures used to show the structure — they
   are not Rutvik's data and must not go live unchecked.
2. **List only what you can supply.** A grade listed and then unavailable turns
   a warm enquiry into a lost buyer. A short honest table beats a long one.

## 6 — Photography → `assets/`

Six to ten images, used large and sparingly. Phone photographs in good daylight
are fine. Stock images are not — they are the single clearest signal of a
trading company that is not what it claims.

Worth having:

- Warehouse interior with stacked bags
- Container loading or a sealed container
- Jumbo bags on pallets
- Film reels
- One team or office photograph
- Bag close-up showing printing and seams

## 7 — Optional, but each one earns its place

- **Product catalogue PDF** — one page, the grade tables plus contact details.
  Buyers forward PDFs internally, which puts your name in front of people who
  never visit the site. Link it from `products.html`.
- **Producer authorisation letters** — if you hold written distributor
  authorisation for any principal, that changes what you may publish. Without
  it, do not display producer names, brands or logos anywhere on the site.
- **ISO or other certifications** — add to the registrations list in
  `company.html` with certificate numbers.

---

Once everything above is in, delete the `.ph` rule from `css/site.css` (it is
commented and easy to find) so no dotted underlines survive to production.
