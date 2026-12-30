import type { SystemLine } from "./system-line";
import { find, pickOne, reducedMotion } from "./utils";

const VISIBLE = 0.4;

const remarks: Record<string, string[]> = {
  map: ["The app's map has 36 places to open.", "The cursor in this recording is a script."],
  claims: [
    "The patients are invented. The app is not.",
    "This claim gets approved every single time.",
  ],
  repo: [
    "It reads code 20 lines at a time, overlapping by 5.",
    "The tool has nine commands. Six fit in this window.",
  ],
  voice: [
    "おはようございます is the polite way to say it.",
    "That voice lives inside a Docker container.",
  ],
};

/** Recordings play while they are on screen, and the system line notices what has been seen. */
export function watchProjects(line: SystemLine) {
  const cards = [...document.querySelectorAll<HTMLElement>(".card")];
  const total = cards.length;
  const seen = new Set<string>();
  const inView = new Set<HTMLElement>();
  const mentioned = new Set<HTMLElement>();
  const pausedByReader = new WeakSet<HTMLVideoElement>();
  let settle = 0;

  for (const card of cards) {
    const video = card.querySelector("video");
    const button = card.querySelector<HTMLButtonElement>(".hold");
    if (!video || !button) continue;

    const name = find("h3", card).textContent;
    const label = (action: string) => {
      button.textContent = action;
      button.setAttribute("aria-label", `${action} ${name}`);
    };
    video.addEventListener("play", () => label("Pause"));
    video.addEventListener("pause", () => label("Play"));
    button.addEventListener("click", () => {
      if (video.paused) {
        pausedByReader.delete(video);
        void video.play();
        line.now("Time resumes.");
      } else {
        pausedByReader.add(video);
        video.pause();
        line.now("Time has stopped.");
      }
    });
  }

  // Terminals print their lines one after another.
  for (const terminal of document.querySelectorAll(".term")) {
    terminal
      .querySelectorAll<HTMLElement>(":scope > p, dl > *")
      .forEach((element, index) => element.style.setProperty("--i", String(index)));
    // Blank until it is on screen. Not for one that is there already: that would be a flicker.
    if (!reducedMotion.matches && terminal.getBoundingClientRect().top > innerHeight) {
      terminal.classList.add("wait");
    }
  }

  function arrive() {
    const ids = [...inView].map(({ id }) => id);
    if (!ids.length) return;
    const before = seen.size;
    const subject = ids.find((id) => !seen.has(id)) ?? pickOne(ids);
    ids.forEach((id) => seen.add(id));
    document.documentElement.style.setProperty("--lit", String(0.76 + 0.06 * seen.size));
    line.now(
      before < total && seen.size === total
        ? "Every main project seen. The sky is at its brightest."
        : line.next(subject, remarks[subject]),
    );
  }

  /** Speaks about the cards on screen, once they have been there for a moment. */
  function visit() {
    if (scrollY < 60 || ![...inView].some((card) => !mentioned.has(card))) return;
    inView.forEach((card) => mentioned.add(card));
    clearTimeout(settle);
    settle = window.setTimeout(arrive, 650);
  }

  function enter(card: HTMLElement) {
    inView.add(card);
    card.querySelector(".term.wait")?.classList.replace("wait", "play");
    if (reducedMotion.matches) return;
    const video = card.querySelector("video");
    // A browser may refuse to autoplay; the poster and the Play button remain.
    if (video && !pausedByReader.has(video)) video.play().catch(() => {});
  }

  function leave(card: HTMLElement) {
    inView.delete(card);
    mentioned.delete(card);
    card.querySelector("video")?.pause();
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, intersectionRatio } of entries) {
        const card = target.closest<HTMLElement>(".card")!;
        const visible = intersectionRatio >= VISIBLE;
        if (visible === inView.has(card)) continue;
        if (visible) enter(card);
        else leave(card);
      }
      visit();
    },
    { threshold: [0, VISIBLE, 0.8] },
  );
  cards.forEach((card) => observer.observe(find("figure", card)));

  const box = find<HTMLDetailsElement>("#box");
  box.addEventListener("toggle", (event) => {
    if (event.target !== box) return;
    find("summary span", box).textContent = box.open ? "View less" : "View more";
    line.now(
      box.open
        ? "Six smaller stories have been unlocked."
        : "The smaller stories have been put away.",
    );
  });
  // "toggle" does not bubble, so listen on the way down.
  find("#more").addEventListener(
    "toggle",
    ({ target }) => {
      if (!(target instanceof HTMLDetailsElement) || !target.open) return;
      line.oneOf([
        `${find("h3", target).textContent}: unfolded.`,
        "A side story has been opened.",
        "Small, but it counts.",
      ]);
    },
    true,
  );

  return {
    visit,
    total,
    seenCount: () => seen.size,
    /** Drops a remark that is waiting, so a more important message can speak. */
    hush: () => clearTimeout(settle),
  };
}
