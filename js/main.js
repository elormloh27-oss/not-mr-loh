(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");

  function setTheme(t, save) {
    root.dataset.theme = t;
    if (toggle) toggle.textContent = t === "dark" ? "Light" : "Dark";
    if (save) {
      try { localStorage.setItem("loh-theme", t); } catch (e) {}
    }
  }
  var saved = null;
  try { saved = localStorage.getItem("loh-theme"); } catch (e) {}
  setTheme(saved === "dark" ? "dark" : "light", false);
  if (toggle) {
    toggle.addEventListener("click", function () {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
  }

  var header = document.querySelector("header.site");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("solid", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  var menuBtn = document.getElementById("menu-btn");
  var nav = document.getElementById("main-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  var show = document.getElementById("hero-slideshow");
  if (show) {
    var slides = show.querySelectorAll(".slide");
    var caption = document.getElementById("slide-caption");
    var captions = [
      "Lasmid at Tidal Rave 2026. Open the post on Instagram to see all five frames.",
      "Davido at Tidal Rave 2026.",
      "Just Us Exclusive, Yaa Bitha.",
      "Fameye at Spirit Festival Ghana."
    ];
    var idx = 0, timer = null;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function go(n) {
      var prev = slides[idx];
      prev.classList.remove("active");
      prev.classList.add("leaving");
      idx = (n + slides.length) % slides.length;
      slides[idx].classList.add("active");
      if (caption && captions[idx]) caption.textContent = captions[idx];
      setTimeout(function () {
        prev.classList.add("reset");
        prev.classList.remove("leaving");
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { prev.classList.remove("reset"); });
        });
      }, 980);
    }
    function start() { if (!reduced && !timer) timer = setInterval(function () { go(idx + 1); }, 4200); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    show.addEventListener("mouseenter", stop);
    show.addEventListener("mouseleave", start);
    show.addEventListener("focusin", stop);
    show.addEventListener("focusout", start);
    start();
  }

  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  function revealEl(el, delay) {
    if (el.classList.contains("in")) return;
    setTimeout(function () { el.classList.add("in"); }, delay || 0);
  }
  function byPosition(a, b) {
    var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    return (ra.top - rb.top) || (ra.left - rb.left);
  }
  /* Scroll checker fallback: guarantees reveal on mobile browsers where
     IntersectionObserver callbacks can lag during momentum scrolling. */
  var ticking = false;
  function checkInView() {
    var hits = items.filter(function (el) {
      if (el.classList.contains("in")) return false;
      var r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.92 && r.bottom > 0;
    }).sort(byPosition);
    hits.forEach(function (el, i) { revealEl(el, i * 70); });
    ticking = false;
  }
  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(checkInView); }
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      var hits = entries.filter(function (en) { return en.isIntersecting; })
        .map(function (en) { return en.target; }).sort(byPosition);
      hits.forEach(function (el, i) { io.unobserve(el); revealEl(el, i * 70); });
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  checkInView();
})();
