// Conteo static pages. No network calls, no storage, no analytics.
(function () {
  'use strict';
  // The one place the source repository is named. The repo may be renamed to "conteo" later.
  var REPO_URL = 'https://github.com/gz-labs/conteo';

  var links = document.querySelectorAll('a[data-repo]');
  for (var i = 0; i < links.length; i++) {
    links[i].href = REPO_URL + (links[i].getAttribute('data-repo-path') || '');
  }

  // Skip links move focus without touching the URL: on the join page the
  // fragment holds the invitation, and "#main" would replace it.
  var skips = document.querySelectorAll('a.skip');
  for (var j = 0; j < skips.length; j++) {
    skips[j].addEventListener('click', function (ev) {
      var target = document.getElementById('main');
      if (!target) return;
      ev.preventDefault();
      target.setAttribute('tabindex', '-1');
      target.focus();
      target.scrollIntoView();
    });
  }
})();
