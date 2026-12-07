// Conteo's pages moved from gz-labs.io/conteo/ to https://conteo.gz-labs.io/.
// Sends the visitor to the same page there. Invite and contact links carry their payload in the
// #fragment (an invite's is the group secret), so it is copied only into that one URL: never fetched,
// logged or stored. GitHub Pages can't send real redirects, hence this script.
(function () {
  'use strict';
  var path = window.location.pathname.replace(/^\/conteo/, '').replace(/index\.html$/, '') || '/';
  var hash = window.location.hash;
  if (hash && !/^#[A-Za-z0-9_-]{1,8192}={0,2}$/.test(hash)) hash = '';
  window.location.replace('https://conteo.gz-labs.io' + path + hash);
})();
