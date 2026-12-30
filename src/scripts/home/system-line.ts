import { find, pickOne } from "./utils";

export type Message = string | (() => string);

const IDLE_AFTER = 18_000;
const QUIET_FOR = 2_600;

const text = (message: Message) => (typeof message === "function" ? message() : message);

/** The bracketed line in the toolbar. Everything it says is true, or is about the reader. */
export class SystemLine {
  readonly startedAt = performance.now();
  private button = find<HTMLButtonElement>("#sys");
  private label = find("#sys span");
  private lastShown = -Infinity;
  private idleTimer = 0;
  private turns = new Map<string, number>();

  constructor(private facts: Message[]) {
    this.button.addEventListener("click", () => {
      this.now(this.next("fact", facts));
      // Read aloud only when asked for. The other messages would interrupt.
      find("#spoken").textContent = this.label.textContent;
    });
  }

  /** A reaction to something the reader did. Shown at once. */
  now(message: Message) {
    this.lastShown = performance.now();
    this.label.textContent = `[${text(message)}]`;
    this.button.classList.remove("new");
    void this.button.offsetWidth; // restarts the animation
    this.button.classList.add("new");

    clearTimeout(this.idleTimer);
    this.idleTimer = window.setTimeout(() => {
      if (document.hidden) return;
      this.maybe(
        this.next("idle", [
          "The channel has gone quiet. Something is still watching.",
          ...this.facts,
        ]),
      );
    }, IDLE_AFTER);
  }

  /**
   * A remark nobody asked for: dropped if another message has only just appeared. No idle remark
   * follows it, so the line stays quiet until the reader does something.
   */
  maybe(message: Message) {
    if (performance.now() - this.lastShown < QUIET_FOR) return;
    this.now(message);
    clearTimeout(this.idleTimer);
  }

  /** Works through a list in order, one message for each call. */
  next(topic: string, list: Message[]): Message {
    const turn = this.turns.get(topic) ?? 0;
    this.turns.set(topic, turn + 1);
    return list[turn % list.length];
  }

  greet() {
    let visit = 1;
    try {
      visit = Number(localStorage.getItem("channel-visits") ?? 0) + 1;
      localStorage.setItem("channel-visits", String(visit));
    } catch {
      // Storage is blocked: every visit is the first.
    }
    if (visit > 1) return this.now(`The reader has returned. This is visit ${visit}.`);

    const hour = new Date().getHours();
    if (hour < 5) this.now("A reader has entered the channel. It is very late.");
    else if (hour < 12) this.now("A reader has entered the channel. Good morning.");
    else if (hour < 18) this.now("A reader has entered the channel in broad daylight.");
    else this.now("A reader has entered the channel. Good evening.");
  }

  oneOf(messages: Message[]) {
    this.now(pickOne(messages));
  }
}
