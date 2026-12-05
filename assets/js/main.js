(function () {
  "use strict";

  // Menu on small screens
  var btn = document.querySelector(".menu-btn");
  if (btn) {
    var setOpen = function (open) {
      btn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("nav-open", open);
    };
    btn.addEventListener("click", function () {
      setOpen(btn.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        btn.focus();
      }
    });
    window.matchMedia("(min-width: 900px)").addEventListener("change", function (m) {
      if (m.matches) setOpen(false);
    });
  }

  // Photo viewer
  var dlg = document.querySelector(".lightbox");
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-full]"));
  if (!dlg || typeof dlg.showModal !== "function" || !items.length) return;

  // One entry per photo: the same picture can appear twice on a page.
  var photos = [];
  items.forEach(function (el) {
    var src = el.getAttribute("data-full");
    if (photos.indexOf(src) === -1) photos.push(src);
  });
  var meta = {};
  items.forEach(function (el) {
    var src = el.getAttribute("data-full");
    if (!meta[src]) meta[src] = { caption: el.getAttribute("data-caption") || "", alt: el.querySelector("img").alt };
  });

  var img = dlg.querySelector("img");
  var cap = dlg.querySelector(".lightbox__cap");
  var count = dlg.querySelector(".lightbox__count");
  var index = 0;
  var opener = null;
  if (photos.length < 2) dlg.classList.add("lightbox--single");

  function show(i) {
    index = (i + photos.length) % photos.length;
    var src = photos[index];
    img.src = src;
    img.alt = meta[src].alt;
    cap.textContent = meta[src].caption;
    count.textContent = "Photo " + (index + 1) + " of " + photos.length;
  }

  items.forEach(function (el) {
    el.addEventListener("click", function () {
      opener = el;
      show(photos.indexOf(el.getAttribute("data-full")));
      dlg.showModal();
    });
  });
  dlg.querySelector("[data-prev]").addEventListener("click", function () { show(index - 1); });
  dlg.querySelector("[data-next]").addEventListener("click", function () { show(index + 1); });
  dlg.querySelector("[data-close]").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (e) {
    if (photos.length < 2) return;
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
  dlg.addEventListener("close", function () {
    img.removeAttribute("src");
    if (opener) opener.focus();
  });
})();
