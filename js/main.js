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

  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      var hits = entries.filter(function (en) { return en.isIntersecting; });
      hits.sort(function (a, b) {
        var ra = a.target.getBoundingClientRect(), rb = b.target.getBoundingClientRect();
        return (ra.top - rb.top) || (ra.left - rb.left);
      });
      hits.forEach(function (en, i) {
        var el = en.target;
        io.unobserve(el);
        setTimeout(function () { el.classList.add("in"); }, i * 90);
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }
})();
