const searchInput = document.querySelector("#searchInput");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const cards = [...document.querySelectorAll(".activity-card")];
const activityGrid = document.querySelector("#activityGrid");
const activityCount = document.querySelector("#activityCount");
const emptyState = document.querySelector("#emptyState");

let activeFilter = "all";

function normalizeText(value) {
  return value.trim().toLocaleLowerCase("ar");
}

function applyFilters() {
  const searchTerm = normalizeText(searchInput.value);
  let visibleCount = 0;

  cards.forEach((card) => {
    const categories = card.dataset.category.split(" ");
    const title = normalizeText(card.dataset.title);
    const matchesFilter = activeFilter === "all" || categories.includes(activeFilter);
    const matchesSearch = !searchTerm || title.includes(searchTerm);
    const isVisible = matchesFilter && matchesSearch;

    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  activityCount.textContent = `${visibleCount} ${visibleCount === 1 ? "نشاط" : "أنشطة"}`;
  activityGrid.hidden = visibleCount === 0;
  emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;

    filterButtons.forEach((chip) => {
      const isActive = chip === button;
      chip.classList.toggle("active", isActive);
      chip.setAttribute("aria-pressed", String(isActive));
    });

    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);
