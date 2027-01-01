# R3D1 website

The source of [r3d1.dev](https://r3d1.dev), the website of R3D1, an
independent electronics studio in Belgrade, Serbia. It is a static site built
with [Hugo](https://gohugo.io): a homepage, a page per product, and the About
and Privacy pages. The site has no shop of its own; product pages link to
external marketplaces.

## Run and build

Needs Hugo 0.146 or newer; the standard edition is enough. Tested with
0.173.2.

```bash
hugo server
```

```bash
hugo --gc --minify
```

The first serves a preview at `http://localhost:1313`. The second writes the
site to `public/`.

## Deploy

A push to `main` builds the site and publishes it to GitHub Pages. The
workflow is `.github/workflows/deploy.yml`; it can also be run by hand from
the repository's Actions tab.

- **Hugo version:** `HUGO_VERSION` in the workflow. Change it together with
  the version named above.
- **Address:** the build takes `baseURL` from `hugo.toml`. The custom domain
  is set in the repository's Pages settings, so the site needs no `CNAME`
  file.
- **A failed build publishes nothing.** A build error, such as a link that
  does not start with `https://`, stops the run, and the published site
  stays as it was.

## Settings

Site-wide settings are in `hugo.toml`.

| Setting | What it sets |
| --- | --- |
| `baseURL` | The site's address. Canonical links, share tags, `sitemap.xml`, `robots.txt`, structured data and the address in the footer are built from it. Links between pages are relative |
| `params.contact.email` | The contact address. Pages print it with the `{{< email >}}` shortcode |
| `params.marketplaces` | The storefronts in the footer |
| `params.github.url` | The studio's GitHub page, linked in the footer |
| `params.docs.url` | Where the footer's Documentation link goes while the site's own Documentation page is a draft |
| `params.share` | The picture shown when a link is shared (1200 × 630) and its description. With `image` empty, links share as a text card |
| `params.studio.logo` | The studio's logo in structured data |
| `params.notify.url` | Where the "Notify me" form posts. See "Notify form" |
| `services.googleAnalytics.id` | The Google Analytics ID. See "Analytics" |
| `imaging` | How resized photos are saved |
| `menus.main` | The header menu |

To build for another address once, without editing the file:

```bash
hugo --gc --minify --baseURL https://staging.example.org/
```

The address has to be the root of a domain or subdomain. Serving the site
from a sub-folder (`example.org/site/`) is not supported.

## Where things are

| Path | What it holds |
| --- | --- |
| `content/_index.md` | Homepage copy: hero and philosophy |
| `content/products/rgb-shades/index.md` | Everything on the product page, as front matter |
| `content/products/rgb-shades/*.jpg` | The product's photos |
| `content/about.md`, `content/privacy.md` | The About and Privacy pages |
| `content/docs/_index.md` | Documentation index. A draft: see "Drafts" |
| `layouts/home.html` | Homepage |
| `layouts/products/page.html` | Product page template, reused by every product |
| `layouts/page.html`, `layouts/docs/section.html` | Text pages and the documentation index |
| `layouts/_partials/` | Components |
| `layouts/_partials/head.html` | Title, description, canonical URL and share tags for every page |
| `layouts/_partials/head/structured-data.html` | Structured data (JSON-LD) built from the front matter |
| `layouts/_shortcodes/` | `email`, `consent-button` and `notify-form-text`, for use in Markdown |
| `layouts/_markup/render-link.html` | Links written in Markdown; links to other sites get `rel="noopener external"` |
| `layouts/robots.txt` | `robots.txt`, with the sitemap address |
| `assets/css/tokens.css` | Design tokens: colours, type sizes, spacing. `--container-max` (1920px) caps the layout width |
| `assets/css/components.css`, `sections.css` | Component and page-section styles |
| `assets/js/` | The phone menu, the photo viewer, analytics with its consent banner, and the notify form |
| `assets/images/share-card.png`, `logo.png` | The share picture and the studio's logo |
| `assets/icons/` | Lucide icons (ISC), see `NOTICE.txt` |
| `static/fonts/` | Self-hosted Space Grotesk and JetBrains Mono (OFL-1.1) |
| `static/favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | The site icon. The SVG is the source; render the other two again if it changes |
| `.github/workflows/deploy.yml` | The build and deployment to GitHub Pages. See "Deploy" |

`/products/` only redirects to the catalog on the homepage.

## Product pages

A product is a folder under `content/products/` with an `index.md`. The
whole page is front matter in that file, and comments there explain each
block.

### Planned and published

Nothing links out until a real URL is entered:

- **Marketplace, download and footer links:** an empty `url` shows the item
  with a Planned tag and no link. A filled `url` turns it into a link.
- **Source and document rows:** a row links out only when its `state` is
  `published` and it has a `url`. A row that links out shows an arrow and no
  tag; every other row shows its tag. `published` without a `url` is shown
  as planned, with a build warning. A row can carry a `list`: bullet points
  between its title and description, each with a `name` and a `note`.
- **Prices:** `prices` holds one row per version: `label`, an optional
  `note` and the `amount` as text. `price_currency` is printed beside the
  word "Price". An empty `prices` shows a TBD tag instead.
- **Specification rows:** a row with `state: tbd` and no `value` shows the
  TBD tag alone.
- **Closing "Where to buy" section:** the `availability` block appears only
  once a marketplace has a `url`.
- **URLs** must start with `https://`. Anything else stops the build.

### Photos

Image files sit next to the product's `index.md` and are listed under
`photos` with alt text: `hero` (the homepage hero), `gallery` (up to five;
the first is the main photo and the one on the homepage card) and `detail`
(the wide photo under the overview). A slot without a file shows a "No photo
yet" placeholder.

- **Sizes:** Hugo publishes each photo at most 1600, 1200 and 800 pixels on
  its long side, never the file itself, and the browser downloads the one
  that fits the screen.
- **Formats:** each size is published as WebP and as JPEG. Browsers take the
  WebP, which is a little over half the size; the JPEG is for the few that
  cannot read WebP. `[imaging]` in `hugo.toml` sets the quality of both.
- **Cropping:** each slot crops a photo to its own shape, around the photo's
  middle. The hero is about 2:1 on a wide screen and 7:6 on a phone, the
  main photo 5:4 and 1:1, the wide photo 5:2 and 4:3. Keep the subject in
  the middle, with room around it.
- **Location data:** the files are in the repository. Remove location and
  camera data from a photo before adding it.
- **`label`** under `photos` is a word printed in the top corner of every
  photo and beside the photo count in the viewer, for example
  `label: Prototype`. One photo can carry its own label, or `label: ""` for
  none. The label is part of the page, not of the image file.
- **`credit`** under `photos` is a line printed on every large photo, under
  the thumbnails and under each photo in the viewer. One photo can carry
  its own.
- **`temporary: true`** marks photos that must not be published. They show
  in `hugo server` only, and the build stops with an error while one is
  listed. Their file names have to start with `temporary-`, which
  `.gitignore` keeps out of the repository, and each needs a `credit`.

### Photo viewer

A click on a photo on a product page opens it in a full-screen viewer that
steps through the page's photos.

- **Next and previous:** the arrow buttons, the arrow keys or a sideways
  swipe.
- **Close:** the Close button, the Esc key or a click beside the photo.
- **Without JavaScript** each photo is a plain link to its 1600-pixel JPEG.

Its parts are `layouts/_partials/lightbox.html`, `assets/js/lightbox.js` and
the "Photo viewer" block in `assets/css/components.css`. To give another
template the viewer, pass `"link" true` to `photo.html`, add the
`lightbox.html` partial once to the page and list the page's photos under
`photos`, which is what loads the script.

### Optional parts

The product template supports two parts that RGB Shades does not use. Add
the front matter and they appear:

- `status: {state, text, short}` puts a status tag beside the revision, on
  the product page, the catalog card and the homepage hero.
- `marking: {title, body, artwork, caption, caption_note, revisions}` adds a
  section with the PCB marking artwork and a revision table before the
  closing "Where to buy" section. `artwork` is an SVG file next to
  `index.md`.

### Adding a product

Copy `content/products/rgb-shades/` to a new folder, edit its `index.md` and
set `weight` for its place in the catalog. To feature it in the homepage
hero, change `featured` in `content/_index.md`.

## Search engines and sharing

Each page gets a title, a description, a canonical URL, share tags and
structured data. These front matter fields steer them:

- `description`: the search-result and share text. Without it the site
  description from `hugo.toml` is used.
- `seo_title`: the whole browser-tab and search-result title. Without it the
  title is the page title followed by the site name. `title` itself stays
  short, because menus, breadcrumbs and the footer print it.
- `schema_type`: the structured-data page type, for example `AboutPage`.
  The default is `WebPage`.
- `share_image`: a share picture for this page alone: a file in the page's
  folder or under `assets/`, with `share_image_alt` as its description.
  Every other page shares the picture named by `params.share`.

Structured data describes the studio and the site on every page. A product
page adds the product with its specification rows (rows marked TBD are left
out), its photos, the breadcrumb and the FAQ. Temporary photos are never
listed.

A product gets an offer, and with it a price in search results, only from
an `offer` block beside `prices`:
`offer: {price: "0.00", currency: EUR, url: "https://...", availability: InStock}`.
The `prices` rows are text for people and are not used for it. The template
takes one offer per product.

## Analytics

Google Analytics counts visits, and only for visitors who agree to it.

- **The setting** is `id` under `[services.googleAnalytics]` in `hugo.toml`.
  Empty turns analytics off entirely: no banner, no script and no "Cookie
  settings" link.
- **The banner** asks each visitor once, with Accept and Decline as two
  equal buttons. Google's script is fetched only after Accept. Before an
  answer, and after Decline, Google gets no data and no cookie is set.
- **The answer** is kept in the visitor's browser (local storage, not a
  cookie) for six months, then the banner asks again.
- **Changing it:** "Cookie settings" in the footer and the button on the
  Privacy page open the banner again. Switching analytics off stops the
  sending and deletes the Google Analytics cookies.
- **Advertising features are off:** Google signals and ad personalisation.
- **The local preview never counts a visit.** `hugo server` shows the
  banner, but only the built site loads Google Analytics.
- **Without JavaScript** there is no banner and no analytics.

The parts are `layouts/_partials/consent.html` (the banner and its wording),
`assets/js/analytics.js` and the "Analytics consent banner" block in
`assets/css/components.css`. `content/privacy.md` tells visitors the same;
change it together with the setting.

## Notify form

While a product has no marketplace link, its page can show an email field
with a "Notify me" button under "Where to buy".

- **The setting** is `params.notify.url` in `hugo.toml`: the address the
  form posts to. Empty means no form.
- **The site stores nothing.** R3D1's address is a Google Apps Script web
  app that saves each sign-up as a row in a Google Sheet. That script is not
  in this repository.
- **What is sent:** the email address, the product and the page.
- **Spam:** the form has a hidden field that only bots fill, for the
  receiving script to check.
- **Analytics:** a sign-up is counted as the event `notify_signup`, for
  visitors who accepted analytics.
- **Without JavaScript** the browser posts the form itself and shows the
  reply page of the receiving script.

The parts are `layouts/_partials/notify-form.html`, `assets/js/notify.js`
and the "Notify me" block in `assets/css/sections.css`. The Privacy page's
text about the form shows only while the setting is filled.

## Drafts

A page with `draft: true` in its front matter is left out of the build, and
the footer drops its link. `content/docs/_index.md` is one until the first
guide exists; meanwhile the footer's Documentation link goes to
`params.docs.url`.

- **The FAQ** of a product can be held back on its own: add `draft: true`
  as the first line under `faq:` in the product's `index.md`.
- **Open questions** are written as `[CONFIRM: ...]` in the copy. The build
  stops with an error if a published page or FAQ still contains one.

To read drafts in the browser, each marked "Draft — not published":

```bash
hugo server --buildDrafts
```

`content/drafts.md` is not a page: the templates use it to detect a draft
preview.
