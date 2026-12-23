import { reducedMotion } from "./shared.js";

const header = document.querySelector(".site-header");
const heroBackground = document.querySelector(".home__hero-background");
const ambientBackground = document.querySelector(".ambient-background");

function updateHome() {
  const scroll = Math.max(0, window.scrollY);
  const progress = scroll / window.innerHeight;

  header.classList.toggle("is-visible", progress > 0.5);

  const trailOpacity = 1 - Math.min(progress, 1) * 0.8;
  const visibility = Math.max(0, Math.min(1, (1.5 - progress) / 1.2));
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