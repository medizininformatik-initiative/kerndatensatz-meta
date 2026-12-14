// MII template override of the base template's language-redirect landing script.
//
// WHY THIS OVERRIDE EXISTS: fhir2.base.template 0.1.0 (the pinned base release)
// ships a lang-redirects.js whose `return` is misplaced INSIDE the for-loop but
// OUTSIDE the language-match `if`. As a result the loop always exits after
// checking only the first language: a browser whose language is the first one
// (en) is redirected, but a browser in ANY other language (e.g. de-DE) hits
// `return` with no redirect and no fallback, and is left on the blank root
// landing page (a perceived 404 — the root only works if the user manually
// appends /en/ or /de/). The bug is already fixed on fhir2.base.template `main`,
// but base has not cut a new release, so this template carries the corrected
// version until a fixed base release is available (the dependency checker
// watches fhir2.base.template and will flag the bump). This file overrides
// content/assets/js/lang-redirects.js from the base at equal path.
//
// The corrected logic: redirect + return only on a language MATCH, and fall
// through to the default (first) language after the loop when nothing matched.
// Preserves the query string + hash (suffix), like base `main`.
//
// LANGUAGE SOURCE (#45): IG Publisher 3.x writes the languages onto the root
// redirect page as `<body data-langs="en,de">`; IG Publisher 2.x wrote an inline
// `<script>langs=["en","de"]</script>` global instead. Both are read here —
// `data-langs` first, the 2.x global as the fallback — so the root pages
// redirect under either publisher. Everything is wrapped in an IIFE on purpose:
// a top-level `var langs` in a classic script IS `window.langs`, and would
// overwrite the 2.x global before the fallback could read it.
// fhir2.base.template 1.1.0 reads `data-langs` only; when the base pin moves to
// a release carrying both fixes, delete this file.
(function () {
  function readLangs() {
    // document.body is null if a 2.x page loads this script from <head>.
    var attr = document.body ? document.body.getAttribute('data-langs') : null;
    if (attr) {
      var fromAttr = attr.split(',').map(function (l) { return l.trim(); })
        .filter(function (l) { return l !== ''; });
      if (fromAttr.length > 0) return fromAttr;
    }
    if (Array.isArray(window.langs) && window.langs.length > 0) return window.langs; // IG Publisher 2.x
    return [];
  }

  function doRedirect(langs) {
    var userLang = navigator.language || navigator.userLanguage || '';
    var path = window.location.pathname;
    var pageName = path.substring(path.lastIndexOf('/') + 1);
    var suffix = window.location.search + window.location.hash;
    for (var i = 0; i < langs.length; i++) {
      if ((userLang == langs[i]) || userLang.startsWith(langs[i] + "-")) {
        window.location.replace(langs[i] + "/" + pageName + suffix);
        return;
      }
    }
    window.location.replace(langs[0] + "/" + pageName + suffix);
  }

  var langs = readLangs();
  if (langs.length > 0) doRedirect(langs);
})();
