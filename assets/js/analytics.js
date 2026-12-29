/**
 * analytics.js
 * Sends link clicks to GoatCounter as events:
 *   cv-download, cv-open, email, and out:<host>/<path> for external links.
 * Listens on the document because i18n.js replaces link HTML when the language
 * changes, which would drop handlers bound to the links themselves.
 */
(function () {
  'use strict';

  function eventName(link) {
    if (link.protocol === 'mailto:') return 'email';
    if (/\/assets\/pdf\/cv\.pdf$/.test(link.pathname)) {
      return link.hasAttribute('download') ? 'cv-download' : 'cv-open';
    }
    if (/^https?:$/.test(link.protocol) && link.host !== window.location.host) {
      // Keep the query string: OpenReview links differ only by ?id=
      return 'out:' + link.host + link.pathname.replace(/\/$/, '') + link.search;
    }
    return null;
  }

  function onClick(e) {
    if (e.type === 'auxclick' && e.button !== 1) return; // middle click only
    var link = e.target.closest && e.target.closest('a[href]');
    var name = link && eventName(link);
    // count.js loads async and may be blocked; the link must work regardless.
    if (!name || !window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({
      path: name,
      title: link.textContent.trim().replace(/\s+/g, ' ').slice(0, 200),
      event: true
    });
  }

  document.addEventListener('click', onClick);
  document.addEventListener('auxclick', onClick);
})();
