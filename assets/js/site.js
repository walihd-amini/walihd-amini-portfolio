// Mobile menu, current-section highlight, copy buttons and accurate page counts.
(function () {
  window.addEventListener("load", function () {
    setTimeout(function () { document.documentElement.classList.add("is-loaded"); }, 500);
  });

  // The analytics script counts any address change as a new page view. Section
  // links and the skill filters only change the end of the address, so this keeps
  // those changes from reaching it. It must run before the script starts.
  if (window.navigation) {
    navigation.addEventListener("navigate", function (event) {
      const samePage = new URL(event.destination.url).pathname === location.pathname;
      if (event.destination.sameDocument && samePage) event.stopImmediatePropagation();
    });
  }

  const menuButton = document.querySelector("[data-menu-button]");
  const nav = document.getElementById("site-nav");

  if (menuButton && nav) {
    const setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
    };
    menuButton.addEventListener("click", function () {
      setOpen(menuButton.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        menuButton.focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (!event.target.closest(".site-header")) setOpen(false);
    });
  }

  // Homepage only: links that point at a section on this page.
  const sectionLinks = new Map();
  document.querySelectorAll('#site-nav a[href^="#"]').forEach(function (link) {
    const section = document.getElementById(link.hash.slice(1));
    if (section && section.matches("section")) sectionLinks.set(section, link);
  });
  if (sectionLinks.size) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        const link = sectionLinks.get(entry.target);
        if (entry.isIntersecting) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-30% 0px -69% 0px" });
    sectionLinks.forEach(function (link, section) { observer.observe(section); });
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    const label = button.textContent;
    const status = document.getElementById(button.dataset.copyStatus);
    button.addEventListener("click", async function () {
      let message = "Copied";
      try { await navigator.clipboard.writeText(button.dataset.copy); }
      catch { message = "Copy failed. Select the address instead."; }
      button.textContent = message;
      if (status) status.textContent = message;
      setTimeout(function () {
        button.textContent = label;
        if (status) status.textContent = "";
      }, 2500);
    });
  });
})();
