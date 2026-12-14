// Static hosts (GitHub Pages and the like) serve 404.html for paths such as /join; serving the app there makes deep links work.
import { copyFileSync } from 'node:fs';
const out = 'dist/yaparr-web/browser';
copyFileSync(`${out}/index.html`, `${out}/404.html`);

// Pages that others link to and check (SignPath Foundation, the Google Play listing) also get a file of their own: GitHub Pages
// answers /privacy from privacy.html with status 200, where the fallback above answers with 404.
for (const page of ['code-signing', 'privacy']) copyFileSync(`${out}/index.html`, `${out}/${page}.html`);
