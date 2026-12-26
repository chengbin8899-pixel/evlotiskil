const carousel = document.querySelector("[data-carousel]");
const slides = [...carousel.querySelectorAll(".hero-slide")];
const dots = [...carousel.querySelectorAll("[data-slide]")];
const controls = carousel.querySelector(".hero-controls");
const pause = carousel.querySelector(".hero-pause");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let index = 0;
let timer;
let paused = reducedMotion.matches;

function showSlide(next) {
  slides[index].hidden = true;
  dots[index].removeAttribute("aria-current");
  index = next;
  slides[index].hidden = false;
  dots[index].setAttribute("aria-current", "true");
}

function schedule() {
  window.clearInterval(timer);
  pause.textContent = paused ? "Play" : "Pause";
  if (!paused && !document.hidden && !carousel.matches(":focus-within")) {
    timer = window.setInterval(() => showSlide((index + 1) % slides.length), 2500);
  }
}

dots.forEach((dot, next) => {
  dot.addEventListener("click", (event) => {
    if (next !== index) showSlide(next);
    if (event.detail > 0) dot.blur();
    schedule();
  });
});
pause.addEventListener("click", () => {
  paused = !paused;
  if (!paused) pause.blur();
  schedule();
});
carousel.addEventListener("focusin", schedule);
carousel.addEventListener("focusout", () => window.setTimeout(schedule, 0));
document.addEventListener("visibilitychange", schedule);
reducedMotion.addEventListener("change", () => {
  paused = reducedMotion.matches;
  schedule();
});
controls.hidden = false;
schedule();
