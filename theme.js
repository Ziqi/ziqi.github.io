(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById("theme-toggle");
  var langBtn = document.getElementById("lang-toggle");
  var savedTheme = null;
  var savedLang = null;
  try {
    savedTheme = localStorage.getItem("ziqi-theme");
    savedLang = localStorage.getItem("ziqi-lang");
  } catch (e) {}

  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    if (themeBtn) {
      themeBtn.textContent = t === "dark" ? "Light" : "Dark";
    }
  }

  function applyLang(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l === "zh" ? "zh-CN" : "en");
    if (langBtn) {
      langBtn.textContent = l === "en" ? "中文" : "EN";
    }
  }

  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark");
  applyLang(savedLang === "zh" || savedLang === "en" ? savedLang : "en");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("ziqi-theme", next);
      } catch (e) {}
    });
  }

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-lang") === "en" ? "zh" : "en";
      applyLang(next);
      try {
        localStorage.setItem("ziqi-lang", next);
      } catch (e) {}
    });
  }
})();
