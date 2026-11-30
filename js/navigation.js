/* ==========================================================================
   navigation.js — Menu principal, menu móvel e destaque da seção atual
   ========================================================================== */
(function () {
  "use strict";

  function initNavigation() {
    var toggle = document.querySelector(".menu-toggle");
    var menu = document.getElementById("mobile-menu");
    var closeBtn = menu ? menu.querySelector(".mobile-menu__close") : null;
    var allLinks = document.querySelectorAll(".main-nav__link, .mobile-menu__link");
    var lastFocus = null;

    /* ---------- Menu móvel ---------- */
    function openMenu() {
      lastFocus = document.activeElement;
      menu.hidden = false;
      // força o navegador a aplicar o estado inicial antes da transição
      void menu.offsetWidth;
      menu.classList.add("is-open");
      document.body.classList.add("menu-open");
      toggle.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    }

    function closeMenu(restoreFocus) {
      menu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      window.setTimeout(function () {
        if (!menu.classList.contains("is-open")) menu.hidden = true;
      }, 300);
      if (restoreFocus !== false && lastFocus) lastFocus.focus();
    }

    if (toggle && menu && closeBtn) {
      toggle.addEventListener("click", openMenu);
      closeBtn.addEventListener("click", function () { closeMenu(); });

      menu.addEventListener("click", function (e) {
        if (e.target.closest("a")) closeMenu(false);
      });

      document.addEventListener("keydown", function (e) {
        if (menu.hidden) return;
        if (e.key === "Escape") {
          closeMenu();
        } else if (e.key === "Tab") {
          // mantém o foco dentro do menu aberto
          var focusables = menu.querySelectorAll("a, button");
          var first = focusables[0];
          var last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      });

      // Ao voltar para o desktop, garante o menu fechado
      window.matchMedia("(min-width: 1000px)").addEventListener("change", function (mq) {
        if (mq.matches && !menu.hidden) closeMenu(false);
      });
    }

    /* ---------- Destaque do item do menu conforme a rolagem ---------- */
    var ids = ["inicio", "sobre", "metodologia", "avaliacoes", "contato"];
    var sections = ids
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    function setActive(id) {
      allLinks.forEach(function (link) {
        var active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    function updateActive() {
      var header = document.querySelector(".site-header");
      var offset = (header ? header.offsetHeight : 0) + 40;
      var current = ids[0];
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top - offset <= 0) current = section.id;
      });
      // no fim da página, destaca a última seção
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    }

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        updateActive();
        ticking = false;
      });
    }, { passive: true });
    window.addEventListener("resize", updateActive);
    updateActive();
  }

  window.Site.register("navigation", initNavigation);
})();
