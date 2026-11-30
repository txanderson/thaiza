/* ==========================================================================
   carousel.js — Carrossel de depoimentos
   - troca automática (data-autoplay em ms), pausa ao passar o mouse,
     ao focar e quando a aba fica oculta
   - setas, pontos, teclado (← →) e gesto de arrastar no celular
   ========================================================================== */
(function () {
  "use strict";

  function Carousel(root) {
    this.root = root;
    this.track = root.querySelector(".carousel__track");
    this.slides = Array.prototype.slice.call(root.querySelectorAll(".carousel__slide"));
    this.dots = Array.prototype.slice.call(root.querySelectorAll(".carousel__dot"));
    this.prevBtn = root.querySelector(".carousel__arrow--prev");
    this.nextBtn = root.querySelector(".carousel__arrow--next");
    this.interval = parseInt(root.getAttribute("data-autoplay"), 10) || 0;
    this.index = 0;
    this.timer = null;
    this.paused = false;
    this.bind();
    this.goTo(0, true);
    this.play();
  }

  Carousel.prototype.goTo = function (i, instant) {
    var n = this.slides.length;
    this.index = (i + n) % n;
    if (instant) this.track.style.transition = "none";
    this.track.style.transform = "translateX(" + (-100 * this.index) + "%)";
    if (instant) {
      void this.track.offsetWidth;
      this.track.style.transition = "";
    }
    var self = this;
    this.slides.forEach(function (slide, k) {
      var active = k === self.index;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });
    this.dots.forEach(function (dot, k) {
      var active = k === self.index;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
      dot.tabIndex = active ? 0 : -1;
    });
  };

  Carousel.prototype.next = function () { this.goTo(this.index + 1); };
  Carousel.prototype.prev = function () { this.goTo(this.index - 1); };

  Carousel.prototype.play = function () {
    var self = this;
    this.stop();
    if (!this.interval || this.paused || window.Site.prefersReducedMotion()) return;
    this.timer = window.setInterval(function () { self.next(); }, this.interval);
  };

  Carousel.prototype.stop = function () {
    if (this.timer) window.clearInterval(this.timer);
    this.timer = null;
  };

  /** Reinicia a contagem após uma ação do usuário. */
  Carousel.prototype.restart = function () {
    if (!this.paused) this.play();
  };

  Carousel.prototype.bind = function () {
    var self = this;

    if (this.prevBtn) this.prevBtn.addEventListener("click", function () { self.prev(); self.restart(); });
    if (this.nextBtn) this.nextBtn.addEventListener("click", function () { self.next(); self.restart(); });

    this.dots.forEach(function (dot, k) {
      dot.addEventListener("click", function () { self.goTo(k); self.restart(); });
    });

    this.root.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { self.next(); self.restart(); }
      if (e.key === "ArrowLeft") { self.prev(); self.restart(); }
    });

    // pausa enquanto o usuário interage
    function pause() { self.paused = true; self.stop(); }
    function resume() { self.paused = false; self.play(); }
    this.root.addEventListener("mouseenter", pause);
    this.root.addEventListener("mouseleave", resume);
    this.root.addEventListener("focusin", pause);
    this.root.addEventListener("focusout", function (e) {
      if (!self.root.contains(e.relatedTarget)) resume();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) self.stop(); else self.restart();
    });

    // gesto de arrastar (toque)
    var startX = 0, startY = 0, tracking = false;
    this.root.addEventListener("touchstart", function (e) {
      var t = e.touches[0];
      startX = t.clientX; startY = t.clientY; tracking = true;
      self.stop();
    }, { passive: true });
    this.root.addEventListener("touchend", function (e) {
      if (!tracking) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - startX, dy = t.clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) self.next(); else self.prev();
      }
      self.restart();
    }, { passive: true });
  };

  function initCarousels() {
    document.querySelectorAll("[data-carousel]").forEach(function (el) {
      new Carousel(el);
    });
  }

  window.Site.register("carousel", initCarousels);
})();
