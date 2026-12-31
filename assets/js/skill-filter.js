// Searches and filters the skill cards on the expertise page.
// Search looks at everything in a card, including the closed details.
// Choices are kept in the URL, so a view can be shared:
//   expertise/?discipline=cybersecurity&q=records
(function () {
  const browser = document.querySelector("[data-skill-browser]");
  if (!browser) return;

  const normalize = (text) => text.toLowerCase().replace(/\s+/g, " ").trim();
  const cards = [...browser.querySelectorAll(".skill-card")].map((element) => ({
    element,
    title: normalize(element.querySelector("summary").textContent),
    text: normalize(element.textContent + " " + element.closest(".skill-category").querySelector("h2").textContent),
    disciplines: element.dataset.disciplines.split(/\s+/),
    openedBySearch: false,
  }));
  const categories = [...browser.querySelectorAll(".skill-category")];
  const buttons = [...browser.querySelectorAll("button[data-discipline]")];
  const search = browser.querySelector("[data-skill-search]");
  const count = browser.querySelector("[data-filter-count]");
  const reset = browser.querySelector("[data-filter-reset]");
  let discipline = "all";

  function readUrl() {
    const params = new URLSearchParams(location.search);
    const wanted = params.get("discipline");
    if (buttons.some((button) => button.dataset.discipline === wanted)) discipline = wanted;
    search.value = params.get("q") || "";
  }

  function writeUrl() {
    const url = new URL(location.href);
    const query = search.value.trim();
    if (discipline === "all") url.searchParams.delete("discipline");
    else url.searchParams.set("discipline", discipline);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    history.replaceState(null, "", url);
  }

  function render() {
    const words = normalize(search.value).split(" ").filter(Boolean);
    let shown = 0;
    cards.forEach((card) => {
      const match =
        (discipline === "all" || card.disciplines.includes(discipline)) &&
        words.every((word) => card.text.includes(word));
      card.element.hidden = !match;
      if (match) shown += 1;

      // Open a card when the match is inside it, and close it again afterwards.
      const matchIsInside = match && words.length > 0 && !words.every((word) => card.title.includes(word));
      if (matchIsInside && !card.element.open) {
        card.element.open = true;
        card.openedBySearch = true;
      } else if (!matchIsInside && card.openedBySearch) {
        card.element.open = false;
        card.openedBySearch = false;
      }
    });
    categories.forEach((category) => {
      category.hidden = !category.querySelector(".skill-card:not([hidden])");
    });
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.discipline === discipline));
    });
    reset.hidden = discipline === "all" && words.length === 0;
    count.textContent = shown
      ? `Showing ${shown} of ${cards.length} skills`
      : "No skills match. Try another word or discipline.";
  }

  function update() { writeUrl(); render(); }

  search.addEventListener("input", update);
  buttons.forEach((button) => {
    button.addEventListener("click", () => { discipline = button.dataset.discipline; update(); });
  });
  reset.addEventListener("click", () => {
    discipline = "all";
    search.value = "";
    update();
    search.focus();
  });

  readUrl();
  render();
})();
