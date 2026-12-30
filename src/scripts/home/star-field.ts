export type Star = { x: number; y: number };
export type StarField = { stars: number; bright: Star[] };

/** Paints the Milky Way once: a river of dust with dark lanes, then the stars in front of it. */
export function paintStarField(canvas: HTMLCanvasElement): StarField {
  const width = Math.round(innerWidth);
  const height = Math.round(canvas.offsetHeight);
  // The dust is soft, so a quarter of the size is enough.
  const w = Math.ceil(width / 4);
  const h = Math.ceil(height / 4);

  // A fixed seed: the same screen always gets the same sky.
  let seed = 7;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const noiseTable = Array.from({ length: 65536 }, next);

  const noise = (x: number, y: number) => {
    const column = Math.floor(x);
    const line = Math.floor(y);
    let fx = x - column;
    let fy = y - line;
    fx *= fx * (3 - 2 * fx);
    fy *= fy * (3 - 2 * fy);
    const at = (i: number, j: number) => noiseTable[((j & 255) << 8) | (i & 255)];
    return (
      (at(column, line) * (1 - fx) + at(column + 1, line) * fx) * (1 - fy) +
      (at(column, line + 1) * (1 - fx) + at(column + 1, line + 1) * fx) * fy
    );
  };
  const cloudNoise = (x: number, y: number) => {
    let sum = 0;
    let weight = 0.5;
    for (let octave = 0; octave < 5; octave++) {
      sum += weight * noise(x, y);
      x = x * 2.03 + 17;
      y = y * 2.03 + 9;
      weight *= 0.5;
    }
    return sum;
  };

  const dust = document.createElement("canvas");
  dust.width = w;
  dust.height = h;
  const dustContext = dust.getContext("2d")!;
  const image = dustContext.createImageData(w, h);
  const density = new Float32Array(w * h);

  const unit = 1 / Math.max(300, Math.min(w, h));
  const centerX = (w * unit) / 2;
  const centerY = h * unit * 0.46;
  const angle = -0.62;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x * unit;
      const py = y * unit;
      const dx = px - centerX;
      const dy = py - centerY;
      const along = dx * Math.cos(angle) + dy * Math.sin(angle);
      const across =
        -dx * Math.sin(angle) +
        dy * Math.cos(angle) +
        (cloudNoise(along * 1.6 + 4, 2) - 0.5) * 0.42;
      const body = Math.exp((-across * across) / 0.055);
      const cloud = cloudNoise(px * 4 + 3, py * 4 + 8);
      const lane = Math.exp(
        -((across + 0.03 + (cloudNoise(px * 3 + 40, py * 3) - 0.5) * 0.34) ** 2) / 0.0042,
      );
      const value =
        body * Math.max(0, cloud * 1.9 - 0.42) * (1 - 0.88 * lane * Math.min(1, cloud * 1.7));
      const warm = Math.exp((-across * across) / 0.016) * cloud;
      const grain = (noiseTable[(x * 31 + y * 977) & 65535] - 0.5) * 3;

      const index = y * w + x;
      density[index] = body * (1 - 0.7 * lane);
      image.data[index * 4] = 4 + value * (76 + 120 * warm) + grain;
      image.data[index * 4 + 1] = 6 + value * (96 + 82 * warm) + grain;
      image.data[index * 4 + 2] = 8 + value * (112 + 38 * warm) + grain;
      image.data[index * 4 + 3] = 255;
    }
  }
  dustContext.putImageData(image, 0, 0);

  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  context.imageSmoothingQuality = "high";
  context.drawImage(dust, 0, 0, width, height);

  const field: StarField = { stars: 0, bright: [] };
  for (let i = 0; i < (width * height) / 62; i++) {
    const x = next() * width;
    const y = next() * height;
    const local = density[Math.floor(y / 4) * w + Math.floor(x / 4)] || 0;
    // Fewer stars behind the introduction, so its letters stay clean.
    const behindText = y < height * 0.55 && x > width * 0.1 && x < width * 0.9;
    const share = innerWidth < 1000 ? 0.3 : behindText ? 0.5 : 0.8;
    if (next() > (0.07 + local * 0.93) * share) continue;

    const magnitude = next() ** 7;
    const size = magnitude > 0.55 ? 2 : 1;
    const tint = next() > 0.7 ? "255,226,184" : "214,230,236";
    context.fillStyle = `rgba(${tint},${0.16 + 0.75 * magnitude + 0.12 * next()})`;
    const star = { x: Math.floor(x), y: Math.floor(y) };
    context.fillRect(star.x, star.y, size, size);
    field.stars++;
    if (size === 2) field.bright.push(star);
  }
  return field;
}

/** Covers a star with the patch of sky beside it. */
export function eraseStar(canvas: HTMLCanvasElement, { x, y }: Star) {
  canvas.getContext("2d")!.drawImage(canvas, x + 5, y + 5, 4, 4, x - 1, y - 1, 4, 4);
}
