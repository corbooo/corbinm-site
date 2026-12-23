import { reducedMotion } from "./shared.js";

const header = document.querySelector(".site-header");
const heroBackground = document.querySelector(".home__hero-background");
const ambientBackground = document.querySelector(".ambient-background");

function updateHome() {
  const scroll = Math.max(0, window.scrollY);
  const progress = Math.min(scroll / window.innerHeight, 1);

  header.classList.toggle("is-visible", scroll > 250);

  const trailOpacity = 1 - progress * 0.8;
  const visibility = Math.min(1, (1 - progress) / 0.7);
  const offset = reducedMotion.matches
    ? 0
    : Math.min(scroll, window.innerHeight * 1.3) * 0.55;

  ambientBackground?.style.setProperty("--trail-opacity", trailOpacity);

  heroBackground.style.setProperty("--hero-visibility", visibility);
  heroBackground.style.setProperty("--hero-parallax", `${offset}px`);
}

window.addEventListener("scroll", updateHome, { passive: true });
window.addEventListener("resize", updateHome);
reducedMotion.addEventListener("change", updateHome);

updateHome();