# Our Family Table

A dependency-free, static family cookbook. No server, account system, database,
or subscription. It works with GitHub Pages, Cloudflare Pages, or any ordinary
static web host. You can open index.html directly, even offline.

## Adding and editing recipes

Edit `recipes.js`. Copy the existing recipe object, separate objects with a
comma, assign a unique hyphenated `id`, and enter the title, category, note,
details, ingredients, and directions. Commit your change. The search, category
filter, and recipe count update automatically. No markup changes are needed.

The ingredient checklist is temporary (it resets when the page is refreshed).
Print Recipe opens the browser's print dialog.

## Deploying with GitHub Pages

Create a repository and upload all files. On GitHub, go to **Settings → Pages**,
choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
The published address is typically `https://OWNER.github.io/REPOSITORY/`.

GitHub Pages is generally publicly accessible. Do not add private family
information. The page asks search crawlers not to index it; that is not access
control. To keep recipes private, choose a host with authentication.

## Deploying with Cloudflare Pages

Create a static Pages project from the repository (no framework, no build
command, root directory as the output), or upload the files as static assets.
