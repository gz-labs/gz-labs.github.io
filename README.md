# gz-labs.github.io

The gz labs site, served by GitHub Pages at https://gz-labs.io. Each app gets a folder: `aepa/` is the support page (https://gz-labs.io/aepa/, the App Store support URL) and `aepa/privacy/` the privacy policy.

Plain HTML, no build step (`.nojekyll`). aepa's policy is generated from `PRIVACY.md` in gz-labs/first-words with pandoc; keep the two in sync.

`conteo/` is Conteo's site: intro, invite page (`conteo/join/`), contact-link page (`conteo/add/`), privacy policy and `relays.json` (relay discovery the app reads). It is copied from `web/conteo/` in gz-labs/conteo, which is the source; copy changes from there. `.well-known/apple-app-site-association` comes from `web/site-root/` there too; add other apps' entries to its `details` list rather than replacing it.
