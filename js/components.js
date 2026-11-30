/* ==========================================================================
   components.js — Botão "voltar ao topo"
   ========================================================================== */
(function () {
  "use strict";

  function initBackToTop() {
    var btn = document.querySelector(".back-to-top");
    if (!btn) return;

    function update() {
      btn.classList.toggle("is-visible", window.scrollY > 300);
    }

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: window.Site.prefersReducedMotion() ? "auto" : "smooth" });
      var logo = document.querySelector(".site-header__logo");
      if (logo) logo.focus({ preventScroll: true });
    });

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  window.Site.register("components", initBackToTop);
})();
