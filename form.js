(function () {
  function dict(key) {
    var l = document.documentElement.lang === "en" ? "en" : "nl";
    return (window.SOS_T && window.SOS_T[l][key]) || "";
  }
  document.querySelectorAll("form[data-ajax]").forEach(function (form) {
    var status = form.querySelector(".status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      status.textContent = "";
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (r) {
        if (!r.ok) throw new Error();
        form.reset();
        status.setAttribute("data-i", "c_ok");
        status.textContent = dict("c_ok");
      }).catch(function () {
        status.setAttribute("data-i", "c_err");
        status.textContent = dict("c_err");
      });
    });
  });
})();
