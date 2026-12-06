// Contact landing page (protocol.md §1.5).
// The URL fragment (after #) carries a person's public key and name. It holds no secret, but it is still
// someone's identity, so it is treated like the invite: browsers never send it to a server.
// This script must never send it anywhere either: no fetch, no XHR, no beacons, no logging,
// no storage, and it goes into no URL other than the app hand-off below.
// (The page's Content-Security-Policy also sets connect-src 'none'.)
(function () {
  'use strict';

  var APP_SCHEME_ADD = 'conteo://add#';
  // TODO: once the app ships with the Associated Domains entitlement, iOS universal links will
  // open https://gz-labs.github.io/conteo/add#... straight in the app and this page will only
  // be seen by people without it. Keep the custom scheme as the fallback until then.

  var root = document.documentElement;

  // Language switch: in-page only, so the link never has to be copied into another URL.
  function setLang(lang) {
    root.setAttribute('data-ui', lang);
    root.setAttribute('lang', lang);
    document.title = lang === 'en' ? 'Contact on Conteo' : 'Contacto en Conteo';
  }
  var toggles = document.querySelectorAll('[data-lang-toggle]');
  for (var i = 0; i < toggles.length; i++) {
    toggles[i].addEventListener('click', function (e) {
      var lang = e.currentTarget.getAttribute('data-lang-toggle');
      setLang(lang);
      var back = document.querySelector('[data-lang-toggle="' + (lang === 'en' ? 'es' : 'en') + '"]');
      if (back) back.focus();
    });
  }

  var payload = window.location.hash.replace(/^#/, '');
  // base64url, optionally padded. Anything else is treated as a broken link.
  var valid = /^[A-Za-z0-9_-]{16,8192}={0,2}$/.test(payload);

  if (valid) {
    document.getElementById('open-app').setAttribute('href', APP_SCHEME_ADD + payload);
    document.getElementById('contact').hidden = false;
  } else {
    document.getElementById('incomplete').hidden = false;
  }
  payload = null;
})();
