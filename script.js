"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-navigation");
const compactNavigation = window.matchMedia("(max-width: 800px)");

function setMenuOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
  navigation.hidden = compactNavigation.matches && !open;
}

menuToggle.hidden = false;
setMenuOpen(false);
menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
compactNavigation.addEventListener("change", () => setMenuOpen(false));
navigation.addEventListener("click", (event) => {
  if (event.target.closest('a[href^="#"]')) {
    setMenuOpen(false);
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

const filters = document.querySelector(".project-filters");
const filterButtons = [...filters.querySelectorAll("[data-filter]")];
const projectCards = [...document.querySelectorAll(".project-card")];
const filterStatus = document.querySelector("#filter-status");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  const selectedFilter = button.dataset.filter;
  for (const filterButton of filterButtons) {
    const active = filterButton === button;
    filterButton.classList.toggle("is-active", active);
    filterButton.setAttribute("aria-pressed", String(active));
  }
  for (const card of projectCards) {
    card.hidden = selectedFilter !== "all" && card.dataset.category !== selectedFilter;
  }
  const visibleCount = projectCards.filter((card) => !card.hidden).length;
  filterStatus.textContent = `${visibleCount} ${visibleCount === 1 ? "project" : "projects"} shown.`;
});

const sectionLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const navigationSections = sectionLinks.map((link) => document.querySelector(link.getAttribute("href")));
const visibleSections = new Set();

const sectionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      visibleSections.add(entry.target.id);
    } else {
      visibleSections.delete(entry.target.id);
    }
  }
  const activeSection = navigationSections.find((section) => visibleSections.has(section.id));
  for (const link of sectionLinks) {
    if (activeSection && link.hash === `#${activeSection.id}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}, { rootMargin: "-15% 0px -45% 0px" });

navigationSections.forEach((section) => sectionObserver.observe(section));
