(function () {
  "use strict";

  var navToggle = document.getElementById("navToggle");
  var sidebarNav = document.getElementById("sidebarNav");
  var toTop = document.getElementById("toTop");
  var navLinks = document.querySelectorAll(".sidebar-nav .nav-link");
  var sections = [];

  navLinks.forEach(function (link) {
    var id = link.getAttribute("href");
    if (id && id.charAt(0) === "#") {
      var el = document.querySelector(id);
      if (el) sections.push({ id: id.slice(1), el: el, link: link });
    }
  });

  function setNavOpen(open) {
    if (!navToggle || !sidebarNav) return;
    navToggle.classList.toggle("is-open", open);
    sidebarNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
  }

  if (navToggle && sidebarNav) {
    navToggle.addEventListener("click", function () {
      var open = !sidebarNav.classList.contains("is-open");
      setNavOpen(open);
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.matchMedia("(max-width: 900px)").matches) {
          setNavOpen(false);
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNavOpen(false);
    });
  }

  function updateActiveNav() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var pad = 120;
    var current = null;

    for (var i = sections.length - 1; i >= 0; i--) {
      if (sections[i].el.offsetTop <= y + pad) {
        current = sections[i];
        break;
      }
    }

    navLinks.forEach(function (link) {
      link.classList.remove("is-active");
    });

    if (current && current.link) {
      current.link.classList.add("is-active");
    }
  }

  if (sections.length) {
    window.addEventListener("scroll", updateActiveNav, { passive: true });
    updateActiveNav();
  }

  if (toTop) {
    function updateToTop() {
      var y = window.scrollY || document.documentElement.scrollTop;
      toTop.classList.toggle("is-hidden", y < 360);
    }

    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", updateToTop, { passive: true });
    updateToTop();
  }

  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.06 }
    );

    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
