(function () {
  var root = document.documentElement;
  var btn = document.getElementById("theme-toggle");
  var saved = null;
  try {
    saved = localStorage.getItem("ziqi-theme");
  } catch (e) {}
  var initial = saved === "light" || saved === "dark" ? saved : "dark";
  function apply(theme) {
    root.setAttribute("data-theme", theme);
    if (btn) {
      btn.textContent = theme === "dark" ? "Light" : "Dark";
    }
  }
  apply(initial);
  if (btn) {
    btn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      apply(next);
      try {
        localStorage.setItem("ziqi-theme", next);
      } catch (e) {}
    });
  }
})();
