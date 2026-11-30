/* ==========================================================================
   main.js — Inicialização geral
   Os demais módulos (navigation, carousel, animations, components) se
   registram em window.Site e são iniciados aqui, depois do HTML carregado.
   ========================================================================== */
(function () {
  "use strict";

  var Site = (window.Site = window.Site || {});
  Site.modules = Site.modules || [];

  /** Registra uma função de inicialização. */
  Site.register = function (name, init) {
    Site.modules.push({ name: name, init: init });
  };

  /** Verdadeiro quando o usuário pediu menos movimento no sistema. */
  Site.prefersReducedMotion = function () {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  function start() {
    document.documentElement.classList.remove("no-js");
    Site.modules.forEach(function (mod) {
      try {
        mod.init();
      } catch (err) {
        console.error("[Site] Falha ao iniciar o módulo " + mod.name, err);
      }
    });
  }

  // Scripts com "defer" rodam antes do DOMContentLoaded (readyState
  // "interactive"); esperamos todos os módulos se registrarem.
  if (document.readyState !== "complete") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
