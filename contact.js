(function () {
  var $ = function (id) { return document.getElementById(id); };

  function dict(key) {
    var l = document.documentElement.lang === "en" ? "en" : "nl";
    return (window.SOS_T && window.SOS_T[l][key]) || "";
  }

  var signup = $("signup"), track = $("track"), general = $("general");
  var slides = track.children;

  function go(n) {
    track.style.transform = "translateX(-" + (n * 100) + "%)";
    for (var i = 0; i < slides.length; i++) {
      if (i === n) slides[i].removeAttribute("inert"); else slides[i].setAttribute("inert", "");
    }
    var f = slides[n].querySelector("input:not([type=hidden]),button");
    if (f && n > 0) setTimeout(function () { f.focus({ preventScroll: true }); }, 350);
  }

  if (location.hash === "#inschrijven") {
    general.hidden = true; signup.hidden = false;
    $("pageTitle").hidden = true;
    go(0);
  }
  window.addEventListener("hashchange", function () { location.reload(); });

  signup.addEventListener("click", function (e) {
    var g = e.target.getAttribute && e.target.getAttribute("data-go");
    if (g === null || g === undefined) return;
    if (g === "high") return go(slides.length - 1);
    if (g === "3" && !$("biz").value.trim()) { $("biz").focus(); return; }
    if (g === "4" && !$("started").value.trim()) { $("started").focus(); return; }
    if (g === "5" && !priority) { $("scale").querySelector("button").focus(); return; }
    go(+g);
  });

  var priority = "";
  $("scale").addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("button[data-val]");
    if (!b) return;
    priority = b.getAttribute("data-val");
    $("scale").querySelectorAll("button").forEach(function (x) {
      x.setAttribute("aria-checked", x === b ? "true" : "false");
    });
  });

  [["biz", "3"], ["started", "4"]].forEach(function (p) {
    $(p[0]).addEventListener("keydown", function (e) {
      if (e.key === "Enter") { e.preventDefault(); signup.querySelector('[data-go="' + p[1] + '"]').click(); }
    });
  });

  var sForm = $("signupForm"), sStatus = $("signupStatus");
  sForm.addEventListener("submit", function (e) {
    e.preventDefault();
    sStatus.textContent = "";
    $("bizOut").value = $("biz").value.trim();
    $("startedOut").value = $("started").value.trim();
    $("priorityOut").value = priority;
    fetch(sForm.action, {
      method: "POST",
      body: new FormData(sForm),
      headers: { Accept: "application/json" }
    }).then(function (r) {
      if (!r.ok) throw new Error();
      go(slides.length - 2);
    }).catch(function () {
      sStatus.setAttribute("data-i", "c_err");
      sStatus.textContent = dict("c_err");
    });
  });
})();
