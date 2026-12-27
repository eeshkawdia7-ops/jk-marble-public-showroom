const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-photo]").forEach((slot) => {
  const image = new Image();
  image.className = "marble-photo";
  image.alt = slot.dataset.alt || "JK MARBLE stone photograph";
  image.decoding = "async";
  image.loading = slot.dataset.photo === "hero.png" ? "eager" : "lazy";
  image.addEventListener("load", () => {
    slot.prepend(image);
    slot.classList.add("has-photo");
  }, { once: true });
  image.src = `/images/${encodeURIComponent(slot.dataset.photo)}`;
});

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  mainNav.classList.toggle("is-open", open);
});
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}));

const ideaForm = document.querySelector("#idea-search");
const ideaInput = document.querySelector("#idea-query");
const ideaCards = [...document.querySelectorAll(".idea-card")];
const searchFeedback = document.querySelector("#search-feedback");
const noResults = document.querySelector("#no-results");
ideaForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = ideaInput.value.trim();
  const query = value.toLowerCase();
  let shown = 0;
  for (const card of ideaCards) {
    const matched = !query || `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(query);
    card.hidden = !matched;
    if (matched) shown += 1;
  }
  noResults.hidden = shown > 0;
  searchFeedback.textContent = value ? `${shown} ${shown === 1 ? "idea" : "ideas"} found` : "Showing all ideas";
});

document.querySelector("#year").textContent = new Date().getFullYear();

if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const hero = document.querySelector(".hero");
  const stage = document.querySelector(".hero-stage");
  hero.addEventListener("pointermove", (event) => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    stage.style.transform = `rotateY(${x * 5}deg) rotateX(${y * -4}deg)`;
  });
  hero.addEventListener("pointerleave", () => { stage.style.transform = "rotateY(-8deg) rotateX(2deg)"; });
}

if (!reducedMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.1 });
  document.querySelectorAll(".collection, .ideas, .approach, .enquiry").forEach((section) => {
    section.classList.add("reveal-ready");
    observer.observe(section);
  });
}

