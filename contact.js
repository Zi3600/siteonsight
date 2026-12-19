(function () {
  var $ = function (id) { return document.getElementById(id); };

  function dict(key) {
    var l = document.documentElement.lang === "en" ? "en" : "nl";
    return (window.SOS_T && window.SOS_T[l][key]) || "";
  }

  var signup = $("signup"), track = $("track"), wrap = $("wrap"), main = $("pageMain");
  var slides = track.children;

  function go(n) {
    track.style.transform = "translateX(-" + (n * 100) + "%)";
    for (var i = 0; i < slides.length; i++) {
      if (i === n) slides[i].removeAttribute("inert"); else slides[i].setAttribute("inert", "");
    }
    window.scrollTo(0, 0);
  }

  if (location.hash === "#inschrijven") {
    wrap.hidden = true; signup.hidden = false;
    main.classList.add("signup-mode");
    go(0);
  }
  window.addEventListener("hashchange", function () { location.reload(); });

  var boxes = $("checks").querySelectorAll("input"), next = $("qualNext");
  function sync() {
    var all = true;
    boxes.forEach(function (c) { if (!c.checked) all = false; });
    next.disabled = !all;
  }
  boxes.forEach(function (c) { c.addEventListener("change", sync); });
  sync();
  next.addEventListener("click", function () {
    if (next.disabled) return;
    go(1);
    var f = slides[1].querySelector("input:not([type=hidden])");
    if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 350);
  });

  var sForm = $("signupForm"), sStatus = $("signupStatus");
  sForm.addEventListener("submit", function (e) {
    e.preventDefault();
    sStatus.textContent = "";
    fetch(sForm.action, {
      method: "POST",
      body: new FormData(sForm),
      headers: { Accept: "application/json" }
    }).then(function (r) {
      if (!r.ok) throw new Error();
      go(slides.length - 1);
    }).catch(function () {
      sStatus.setAttribute("data-i", "c_err");
      sStatus.textContent = dict("c_err");
    });
  });
})();
