const pages = Array.from(document.querySelectorAll(".page"));
const prev = document.querySelector("#prev"),
  next = document.querySelector("#next");
const menu = document.querySelector("#menu"),
  nav = document.querySelector("nav");
const meter = document.querySelector(".progress");
const pad = (n) => String(n).padStart(2, "0");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const aliases = {
  projects: "work",
  experience: "about",
  tools: "skills",
  social: "creator",
};
const pageFor = (hash) =>
  pages.find((el) => el.id === (aliases[hash.slice(1)] || hash.slice(1)));
let index = -1,
  target = null;
document.querySelector("#total").textContent = pad(pages.length);
meter.setAttribute("aria-valuemax", pages.length);
pages.forEach((el) => (el.tabIndex = -1));

function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
}
menu.onclick = () => setMenu(!nav.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) setMenu(false);
});

function mark(i) {
  if (index === i) return;
  index = i;
  const page = pages[i];
  prev.disabled = i === 0;
  next.disabled = i === pages.length - 1;
  document.querySelector("#current").textContent = pad(i + 1);
  document.querySelector("#pageName").textContent = page.dataset.name;
  meter.setAttribute("aria-valuenow", i + 1);
  meter.querySelector("span").style.width =
    ((i + 1) / pages.length) * 100 + "%";
  for (const link of nav.querySelectorAll("a")) {
    if (link.hash === "#" + page.id)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
function track() {
  const midpoint = innerHeight / 2;
  const here = pages.findLastIndex(
    (page) => page.getBoundingClientRect().top <= midpoint,
  );
  mark(Math.max(0, here));
}
function go(page, instant = false) {
  if (!page) return;
  setMenu(false);
  target = page;
  if (location.hash !== "#" + page.id)
    history.pushState(null, "", "#" + page.id);
  page.scrollIntoView({
    behavior: instant || reduced.matches ? "instant" : "smooth",
    block: "start",
  });
  page.focus({ preventScroll: true });
}
function step(delta) {
  go(pages[(target ? pages.indexOf(target) : index) + delta]);
}
prev.onclick = () => step(-1);
next.onclick = () => step(1);
document.querySelectorAll('a[href^="#"]').forEach(
  (link) =>
    (link.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const page = pageFor(link.hash);
      if (page) {
        e.preventDefault();
        go(page, Math.abs(pages.indexOf(page) - index) > 1);
      }
    }),
);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
    return;
  }
  if (
    e.ctrlKey ||
    e.altKey ||
    e.metaKey ||
    e.target.closest("input,textarea,select,[contenteditable]")
  )
    return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  }
});
let start;
const main = document.querySelector("main");
main.addEventListener(
  "touchstart",
  (e) => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  },
  { passive: true },
);
main.addEventListener("touchcancel", () => (start = null));
main.addEventListener(
  "touchend",
  (e) => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX,
      dy = e.changedTouches[0].clientY - start.clientY;
    if (
      Math.abs(dx) > 70 &&
      Math.abs(dx) > Math.abs(dy) * 1.5 &&
      window.visualViewport?.scale === 1
    )
      step(-Math.sign(dx));
    start = null;
  },
  { passive: true },
);

// Use native scrolling, including on slides taller than the screen.
let timer;
function settled() {
  target = null;
  track();
  if (pageFor(location.hash) !== pages[index] && (index || location.hash))
    history.replaceState(null, "", "#" + pages[index].id);
}
window.addEventListener(
  "scroll",
  () => {
    track();
    clearTimeout(timer);
    timer = setTimeout(settled, 160);
  },
  { passive: true },
);
window.addEventListener("resize", track);
function restore() {
  target = null;
  const page = pageFor(location.hash);
  if (page) page.scrollIntoView({ behavior: "instant" });
  track();
}
window.addEventListener("hashchange", restore);
restore();

if (!reduced.matches && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add("enter");
          reveal.unobserve(target);
        }
      }),
    { rootMargin: "0px 0px -6%" },
  );
  pages.forEach((page) => reveal.observe(page));
}
const choices = document.querySelectorAll(".choice");
choices.forEach(
  (b) =>
    (b.onclick = () => {
      choices.forEach((x) => x.setAttribute("aria-pressed", x === b));
      document.querySelector("#choice-response").textContent = b.dataset.answer;
    }),
);
