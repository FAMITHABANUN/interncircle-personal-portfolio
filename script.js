"use strict";

document.documentElement.classList.add("js");

const header = document.querySelector(".site-header");
const progress = document.querySelector(".progress");
const toggle = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");
const navLinks = [...menu.querySelectorAll("a")];

/* Mobile navigation */
function setMenu(open) {
  menu.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

toggle.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!header.contains(event.target)) setMenu(false);
});

window.matchMedia("(min-width: 861px)").addEventListener("change", () => setMenu(false));

/* Scroll progress, header border and active link */
const sections = [...document.querySelectorAll("main section[id]")];

function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  header.classList.toggle("scrolled", window.scrollY > 10);

  const marker = window.innerHeight * 0.35;
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= marker) current = section;
  });
  if (max > 0 && window.scrollY >= max - 2) current = sections[sections.length - 1];

  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current.id}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

/* Reveal on scroll */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

/* Project filters */
const filters = document.querySelector(".filters");
const filterStatus = document.querySelector("#filter-status");
const projects = [...document.querySelectorAll(".project")];
filters.hidden = false;

filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));

  let shown = 0;
  projects.forEach((project) => {
    const match = button.dataset.filter === "all" || project.dataset.category.split(" ").includes(button.dataset.filter);
    project.hidden = !match;
    if (match) {
      project.classList.add("visible");
      shown += 1;
    }
  });
  filterStatus.textContent = `${shown} project${shown === 1 ? "" : "s"} shown`;
});

/* Copy profile links */
const copyStatus = document.querySelector("#copy-status");

if (navigator.clipboard && window.isSecureContext) {
  document.querySelectorAll(".copy-btn").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = "Copied ✓";
        copyStatus.textContent = "Link copied";
      } catch {
        button.textContent = "Copy failed";
        copyStatus.textContent = "Could not copy the link";
      }
      setTimeout(() => (button.textContent = "Copy Link"), 2000);
    });
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
