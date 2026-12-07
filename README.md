# gz-labs.github.io

The gz labs site, served by GitHub Pages at https://gz-labs.io. Each app gets a folder: `aepa/` is the support page (https://gz-labs.io/aepa/, the App Store support URL) and `aepa/privacy/` the privacy policy.

Plain HTML, no build step (`.nojekyll`). aepa's policy is generated from `PRIVACY.md` in gz-labs/first-words with pandoc; keep the two in sync.

`conteo/` only redirects: Conteo's site moved to https://conteo.gz-labs.io (served from `web/` in gz-labs/conteo). The pages here send old invite and contact links there, keeping the `#fragment` (`conteo/redirect.js`), and `conteo/relays.json` stays for older app builds. Both come from `web/site-root/` in gz-labs/conteo, which is the source; copy changes from there. `.well-known/apple-app-site-association` comes from there too and claims the old `/conteo/join` and `/conteo/add` paths for the app; add other apps' entries to its `details` list rather than replacing it.
