// Filters project cards by discipline, status and context.
// The cards are ordinary HTML; this reads their data attributes:
//   data-disciplines="cybersecurity data-analytics"  data-status="completed"  data-context="academic"
// Choices are kept in the URL, so a filtered view can be shared:
//   projects/?discipline=cybersecurity
(function () {
  const browser = document.querySelector("[data-project-browser]");
  if (!browser) return;

  const cards = [...browser.querySelectorAll(".project-card")];
  const groups = [...browser.querySelectorAll(".project-group")];
  const buttons = [...browser.querySelectorAll("[data-discipline]")];
  const status = browser.querySelector("[data-filter-status]");
  const context = browser.querySelector("[data-filter-context]");
  const count = browser.querySelector("[data-filter-count]");
  const reset = browser.querySelector("[data-filter-reset]");
  let discipline = "all";

  function optionOrAll(select, value) {
    return [...select.options].some((option) => option.value === value) ? value : "all";
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    const wanted = params.get("discipline");
    discipline = buttons.some((button) => button.dataset.discipline === wanted) ? wanted : "all";
    status.value = optionOrAll(status, params.get("status"));
    context.value = optionOrAll(context, params.get("context"));
  }

  function writeUrl() {
    const url = new URL(location.href);
    Object.entries({ discipline, status: status.value, context: context.value }).forEach(([key, value]) => {
      if (value === "all") url.searchParams.delete(key);
      else url.searchParams.set(key, value);
    });
    history.replaceState(null, "", url);
  }

  function render() {
    let shown = 0;
    cards.forEach((card) => {
      const match =
        (discipline === "all" || card.dataset.disciplines.split(/\s+/).includes(discipline)) &&
        (status.value === "all" || card.dataset.status === status.value) &&
        (context.value === "all" || card.dataset.context === context.value);
      card.hidden = !match;
      if (match) shown += 1;
    });
    groups.forEach((group) => {
      group.hidden = !group.querySelector(".project-card:not([hidden])");
    });
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.discipline === discipline));
    });
    const filtered = discipline !== "all" || status.value !== "all" || context.value !== "all";
    reset.hidden = !filtered;
    count.textContent = shown
      ? `Showing ${shown} of ${cards.length} ${cards.length === 1 ? "project" : "projects"}`
      : "No projects match these filters yet.";
  }

  function update() { writeUrl(); render(); }

  buttons.forEach((button) => {
    button.addEventListener("click", () => { discipline = button.dataset.discipline; update(); });
  });
  status.addEventListener("change", update);
  context.addEventListener("change", update);
  reset.addEventListener("click", () => {
    discipline = status.value = context.value = "all";
    update();
    buttons[0].focus();
  });

  readUrl();
  render();
})();
