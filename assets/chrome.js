// installngo.com: the shared top bar (menu button on phones, Products and Company menus).
(function () {
  var btn = document.querySelector(".ig-menu-btn");
  var nav = document.getElementById("ig-nav");
  if (!btn || !nav) return;
  var dds = nav.querySelectorAll(".ig-dd");
  var closeDds = function (except) {
    dds.forEach(function (d) { if (d !== except) { d.classList.remove("is-open"); d.querySelector(".ig-dd__btn").setAttribute("aria-expanded", "false"); } });
  };
  var set = function (open) {
    nav.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  };
  btn.addEventListener("click", function () { set(!nav.classList.contains("is-open")); });
  dds.forEach(function (d) {
    var b = d.querySelector(".ig-dd__btn");
    b.addEventListener("click", function () {
      var open = !d.classList.contains("is-open");
      closeDds(d); d.classList.toggle("is-open", open); b.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  nav.addEventListener("click", function (ev) { if (ev.target.closest("a")) { set(false); closeDds(); } });
  document.addEventListener("click", function (ev) { if (!ev.target.closest(".ig-dd")) closeDds(); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") { set(false); closeDds(); } });
})();
