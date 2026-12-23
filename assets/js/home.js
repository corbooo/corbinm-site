import { reducedMotion } from "./shared.js";

const header = document.querySelector(".site-header");
const heroBackground = document.querySelector(".home__hero-background");

function updateHome() {
  const scroll = Math.max(0, window.scrollY);
  const progress = scroll / window.innerHeight;

  const trailOpacity = 1 - 0.8 * Math.min(progress, 1);

  document.body.style.setProperty("--trail-opacity", trailOpacity);

  const visibility = 1 - Math.min(1, Math.max(0, (progress - 0.3) / 0.7));

  heroBackground.style.setProperty("--hero-visibility", visibility);

  header.classList.toggle("is-visible", scroll > 250);

  const offset = reducedMotion.matches
    ? 0
    : Math.min(scroll, window.innerHeight * 1.3) * 0.55;

  heroBackground.style.setProperty("--hero-parallax", `${offset}px`);
}

window.addEventListener("scroll", updateHome, { passive: true });
window.addEventListener("resize", updateHome);
reducedMotion.addEventListener("change", updateHome);

updateHome();