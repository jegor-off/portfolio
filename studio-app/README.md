# Studio

Two visual editors for org charts and team pages, published at https://egor.fyi/studio/app/.

- `editor.html`: Charts, org charts with roles, people and documents on the links
- `hub.html`: Hubs, landing pages for a team with tiles, contacts, tables and a search module
- `dashboard.html`: the list of documents of both kinds
- `view.html`: a read-only viewer for an exported chart
- `demo.html`: a finished page with invented data, exported from Hubs
- `lang.js`, `i18n/`: interface languages (English, Russian, Spanish, French, Arabic). Strings are pairs in the code, `L('русский', 'English')`; the packs are keyed by the English string
- `theme.css`: the look of the site for the editors. Exported pages do not use it

It is a static app without a server: documents stay in the browser's localStorage and are shared as files.
The site build copies this folder to `dist/studio/app/` and replaces `?v=dev` with a hash of its content.
The landing page is a page of the site: `src/pages/studioapp.mjs`, texts in `i18n/en.json` under `app`,
style and the working canvas in `assets/css/studio-front.css` and `assets/js/studio-front.js`.

License: AGPL v3.0, see `LICENSE`.
