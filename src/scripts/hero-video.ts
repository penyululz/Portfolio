import type { Theme } from "../site.config";
import { heroVideoSrc, shouldPlayVideo } from "./hero-video-policy";

const video = document.querySelector<HTMLVideoElement>("[data-hero-video]");
const wideScreen = window.matchMedia("(min-width: 1024px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const currentTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function load(): void {
  if (!video) return;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  const allowed = shouldPlayVideo({
    width: window.innerWidth,
    reducedMotion:
      reducedMotion.matches ||
      document.documentElement.classList.contains("a11y-no-motion"),
    saveData: connection?.saveData === true,
  });
  if (!allowed) {
    if (video.hasAttribute("src")) {
      video.pause();
      video.removeAttribute("src");
      video.load();
    }
    return;
  }
  const src = heroVideoSrc(currentTheme());
  if (video.getAttribute("src") === src) return;
  video.src = src;
  video.play().catch(() => {
    // Autoplay refused: the page background behind the hero stays visible.
  });
}

if (video) {
  load();
  window.addEventListener("themechange", load);
  window.addEventListener("a11ychange", load);
  wideScreen.addEventListener("change", load);
  reducedMotion.addEventListener("change", load);
}
