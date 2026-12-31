// Loaded in <head> without defer so the saved theme applies before first paint.
(function () {
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  root.classList.add("js");

  // Storage can be blocked by privacy settings; the toggle still works for the visit.
  function savedTheme() {
    try { return localStorage.getItem("theme"); } catch { return null; }
  }
  function saveTheme(theme) {
    try { localStorage.setItem("theme", theme); } catch { /* not saved */ }
  }

  const saved = savedTheme();
  if (saved === "light" || saved === "dark") root.dataset.theme = saved;

  function currentTheme() {
    return root.dataset.theme || (systemDark.matches ? "dark" : "light");
  }

  document.addEventListener("DOMContentLoaded", function () {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;

    function updateLabel() {
      button.textContent = currentTheme() === "dark" ? "Light mode" : "Dark mode";
    }
    button.addEventListener("click", function () {
      root.dataset.theme = currentTheme() === "dark" ? "light" : "dark";
      saveTheme(root.dataset.theme);
      updateLabel();
    });
    systemDark.addEventListener("change", updateLabel);
    updateLabel();
  });
})();
