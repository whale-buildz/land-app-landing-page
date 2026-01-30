"use strict";

/* =====================================================
   APP ENTRY
===================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initSmoothScroll();
  initScrollSpy();
  initThemeToggle();
  initRevealAnimations();
  initPlugins();
  initPreloader();
});

/* =====================================================
   DOM CACHE
===================================================== */
const DOM = {
  navbar: document.querySelector(".navbar-area"),
  navLinks: document.querySelectorAll("[data-scroll-nav]"),
  sections: document.querySelectorAll("[data-scroll-index]"),
  navCollapse: document.querySelector(".navbar-collapse"),
  preloader: document.querySelector(".preloader"),
  themeToggle: document.querySelector(".theme-toggle"),
  root: document.documentElement,
};

/* =====================================================
   HELPERS
===================================================== */
const getNavbarOffset = () => (DOM.navbar ? DOM.navbar.offsetHeight : 0);

/* =====================================================
   NAVBAR + SCROLLSPY
===================================================== */
function initNavbar() {
  if (!DOM.navbar) return;

  window.addEventListener("scroll", () => {
    DOM.navbar.classList.toggle("sticky", window.scrollY >= 20);
    updateScrollSpy();
  });
}

function initScrollSpy() {
  updateScrollSpy();
}

function updateScrollSpy() {
  let current = null;

  DOM.sections.forEach((section) => {
    const offsetTop = section.offsetTop - getNavbarOffset() - 20;
    if (window.scrollY >= offsetTop) {
      current = section.dataset.scrollIndex;
    }
  });

  DOM.navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.scrollNav === current);
  });
}

/* =====================================================
   SMOOTH SCROLL
===================================================== */
function initSmoothScroll() {
  DOM.navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();

      const index = link.dataset.scrollNav;
      const target = document.querySelector(`[data-scroll-index="${index}"]`);
      if (!target) return;

      const y =
        target.getBoundingClientRect().top +
        window.pageYOffset -
        getNavbarOffset();

      window.scrollTo({ top: y, behavior: "smooth" });

      // Close mobile menu
      if (DOM.navCollapse?.classList.contains("show")) {
        new bootstrap.Collapse(DOM.navCollapse).hide();
      }
    });
  });
}

/* =====================================================
   THEME TOGGLE (DARK MODE)
===================================================== */
function initThemeToggle() {
  if (!DOM.themeToggle) return;

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    DOM.root.setAttribute("data-theme", "dark");
  }

  DOM.themeToggle.addEventListener("click", () => {
    const isDark = DOM.root.getAttribute("data-theme") === "dark";

    if (isDark) {
      DOM.root.removeAttribute("data-theme");
      localStorage.setItem("theme", "light");
    } else {
      DOM.root.setAttribute("data-theme", "dark");
      localStorage.setItem("theme", "dark");
    }
  });
}

/* =====================================================
   REVEAL ANIMATIONS (CSS + IntersectionObserver)
===================================================== */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* =====================================================
   PLUGINS
===================================================== */
function initPlugins() {
  // Venobox
  if (window.VenoBox) {
    new VenoBox({
      selector: ".venobox",
      spinner: "wave",
    });
  }

  // Tiny Slider
  if (window.tns) {
    setTimeout(() => {
      tns({
        container: ".testimonial-active",
        items: 1,
        slideBy: "page",
        mouseDrag: true,
        autoplay: false,
        nav: false,
        controlsText: [
          '<i class="fas fa-chevron-left prev"></i>',
          '<i class="fas fa-chevron-right next"></i>',
        ],
      });
    }, 300);
  }
}

/* =====================================================
   PRELOADER
===================================================== */
function initPreloader() {
  if (!DOM.preloader) return;

  window.addEventListener("load", () => {
    DOM.preloader.style.opacity = "0";
    DOM.preloader.style.pointerEvents = "none";

    setTimeout(() => {
      DOM.preloader.remove();
      document.body.style.overflow = "auto";
    }, 300);
  });
}
