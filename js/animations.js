/* ==========================================================================
   animations.js — Liga as animações (balões e WhatsApp) somente quando o
   elemento está visível na tela, como o Wix fazia. Economiza processamento.
   ========================================================================== */
(function () {
  "use strict";

  function initAnimations() {
    var items = document.querySelectorAll(".anim-breathe, .anim-pulse");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-inview"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle("is-inview", entry.isIntersecting);
      });
    }, { rootMargin: "50px" });

    items.forEach(function (el) { observer.observe(el); });
  }

  window.Site.register("animations", initAnimations);
})();
