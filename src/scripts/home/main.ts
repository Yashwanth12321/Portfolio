import { yearsSince } from "@/lib/experience";

import { refreshLately } from "./lately";
import { watchProjects } from "./projects";
import { Sky } from "./sky";
import { SystemLine } from "./system-line";
import { find } from "./utils";

const PIXELS_PER_METRE = 3780;
let distance = 0;

const line: SystemLine = new SystemLine([
  () => `This sky holds ${sky.stars.toLocaleString("en")} stars. Code placed every one.`,
  () =>
    projects.seenCount() === projects.total
      ? `All ${projects.total} main projects seen. Six smaller ones are in the list below them.`
      : `${projects.seenCount()} of ${projects.total} main projects seen. The rest are waiting.`,
  () => {
    if (!sky.deaths) return "No star has died since you arrived. Yet.";
    return `${sky.deaths} ${sky.deaths === 1 ? "star has" : "stars have"} died since you arrived.`;
  },
  () => `${sky.constellation} is up at the moment.`,
  () => {
    const time = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    return `It is ${time} where you are. The stars do not keep time.`;
  },
  () => `You have scrolled ${(distance / PIXELS_PER_METRE).toFixed(1)} metres so far.`,
  "The dark lane in the Milky Way is dust, not empty space.",
  () => {
    const seconds = Math.max(1, Math.round((performance.now() - line.startedAt) / 1000));
    return `You have been here for ${seconds} seconds.`;
  },
  "Sunlight is about eight minutes old when it reaches you.",
  "The statue has been on the same page since you arrived.",
]);
const sky: Sky = new Sky(line);
const projects = watchProjects(line);

// ---- what the reader does

let lastY = scrollY;
let lastScroll = 0;
let lastRush = -Infinity;
let jumping = false;
let ending: "ahead" | "reached" | "left" = "ahead";

function pace() {
  const now = performance.now();
  const moved = scrollY - lastY;
  const elapsed = now - lastScroll;
  distance += Math.abs(moved);
  lastY = scrollY;
  lastScroll = now;

  const rushing = elapsed < 120 && moved / elapsed > 7;
  if (rushing && !jumping && now - lastRush > 30_000 && now - line.startedAt > 3000) {
    lastRush = now;
    line.now("The reader is skipping ahead.");
  }

  const atEnd = scrollY + innerHeight > document.documentElement.scrollHeight - 60;
  if (ending === "ahead" && atEnd) {
    ending = "reached";
    projects.hush();
    line.now(
      projects.seenCount() === projects.total
        ? "The last page. Thank you for staying to the end."
        : "The last page already? Some projects are still unseen.",
    );
  }
  if (ending === "reached" && scrollY < 40) {
    ending = "left";
    line.now("The reader has gone back to the first page.");
  }
}

addEventListener(
  "scroll",
  () => {
    pace();
    projects.visit();
    sky.scrolled();
  },
  { passive: true },
);

// A jump from the toolbar is not a hurry.
document.addEventListener("click", ({ target }) => {
  if (!(target as Element).closest('a[href^="#"]')) return;
  jumping = true;
  setTimeout(() => (jumping = false), 1200);
});

find("#top img").addEventListener("click", () =>
  line.now("The statue does not look up from its book."),
);

// Touch the empty sky and it answers.
let pressed = { x: 0, y: 0 };
let lastWish = -Infinity;
addEventListener("pointerdown", ({ clientX: x, clientY: y }) => (pressed = { x, y }));
addEventListener("pointerup", ({ clientX: x, clientY: y, target }) => {
  const dragged = Math.hypot(x - pressed.x, y - pressed.y) > 8;
  const onContent =
    target instanceof Element &&
    target.closest("a, button, summary, details, article, .bar, .face, li, p, h1, h2, img");
  if (dragged || onContent || performance.now() - lastWish < 2500) return;
  lastWish = performance.now();
  sky.fire("fall", { x, y });
});

// Opened in a background tab: greet when the page is first looked at.
let greeted = false;
let hiddenAt = 0;
function greet() {
  if (greeted || document.hidden) return;
  greeted = true;
  line.greet();
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    hiddenAt = performance.now();
  } else if (!greeted) {
    greet();
  } else if (performance.now() - hiddenAt > 4000) {
    line.now("The reader looked away, and came back.");
  }
});

let width = innerWidth;
addEventListener("resize", () => {
  if (innerWidth === width) return; // a phone's address bar only changes the height
  width = innerWidth;
  sky.resize();
});

const years = find("#years");
years.textContent = yearsSince(years.dataset.since!);

sky.start();
greet();
void refreshLately();
