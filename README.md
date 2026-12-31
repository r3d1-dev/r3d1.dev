# R3D1 site (Hugo)

## Run and build

Needs Hugo 0.146 or newer (built with 0.173.2; the standard edition is enough).

```bash
hugo server
```

```bash
hugo --gc --minify
```

The build goes to `public/`. Run both in the project folder, where
`hugo.toml` is.

**The build command fails at the moment, on purpose.** RGB Shades uses
temporary photos that are not R3D1's own, and they are allowed in the local
preview only. See "Temporary photos" below.

## Repository

The git repository is the project folder, and the project folder is the
site: Hugo's own folders (`content/`, `layouts/`, `assets/`, `static/`) and
`hugo.toml` sit at its top. `.gitignore` keeps four things out:

- `misc/`: the briefs, the design files, the logo sources and the to-do
  list. They stay on the computer they were made on, and git keeps no
  history or copy of them;
- the build output (`public/`) and Hugo's image cache (`resources/_gen/`),
  which every build makes again;
- editor and system files (`.idea/`, `.claude/`, `.DS_Store`);
- temporary photos: any file under `content/` whose name starts with
  `temporary-`. See "Temporary photos" below.

So a copy made from the repository has everything the site needs except the
temporary photos. It previews with a "no photo yet" placeholder in each
photo's place, and its build command stops for the same reason as here.

## Domain

The site's address is one line in `hugo.toml`:

```toml
baseURL = 'https://r3d1.dev/'
```

Every full address the site prints is built from it: canonical links, share
tags, `sitemap.xml`, `robots.txt`, structured data and the address in the
footer. Links between pages are relative and do not carry the domain at all.
To move to another domain, change that line and build again.

The contact address is the second place a domain appears. It is set in the
same file, as `email` under `[params.contact]`, and pages print it with the
`{{< email >}}` shortcode. Change it only if the mailbox moves too.

To build for another address once, without editing the file (a staging copy,
for example):

```bash
hugo --gc --minify --baseURL https://staging.example.org/
```

The address must be the root of a domain or subdomain. Serving the site from
a sub-folder (`example.org/site/`) has not been set up.

In `misc/` the domain is written by hand, and a change would not reach it:
the briefs, the logo files and text drawn in the Pencil design.

## Where things are

| Path | What it holds |
| --- | --- |
| `hugo.toml` | Site address (domain), contact address, site title, header menu, share picture, studio logo, footer storefronts, GitHub link, the footer's Documentation link and the Google Analytics ID |
| `content/_index.md` | Homepage copy: hero and philosophy |
| `content/products/rgb-shades/index.md` | Everything on the product page, as front matter |
| `content/about.md` | About page |
| `content/privacy.md` | Privacy page: what the site collects, and the visitor's analytics choice |
| `content/docs/_index.md` | Documentation index with the planned guides. A draft for now: see "Drafts" |
| `layouts/home.html` | Homepage |
| `layouts/products/page.html` | Product page template, reused by every product |
| `layouts/page.html`, `layouts/docs/section.html` | Text pages and the documentation index |
| `layouts/_partials/` | Components, named after the design's Components sheet |
| `layouts/_partials/head.html` | Title, description, canonical URL and share tags for every page |
| `layouts/_partials/head/structured-data.html` | Structured data (JSON-LD) built from the front matter |
| `layouts/robots.txt` | `robots.txt`, with the sitemap address |
| `layouts/_shortcodes/email.html` | The contact address as a mail link, for use in Markdown: `{{< email >}}` |
| `layouts/_shortcodes/consent-button.html` | A button that opens the analytics banner again, for the Privacy page: `{{< consent-button >}}` |
| `layouts/_shortcodes/notify-form-text.html` | Text on the Privacy page that shows only while the "Notify me" form is switched on, or with `off` only while it is not |
| `layouts/_partials/consent.html` | The analytics consent banner |
| `layouts/_markup/render-link.html` | Links written in Markdown; links to other sites get `rel="noopener external"` |
| `assets/css/tokens.css` | Design tokens, same names as the Pencil variables. `--container-max` (1920px) caps the layout width |
| `assets/css/components.css`, `sections.css` | Component and page-section styles |
| `assets/js/nav.js`, `lightbox.js`, `analytics.js` | The phone menu, the photo viewer on product pages, and analytics with its consent banner |
| `static/fonts/` | Self-hosted Space Grotesk and JetBrains Mono (OFL-1.1) |
| `static/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | The browser-tab and home-screen icon |
| `assets/images/share-card.png`, `logo.png` | The picture shown when a link is shared, and the studio's logo for search engines |
| `assets/icons/` | Lucide icons (ISC), see `NOTICE.txt` |

`/products/` only redirects to the catalog on the homepage.

## Planned versus published

Nothing links out until a real URL is entered. The rules are in the templates:

- **Marketplace, download and footer links:** an empty `url` shows the item as
  PLANNED with no link. A filled `url` turns it into a live link.
- **Source and document rows:** a row links out only when its `state` is
  `published` and it has a `url`. A row that links out shows an arrow and no
  tag; every other row shows its tag. `published` without a `url` falls back
  to PLANNED and prints a build warning. A row can carry an optional `list`:
  bullet points shown between its title and description, each with a `name`
  and a `note`. The License row uses it to name the two licenses.
- **Prices:** `prices` holds one row per version: `label`, an optional
  `note` and the `amount` as text. `price_currency` is printed beside the
  word "Price". An empty `prices` shows a TBD tag there instead.
- **Specification rows:** a row with `state: tbd` and no `value` shows the TBD
  tag alone.
- **Closing "Where to buy" section:** the `availability` block at the end of a
  product page appears only once a marketplace has a `url`. Until then the
  Planned tags in "Where to buy" beside the photos are the one place on the
  page that says so.
- **URLs** must start with `https://`. Anything else stops the build.

The open-source release is written as published: the "Open source" section,
the app's GitHub row, the footer link and the FAQ answers about open source
and assembly. RGB Shades lives in one repository,
`https://github.com/r3d1-dev/rgb-shades`. The rows link to its front page for
now and are marked `# TODO` in the product's `index.md`, to be pointed at
their own folders later; the list is in `misc/TODO.md`. The footer link is the
studio's GitHub page, `params.github.url` in `hugo.toml`.

Some copy is still written in the future tense because nothing is on sale
yet. Revisit it when the first listing exists:

- the "Buy it." line in `content/_index.md` and the sentence about Tindie
  and Lectronz in `content/about.md`;
- `purchase_note`, the App text about downloads and the FAQ answer about
  buying in the product's `index.md`.

## Search engines and sharing

Each page gets a title, a description, a canonical URL, share tags and
structured data. All of it is generated; these front matter fields steer it:

- `description`: the search-result and share text. Without it the site
  description from `hugo.toml` is used.
- `seo_title`: the whole browser-tab and search-result title. Without it the
  title is the page title followed by the site name. `title` itself stays
  short, because menus, breadcrumbs and the footer print it.
- `schema_type`: the structured-data page type, for example `AboutPage`.
  The default is `WebPage`.
- `share_image`: the picture shown when a link to this page is shared: a
  file in the page's folder or under `assets/`, with `share_image_alt` as
  its description. No page sets one, so every page shares the site-wide
  picture below. Never point it at a temporary photo.

The site-wide share picture is `assets/images/share-card.png` (1200 × 630):
the logo above the headline. `params.share` in `hugo.toml` names it and
holds its description. Its source is `misc/design/share/share-card.html`: open
that file in a browser at 1200 × 630 and take a screenshot to re-create the
PNG. The headline is part of the picture, so re-create it if the headline
changes. With `image` left empty, links share as a text card.

Structured data describes the studio and the site on every page. The studio
carries its logo, `assets/images/logo.png` (512 × 512, named by
`params.studio.logo` in `hugo.toml`): the favicon's mark, R3 over D1, scaled
down from `misc/design/github/avatar-light.png`. A product page adds the
product with its specification rows (rows marked TBD are left out), the
breadcrumb and the FAQ. Three parts appear on their own later:

- **Photos** listed under `photos` become the product's images.
- **Storefront and GitHub links** in `hugo.toml` are listed for the studio
  once they have a URL.
- **An offer** needs a numeric price, its currency and a listing URL. The
  `prices` rows are text for people and are not used for it. Add an offer
  beside `prices` when a listing exists, with the real values:
  `offer: {price: "0.00", currency: EUR, url: "https://...", availability: InStock}`.
  Until then the product has no offer, and search engines show no price.
  The template takes one offer; a product with two versions needs it
  extended to two before both prices can be listed.

After the site is live, check a page with a structured-data testing tool.

The icon is the wordmark's own letters, R3 over D1, on the off-white
background. `favicon.svg` is the source. `favicon.ico` (16, 32 and 48 pixels)
and `apple-touch-icon.png` (180 pixels, with a wider margin) are rendered
from it, so render them again if the SVG changes.

## Analytics

The site counts visits with Google Analytics, and only for visitors who
agree to it.

- **The setting** is `id` under `[services.googleAnalytics]` in `hugo.toml`:
  the property's Measurement ID, which starts with `G-`. Empty turns
  analytics off entirely: no banner, no script and no "Cookie settings" link.
- **The banner** asks each visitor once, with Accept and Decline as two
  equal buttons. Before an answer, and after Decline, Google Analytics is
  not loaded: it gets no data and sets no cookies. Google's script is
  fetched only after Accept.
- **The answer** is kept in the visitor's browser (local storage, not a
  cookie) for six months, then the banner asks again.
- **Changing it:** "Cookie settings" in the footer and the button on the
  Privacy page open the banner again. Switching analytics off stops the
  sending and deletes the Google Analytics cookies.
- **Advertising features are off:** the script turns off Google signals and
  ad personalisation.
- **The local preview never counts a visit.** `hugo server` shows the banner
  so it can be checked, but only the published build loads Google Analytics.
- **Without JavaScript** there is no banner and no analytics.

The parts are `layouts/_partials/consent.html` (the banner),
`assets/js/analytics.js` and the "Analytics consent banner" block in
`assets/css/components.css`. The banner's wording is in `consent.html`.

`content/privacy.md` tells visitors all of this, and the banner links to
it. Keep the page in step with the setting: if analytics is removed, remove
its section there, and if another tool is added, describe it there first.
The page's text about the "Notify me" form switches by itself: it shows
while `params.notify.url` is set and is left out while it is empty.

To check it on the published site: open the site, choose Accept, and look
for the visit in the Realtime report in Google Analytics.

## Photos

Put image files next to the product's `index.md` and list them under `photos`
with alt text. Every slot without a file shows a "no photo yet" placeholder.
Hugo resizes them at build time.

### Photo viewer

On a product page a click on any photo opens it large in a full-screen
viewer, instead of opening the image file. The viewer steps through all the
page's photos in page order: the main photo, the four thumbnails, then the
detail photo.

- **Next and previous:** the arrow buttons, the left and right arrow keys, or
  a sideways swipe on a touch screen. After the last photo comes the first.
- **Close:** the Close button, the Esc key, or a click on the empty area
  around the photo. Focus returns to the photo that was clicked.
- **Under the photo** the viewer prints the photo's `credit`, when it has one.
- **Without JavaScript** each photo is a plain link to its large file. A
  Cmd-, Ctrl- or Shift-click still opens that file in a new tab or window.

The viewer shows the 1600px version Hugo makes, not the original file. Its
parts are `layouts/_partials/lightbox.html` (the dialog),
`assets/js/lightbox.js` and the "Photo viewer" block in
`assets/css/components.css`. A placeholder is not a link, and a page without
photo files gets no viewer. To give another template the viewer, pass
`"link" true` to `photo.html`, add the `lightbox.html` partial once to the
page, and list the page's photos under `photos`, which is what loads the
script.

### Temporary photos

RGB Shades has no photos of its own yet. As a stand-in, its page shows six
temporary photos, saved next to `index.md` as `temporary-*.jpg`.

- **They are not R3D1's to publish.** They are someone else's pictures and
  do not show R3D1's board.
- **`temporary: true`** under `photos` keeps them to the local preview
  (`hugo server`). The build command stops with an error while it is set, and
  no photo file is written to the output.
- **They are not in the repository.** A temporary photo's file name has to
  start with `temporary-`; the build stops if it does not. Git ignores every
  such file, so the photos exist only on the computer they were saved to.
  Where a file is absent the preview shows the placeholder, without the
  credit line.
- **`credit`** under `photos` is the line printed on every large photo,
  under the thumbnails and under each photo in the photo viewer. Here it says that the photo is temporary and not the
  R3D1 product. A temporary photo without one stops the build.
- **Structured data** never lists a temporary photo as an image of the
  product.

To go live: list R3D1's own photos under `photos`, delete the six
`temporary-*.jpg` files, and remove `temporary` and `credit`. One
photo can also carry its own `temporary` and `credit`, which override the
shared ones.

## Notify form

While a product has no marketplace listing, its page can show a small form
under "Where to buy": an email field and a "Notify me" button. Each sign-up becomes a row in a Google Sheet, saved by a
Google Apps Script web app. The site itself stores nothing.

The form shows only while `params.notify.url` in `hugo.toml` is set and no
marketplace has a link. To set it up:

1. Create a Google Sheet. In it, open Extensions → Apps Script.
2. Replace the editor's contents with `misc/notify-form/Code.gs` and save.
3. Deploy → New deployment → type "Web app". Set "Execute as" to yourself
   and "Who has access" to "Anyone". Approve the access Google asks for.
4. Copy the web app address, which ends in `/exec`, into `params.notify.url`.

After a change to the script, use Deploy → Manage deployments → edit → "New
version", so the address stays the same.

- **What is saved:** time, email, product and page, in a tab named
  `Signups`. The same address for the same product is saved once.
- **Spam:** a hidden field that only bots fill; those submissions are dropped.
- **No confirmation email is sent.** The form's note says the address is used
  for one email and how to be removed. Removing someone means deleting the row.
- **Analytics:** a sign-up is counted as the event `notify_signup`, for
  visitors who accepted analytics.
- **Without JavaScript** the browser posts the form itself and shows a short
  reply page from Google.

The parts are `layouts/_partials/notify-form.html`, `assets/js/notify.js` and
the "Notify me" block in `assets/css/sections.css`.

## Drafts

The About page and the FAQ on the RGB Shades page are published. The
Documentation index is a draft: no guide exists yet, and a page that lists
only planned guides contradicted the product page, which links to the
documentation in the repository. Remove `draft: true` from
`content/docs/_index.md` when the first guide exists.

Any page, or a new one, can be held back as a draft:

- **A page:** add `draft: true` to its front matter. The normal build then
  leaves it out, and the footer drops its link. The Documentation link is
  the exception: while that page is a draft, the link goes to
  `params.docs.url` in `hugo.toml`, if that is set.
- **The FAQ:** add `draft: true` as the first line under `faq:` in the
  product's `index.md`.
- **Open questions:** write them as `[CONFIRM: ...]` in the copy. The build
  stops with an error if a published page or FAQ still contains one.

To read drafts in the browser, each marked "Draft — not published":

```bash
hugo server --port 1314 --buildDrafts
```

The header menu in `hugo.toml` and the footer link to `/about/`. The footer
links to `/docs/` once that page is published again; the header menu does
not list it.

`content/drafts.md` is a marker the templates use to detect a draft preview.
Leave it as it is.

## Credit to macetech

The RGB Shades board builds on macetech's open-source design. The credit, the
license names and the links are in the last FAQ answer and in the License row
of the product's `index.md`. macetech's license name and the links there
were read from macetech's own documentation and repository; check them again
before changing that text. The answer says nothing about macetech's firmware,
because R3D1's firmware is its own. If the firmware ever reuses macetech
code, that code's copyright notice has to stay with it in the repository.

The licenses for R3D1's own release are stated in the same two places and in
the "Is RGB Shades open source?" answer:

- **Board (hardware files):** CERN Open Hardware Licence v1.2, the license of
  the macetech design it builds on. That license requires the modified files
  to be available to buyers once the product is sold.
- **Firmware and companion app:** MIT License. Both are R3D1's own.

Everything stays marked planned until the files are public.

## Optional parts

The product template also supports two parts that RGB Shades does not use
now. Add the front matter and they appear:

- `status: {state, text, short}` puts a status tag beside the revision, on
  the product page, the catalog card and the homepage hero.
- `marking: {title, body, artwork, caption, caption_note, revisions}` adds a
  section with the PCB marking artwork and a revision table before
  Availability. `artwork` is an SVG file placed next to `index.md`.

## Adding a product

Copy `content/products/rgb-shades/` to a new folder, edit its `index.md` and
set `weight` for its place in the catalog. To feature it in the homepage hero,
change `featured` in `content/_index.md`.
