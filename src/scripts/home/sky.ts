import { constellations } from "./constellations";
import { eraseStar, paintStarField, type Star, type StarField } from "./star-field";
import type { Message, SystemLine } from "./system-line";
import { find, pickOne, random, reducedMotion } from "./utils";

type EventName = "blink" | "fall" | "die" | "pass";
type SkyEvent = { duration: number; messages: Message[]; draw: (progress: number) => void };
type Chart = {
  name: string;
  /** In the empty margin beside the page, instead of behind it. */
  inMargin: boolean;
  size: number;
  x: number;
  y: number;
  startedAt: number;
  endedAt?: number;
};

const EVENT_GAP = [18_000, 55_000] as const;
const CHART_LASTS = 95_000;
/** How often each event comes up, relative to the others. */
const EVENTS: EventName[] = ["blink", "blink", "blink", "fall", "fall", "die", "die", "pass"];

/**
 * The night sky. Two fixed canvases: one holds the stars and is painted once, the other holds
 * what changes, and is only redrawn while something is happening.
 */
export class Sky {
  deaths = 0;
  private stream = find<HTMLCanvasElement>("#stream");
  private canvas = find<HTMLCanvasElement>("#events");
  private context = this.canvas.getContext("2d")!;
  private field: StarField = { stars: 0, bright: [] };
  private event?: SkyEvent & { startedAt: number };
  private chart?: Chart;
  private frame = 0;
  private lastEvent?: EventName;

  constructor(private line: SystemLine) {}

  get stars() {
    return this.field.stars;
  }

  get constellation() {
    return this.chart?.name;
  }

  start() {
    this.field = paintStarField(this.stream);
    this.showChart(pickOne(Object.keys(constellations)));
    if (reducedMotion.matches) return;

    this.planEvent();
    setInterval(() => {
      if (document.hidden || !this.chart || this.chart.endedAt) return;
      this.chart.endedAt = performance.now();
      this.redraw();
    }, CHART_LASTS);
  }

  /** With no margin to sit in, the constellation belongs to the top of the page only. */
  scrolled() {
    if (this.chart && !this.chart.inMargin) this.redraw();
  }

  resize() {
    this.field = paintStarField(this.stream);
    if (this.chart) this.showChart(this.chart.name);
  }

  /** Starts an event, unless one is already happening. */
  fire(name: EventName, at?: Star) {
    if (this.event || reducedMotion.matches) return false;
    const event = this[name](at);
    if (!event) return false;

    this.event = { ...event, startedAt: performance.now() };
    this.redraw();
    setTimeout(() => this.line.maybe(pickOne(event.messages)), name === "die" ? 1100 : 250);
    return true;
  }

  private planEvent() {
    setTimeout(() => {
      if (!document.hidden && !this.event) {
        const name = pickOne(EVENTS.filter((candidate) => candidate !== this.lastEvent));
        if (this.fire(name)) this.lastEvent = name;
      }
      this.planEvent();
    }, random(...EVENT_GAP));
  }

  // ---- events

  private blink(): SkyEvent | undefined {
    const star = this.starInOpenSky();
    if (!star) return;
    return {
      duration: 1500,
      messages: [
        "One star just blinked. It may have been at you.",
        "A star is trying to get your attention.",
        "Blink, and you miss it. The star did not.",
      ],
      draw: (progress) => {
        const glow =
          Math.max(0, Math.sin(progress * Math.PI * 2 - 0.4)) * (progress < 0.5 ? 1 : 0.7);
        this.spark(star.x, star.y, 2 + glow * 8, "#fff6e0", glow);
      },
    };
  }

  private fall(at?: Star): SkyEvent {
    const direction = Math.random() < 0.5 ? 1 : -1;
    const x = at?.x ?? random(0.15, 0.85) * innerWidth;
    const y = at?.y ?? random(70, innerHeight * 0.35);
    const angle = random(0.28, 0.62);
    const length = random(260, 460);
    const scrollAtStart = scrollY;
    return {
      duration: 950,
      messages: [
        "A shooting star. You had one second.",
        "Something just fell out of the sky.",
        "Make a wish. Nobody is checking.",
      ],
      draw: (progress) => {
        const { context } = this;
        const eased = 1 - (1 - progress) ** 2;
        const tail = Math.min(eased, 0.34) * length;
        const headX = x + direction * Math.cos(angle) * length * eased;
        // Unlike the stars, this is near: it slides with the page.
        const headY = y + scrollAtStart - scrollY + Math.sin(angle) * length * eased;
        const tailX = headX - direction * Math.cos(angle) * tail;
        const tailY = headY - Math.sin(angle) * tail;

        const gradient = context.createLinearGradient(headX, headY, tailX, tailY);
        gradient.addColorStop(0, "#fffaf0");
        gradient.addColorStop(1, "#fffaf000");
        context.globalAlpha = Math.max(0, Math.sin(Math.min(1, progress * 1.15) * Math.PI)) ** 0.6;
        context.strokeStyle = gradient;
        context.lineWidth = 1.8;
        context.lineCap = "round";
        context.beginPath();
        context.moveTo(headX, headY);
        context.lineTo(tailX, tailY);
        context.stroke();
      },
    };
  }

  private die(): SkyEvent | undefined {
    const star = this.starInOpenSky();
    if (!star) return;
    const FLARE = 0.22;
    let gone = false;
    return {
      duration: 4200,
      messages: [
        () => `A star has died. ${this.stars.toLocaleString("en")} remain.`,
        () => `That was one of ${(this.stars + 1).toLocaleString("en")}. It will not be back.`,
      ],
      draw: (progress) => {
        if (progress < FLARE) {
          this.spark(star.x, star.y, 2 + (progress / FLARE) * 13, "#fffaf0", 0.5 + progress * 2.2);
          return;
        }
        if (!gone) {
          gone = true;
          eraseStar(this.stream, star);
          this.field.bright = this.field.bright.filter((other) => other !== star);
          this.field.stars--;
          this.deaths++;
        }
        const { context } = this;
        const fade = (progress - FLARE) / (1 - FLARE);
        const color = fade < 0.35 ? "#ffd9a0" : "#e0765a";
        this.spark(star.x, star.y, 15 * (1 - fade) ** 3 + 1, color, (1 - fade) ** 1.4);
        context.globalAlpha = 0.4 * (1 - fade) ** 2;
        context.strokeStyle = "#e8a888";
        context.lineWidth = 1;
        context.beginPath();
        context.arc(star.x, star.y, 4 + fade * 26, 0, 7);
        context.stroke();
      },
    };
  }

  private pass(): SkyEvent {
    const y = random(80, innerHeight * 0.5);
    const slope = random(-60, 60);
    const leftToRight = Math.random() < 0.5;
    return {
      duration: 15_000,
      messages: [
        "That one is not a star. It is a satellite.",
        "Something is passing over. It does not stop.",
      ],
      draw: (progress) => {
        const { context } = this;
        const x = (leftToRight ? progress : 1 - progress) * innerWidth;
        context.globalAlpha = 0.75 * Math.min(1, progress * 8, (1 - progress) * 8);
        context.fillStyle = "#dfe8ea";
        context.fillRect(x, y + slope * progress, 2, 2);
      },
    };
  }

  // ---- the constellation

  private showChart(name: string) {
    const margin = this.margin();
    const inMargin = margin >= 130;
    const size = inMargin ? Math.min(150, margin - 56) : 92;
    // With no margin, it takes the empty corner beside the GitHub button.
    const button = find("#top .github").getBoundingClientRect();
    const beside = {
      x: button.right - size,
      y: scrollY + button.top + (button.height - size) / 2,
    };
    const onLeft = Math.random() < 0.5;
    this.chart = {
      name,
      inMargin,
      size,
      x: inMargin
        ? onLeft
          ? (margin - size) / 2
          : innerWidth - (margin + size) / 2
        : beside.x,
      y: inMargin ? random(0.2, 0.62) * innerHeight : beside.y,
      startedAt: performance.now(),
    };
    this.redraw();
  }

  private nextChart() {
    const name = pickOne(Object.keys(constellations).filter((other) => other !== this.chart?.name));
    this.showChart(name);
    setTimeout(
      () =>
        this.line.maybe(
          pickOne([
            `${name} has come into view.`,
            `${name} is looking this way.`,
            `The sky has turned. ${name} is up.`,
          ]),
        ),
      1500,
    );
  }

  /** Draws the constellation, and says whether it is still changing. */
  private drawChart(now: number): boolean {
    if (!this.chart) return false;
    const { context, chart } = this;
    const { stars, lines } = constellations[chart.name];
    const shown = reducedMotion.matches ? 1 : Math.min(1, (now - chart.startedAt) / 3000);
    const left = chart.endedAt ? Math.max(0, 1 - (now - chart.endedAt) / 2500) : 1;
    const atTop = Math.max(0, 1 - scrollY / 160);
    const alpha = shown * left * (chart.inMargin ? 0.62 : 0.4 * atTop);
    const place = (index: number) => [
      chart.x + stars[index][0] * chart.size,
      chart.y + stars[index][1] * chart.size,
    ];

    if (alpha > 0) {
      const GAP = 7; // the lines stop short of the stars
      context.strokeStyle = "#efcb74";
      context.lineWidth = 1;
      lines.forEach(([from, to], index) => {
        const drawn = Math.max(0, Math.min(1, shown * lines.length - index));
        if (!drawn) return;
        const [x1, y1] = place(from);
        const [x2, y2] = place(to);
        const length = Math.hypot(x2 - x1, y2 - y1);
        const ux = (x2 - x1) / length;
        const uy = (y2 - y1) / length;
        const reach = GAP + (length - GAP * 2) * drawn;
        context.globalAlpha = alpha * 0.6;
        context.beginPath();
        context.moveTo(x1 + ux * GAP, y1 + uy * GAP);
        context.lineTo(x1 + ux * reach, y1 + uy * reach);
        context.stroke();
      });
      stars.forEach((_, index) => {
        const [x, y] = place(index);
        this.spark(x, y, 4, "#f6ead0", alpha * 1.35);
      });
    }

    if (chart.endedAt && left === 0) {
      this.nextChart();
      return true;
    }
    return shown < 1 || left < 1;
  }

  // ---- drawing

  private redraw() {
    this.frame ||= requestAnimationFrame((now) => this.draw(now));
  }

  private draw(now: number) {
    this.frame = 0;
    const { canvas, context } = this;
    const density = Math.min(2, devicePixelRatio || 1);
    const width = Math.round(innerWidth * density);
    const height = Math.round(innerHeight * density);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    // The canvas is as tall as the largest viewport, so it does not stretch when a phone's
    // address bar slides away.
    canvas.style.height = `${innerHeight}px`;
    context.setTransform(density, 0, 0, density, 0, 0);
    context.clearRect(0, 0, innerWidth, innerHeight);

    let changing = this.drawChart(now);
    if (this.event) {
      const progress = Math.min(1, Math.max(0, now - this.event.startedAt) / this.event.duration);
      this.event.draw(progress);
      if (progress >= 1) this.event = undefined;
      changing = true;
    }
    context.globalAlpha = 1;
    if (changing) this.redraw();
  }

  /** A four-pointed star. */
  private spark(x: number, y: number, radius: number, color: string, alpha: number) {
    const { context } = this;
    const core = radius * 0.28;
    context.globalAlpha = Math.max(0, Math.min(1, alpha));
    context.fillStyle = color;
    context.fillRect(x - radius, y - 0.75, radius * 2, 1.5);
    context.fillRect(x - 0.75, y - radius, 1.5, radius * 2);
    context.fillRect(x - core, y - core, core * 2, core * 2);
  }

  /** The empty space on each side of the page. */
  private margin() {
    return Math.max(0, (innerWidth - find("main").offsetWidth) / 2);
  }

  /** A bright star that no text or card is covering. */
  private starInOpenSky(): Star | undefined {
    const margin = this.margin();
    return pickOne(
      this.field.bright.filter(
        ({ x, y }) =>
          y > 70 &&
          y < innerHeight - 30 &&
          x > 8 &&
          x < innerWidth - 8 &&
          (margin < 70 || x < margin - 14 || x > innerWidth - margin + 14),
      ),
    );
  }
}
