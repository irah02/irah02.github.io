(function () {
  const root = document.documentElement;
  const toggle = document.getElementById("themeToggle");

  function syncLabel() {
    if (!toggle) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    toggle.textContent = isDark ? "Light" : "Dark";
    toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  }

  syncLabel();

  if (toggle) {
    toggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      syncLabel();
    });
  }
})();
