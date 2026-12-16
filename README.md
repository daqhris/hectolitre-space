# hectolitre-space

Source code archive of the former website of Hectolitre, an art space in Brussels. It stays online at
<https://old.hectolitre.space/> to preserve the memory of the space.

| Address | What it is | Hosted by |
|---|---|---|
| <https://hectolitre.space/> | The current official site (redesign, not in this repository) | Framer |
| <https://old.hectolitre.space/> | **This repository** (`www/`) | GitHub Pages |
| <https://radio.hectolitre.space/> | Web radio (repository `daqhris/radio-hectolitre`) | GitHub Pages |

The public mailbox is `info@hectolitre.space`.

The site is a static HTML site with one PHP script (the contact form), first hosted on an OVH PHP server. It is now
published by the GitHub Pages workflow. This repository keeps its history and makes maintenance possible;
**the structure of `www/` must stay as it is**, so that existing links keep working.

- `v0-archive` (git tag): the first public snapshot, before any maintenance. Everything done since can be compared with it
  (`git diff v0-archive`).
- License: Mozilla Public License 2.0 (see `LICENSE`).

## Repository layout

```
www/                    the website itself (see below)
.github/workflows/      pages-preview.yml: publishes old.hectolitre.space (run by hand)
.github/ISSUE_TEMPLATE/ issue templates
README.md, LICENSE, .gitignore, .gitattributes
```

## Site structure (`www/`)

### Main pages

| File | Role |
|---|---|
| `index.html` | Home page: menu, cards (book, web publications, archives, web radio), news block |
| `project.html` | "À propos [About]" |
| `espaces.html` | The venues: Le Trait d'Union, Le Réacteur, Studio Hectolitre, residency programme |
| `community.html`, `members.html` | Community archive; list of members |
| `web-publications.html`, `video-vitrine.html` | Web publications; video showcase |
| `memoire.html` | **Archive of all events**: a filterable grid (Événements, Résidences, Recherches, Rencontres) linking to each event page. Reached from the menu (ARCHIVES) and from the "Archives / Mémoire" card on the home page |
| `participer.html`, `post-0.html` … `post-6.html` | Calls for projects / residencies and their detailed announcements |
| `contact.html`, `sendcontact.php`, `thanks.html` | Contact form; mail handler (runs on the OVH hosting, see "Contact form" under Known issues); confirmation page |
| `error404.html` | Custom "not found" page (published as `404.html` by the workflow; declared in `.htaccess` for Apache) |

### Event pages

167 pages named **`echange_YYMMDD.html`** (year, month, day of the event), from `echange_180420.html` to `echange_260911.html`.
Some have a suffix for several events on one day (`echange_190924-1024.html`).
Special pages: `echange_template.html` (model for a new event page), `echange_playful.html`, `echange_atelier_archive.html`.
Every event page is listed in `memoire.html` except two, left out on purpose: `echange_template.html` (a model, not an event) and
`echange_2000926.html` (a mistyped copy of `echange_200108.html`; it redirects there, see `.htaccess` and the `<meta refresh>` in its head).
`echange_playful.html` ("Artists in shared studio", May to September 2019) is listed as a residency.

Each event page's `<title>` and description are taken from its own heading and text.

### Assets

| Folder | Content |
|---|---|
| `images/works/` | Thumbnails of the archive grid in `memoire.html`, named `YYMMDD.jpg` (the thumbnails added in phase 8 are 640 px wide and under 150 KB; some older ones are much heavier) |
| `images/news/` | Photos used inside event pages (`YYMMDD.jpg`, `YYMMDD-1.jpg`…) |
| `images/project/`, `images/memoir/`, `images/members/`, `images/clients/`, `images/bg/` | Images of the matching pages |
| `images/` (root) | Logos (`logo.png`, `hectolitre-blue-logo*.png/jpg`), favicon, icons |
| `stylesheets/` | `main.css` (the site's own styles), `main-responsive.css`, `main-bg.css`, plus trimmed Bootstrap 3, Ionicons, Sinister, slimmenu |
| `javascripts/custom/` | `main.js` (site behaviour, preloader), `form-validation.js` (contact form) |
| `javascripts/libs/` | `common.js` (jQuery 2.1.1 with Isotope, Venobox, Waypoints, Slimmenu, Stellar and other plugins in one file), `bootstrap.min.js` |
| `fonts/` | Glyphicons and Ionicons fonts (the text font Barlow is loaded from Google Fonts) |
| root | `Residence-Studio-Hectolitre-2021.pdf`, `robots.txt`, `sitemap.xml`, `.htaccess` |

Three old backup pages (`index_bcp.html`, `echanges - backup.html`, `participer- backup.html`) were removed in phase 8. The
originals are in the `v0-archive` tag (`git show v0-archive:"www/index_bcp.html"`).

### Things to know

- The navigation menu is **copied into every page** (193 files). A change to the menu means the same edit in every file;
  a search-and-replace across `www/*.html` does it. The same goes for the footer (address, Facebook and Instagram icons,
  "code source (github)" link), which is in every page.
- Pages are in French and English at once, with `[English]` labels in the menu.
- Internal links are relative (`memoire.html`), so the site works from any folder, including a test copy.
- The blue logo `images/hectolitre-blue-logo-2x1.png` (1260 × 640) is the preview image used by the Open Graph tags.

## Adding an event

1. Copy `www/echange_template.html` to `www/echange_YYMMDD.html` and edit the text, title and description in the `<head>`.
2. Add the photos to `images/news/` and a thumbnail `images/works/YYMMDD.jpg` (keep images under about 300 KB).
3. In `memoire.html`, copy an existing `works-item` block (cards run from newest to oldest), point it to the new page and
   thumbnail, and keep the right category class (`evenement`, `residence`, `recherch` or `rencontre`; a card may have several).
4. Add the page to `sitemap.xml`.
5. Preview locally, merge to `main`, then run the publishing workflow (see below).

## Previewing

From the repository root, with Python 3:

```sh
python3 -m http.server 8000
```

then open <http://localhost:8000/www/>. To serve the site from its own root instead:
`python3 -m http.server 8000 --directory www` and open <http://localhost:8000/>.
The contact form opens your email app there: the mail script only answers the live site. The custom 404 page and the redirects only work
once published.

## Publishing old.hectolitre.space (GitHub Pages)

The workflow `.github/workflows/pages-preview.yml` publishes `www/` to <https://old.hectolitre.space/>. **Merging does not
publish**: start it by hand (Actions > "Pages preview" > Run workflow), with Settings > Pages > Source set to
"GitHub Actions" and the custom domain set to `old.hectolitre.space`.

After a run, check in a private window: the home page, a recent event page, `memoire.html`, a missing address (the site's own
404 page), `echanges.html` (goes to `memoire.html`) and the contact form button.

GitHub Pages runs neither PHP nor `.htaccess`, so both files are left out. The workflow adds two files instead:
`404.html` (a copy of `error404.html`) and `echanges.html` (redirects to `memoire.html`).

The workflow also writes "Site mis à jour · Site updated: DD.MM.YYYY" in every footer, under "code source (github)", linked to
the last commit on `main` that changed `www/`. Nothing to edit by hand, and the date does not appear in a local preview. Every
page in `www/` must keep the "code source (github)" line: the run stops if one is missing.

## Redirecting past links

Links shared before December 2026 look like `hectolitre.space/echange_190216.html`. That domain is now answered by Framer,
which shows its own "Page not found". The redirect has to happen where the domain points; nothing in `www/` can do it
while Framer answers. Options:

1. **Framer, Multi Site** (Site Settings > Hosting > Multi Site): path `/*`, target External, URL
   `old.hectolitre.space/:1`, with "Match pages first" on. Old pages then open under their original address. Check that
   the plan includes it.
2. **Framer, custom 404 page**: create a 404 page and add this custom code to it. It is a browser redirect, weaker for
   search engines than a 301, but it needs no server:

   ```html
   <script>
     if (/^\/([^/]+\.(html|pdf)|images\/.+)$/.test(location.pathname)) {
       location.replace("https://old.hectolitre.space" + location.pathname + location.search + location.hash);
     }
   </script>
   ```
3. **Apache**: the "Former addresses" block of `www/.htaccess` does it with 301 redirects, but only if
   `hectolitre.space` points to a server holding that file (the OVH hosting).

Framer's ordinary Redirects panel is documented for paths inside the same domain only, so it is not enough here.

## Deploying to a PHP/Apache server (FTP, former method)

Not used since the site moved to GitHub Pages; kept in case it returns to a server such as OVH.

1. Pull the latest `main` and preview it locally.
2. In FileZilla, connect to the OVH server and open the site's root folder.
3. Upload the **contents** of `www/` into that folder (not the `www` folder itself), replacing the files that changed.
   Uploading only the changed files is enough; `git diff --name-only <last-deployed-commit> HEAD -- www` lists them.
4. Enable **Server > Force showing hidden files** so that `.htaccess` is visible and uploaded.
5. Check the live site in a private window: home page, a recent event page, `memoire.html` and a missing address (404 page).
6. Note the deployed commit (for example with a tag such as `deployed-YYYY-MM-DD`) so that the next upload knows where to start.

After uploading, send one real test message from the live contact page and check that it arrives
(also look in the spam folder). The settings are at the top of that file. Messages are delivered to `RECIPIENT_EMAIL`
(`info@hectolitre.space`, the public mailbox, also printed in every page footer). `SENDER_EMAIL` must be a mailbox of
the hosting domain, otherwise OVH may refuse or flag the mail.

On an Apache server, `.htaccess` sets UTF-8, the 404 page, compression, browser caching (HTML 1 hour, CSS/JS 1 week, images 1 month) and basic
security headers. Every block is guarded, so a module missing on the host is skipped instead of breaking the site.
The redirect to HTTPS is present but commented out: turn it on only after that server is confirmed
to answer in HTTPS with a valid certificate. Because of the caching, a changed CSS/JS file may need a hard refresh to be seen.

## Maintenance history

- **Phase 1, archive**: `v0-archive` tag; `.gitignore` replaced by a project-specific one.
- **Phase 2, bugs** (no file moved or renamed): empty meta tags removed, own title and description on event pages, links made
  relative, `rel="noopener"` on external links, mangled external addresses repaired, links to missing images and pages
  removed, contact form validation script fixed.
- **Phase 4, front end**: the loading screen no longer waits for every image; unused rules removed from Bootstrap, Ionicons
  and Sinister (CSS per page from 372 KB to 71 KB); unused video plugin removed; script-order error fixed; font swap.
- **Phase 6, standards**: `.htaccess`, `robots.txt`, `sitemap.xml`, Open Graph tags, skip link and main landmark.
- **Phase 5, contact form**: `sendcontact.php` rewritten (server-side validation, accents kept in names, plain-text UTF-8 mail
  sent from a fixed address of the domain with the visitor in Reply-To, hidden anti-spam field, link limit, no header injection);
  the form scrolls to its error message; double clicks are blocked.
- **Phase 7, documentation**: this file; manual GitHub Pages preview.
- **Phase 8, cleanup and archive**: `post01.html`, the `less/` folder (only referenced from commented-out blocks, now removed
  from every page), the loose `isotope.js`, `venobox.min.js`, `bgvideo.js`, `isotope.css`, `owl.carousel.css`, unused carousel and
  skills code in `main.js`, `.DS_Store` files and an Office lock file deleted. `memoire.html` now lists every event page (35
  added, with new thumbnails in `images/works/`) and is linked from the home page. Instagram icon and "code source (github)"
  link added to the footers. Footer copyright now runs from each page's first year to 2026. `echange_2000926.html` redirects to
  `echange_200108.html` and is out of `sitemap.xml`. Three backup pages were compared with their live pages and removed. The
  removed placeholder `echanges.html` redirects (301, in `.htaccess`) to `memoire.html`.
- **Phase 9, move to old.hectolitre.space** (December 2026): links go to `hectolitre.space` and `radio.hectolitre.space`,
  and the contact address is `info@hectolitre.space`; the contact form opens the visitor's email app; Open Graph images,
  `sitemap.xml`, `robots.txt` and the canonical link use `https://old.hectolitre.space/`; 404 page and `echanges.html` redirect
  restored on GitHub Pages; redirect rules for past links. The monthly events card was removed from the home page, the "Ongoing"
  links go to the new site, and footers show the date of the last update, written when publishing.

## Known issues and next steps

- **Contact form**: GitHub Pages cannot run PHP, so `contact.html` sends the message to `sendcontact.php` on the OVH hosting, at
  the address in the form's `data-endpoint` (`https://form.hectolitre.space/sendcontact.php`). If that server does not answer, the
  form opens the visitor's email app with the message ready, and a note shows `info@hectolitre.space`. Nothing breaks if the
  server disappears. To set it up: (1) in the OVH control panel, add `form.hectolitre.space` to the hosting (Multisite) with SSL,
  in its own folder, and the matching DNS record; (2) upload `www/sendcontact.php` alone into that folder by FTP; (3) send a test
  from the live form. To use another address, change `data-endpoint`. The script's settings are at the top of the file;
  `SITE_URL` must match the address of the site that holds the form.
- **Banner**: `index.html` (home page only) shows a blue, non-dismissible bar linking to <https://hectolitre.space/> in a new window. It is the `<aside class="site-banner">` block after the skip link, plus the `.site-banner` rules at the end of `stylesheets/main.css`. To remove it, delete both.
- **Image weight (phase 3, not done)**: images total about 339 MB. 59 are over 1 MB and 8 pages load more than 5 MB
  (the heaviest, `echange_200107.html`, about 33 MB). Resizing and re-encoding them is the largest remaining speed gain.
- **Heavy third-party code**: `common.js` (223 KB) still bundles the 2014 jQuery 2.1.1 and several plugins. Only the menu,
  preloader and (on a few pages) the archive filter, lightbox and parallax use them. Options: move to jQuery 3.x with only
  the plugins in use (`$(window).load()` in `main.js` must become `.on('load')`), or rewrite those few behaviours without jQuery.
- **Oddly named event pages**: `echange_1901010.html` and `echange_2311116.html` have a mistyped date in their name. They are
  left as they are because their addresses may be linked from outside. (`echange_2000926.html` also has a typo; it now redirects
  to `echange_200108.html`.)
