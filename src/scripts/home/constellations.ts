type Point = [x: number, y: number];
type Figure = { stars: Point[]; lines: [from: number, to: number][] };

/** Real constellations: stars in a unit box, and the lines between them. */
export const constellations: Record<string, Figure> = {
  Orion: {
    stars: [
      [0.2, 0.05],
      [0.72, 0.1],
      [0.38, 0.47],
      [0.48, 0.5],
      [0.58, 0.53],
      [0.28, 0.95],
      [0.8, 0.9],
    ],
    lines: [
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
      [0, 1],
    ],
  },
  Cassiopeia: {
    stars: [
      [0, 0.3],
      [0.24, 0.68],
      [0.5, 0.36],
      [0.74, 0.72],
      [1, 0.22],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  "The Big Dipper": {
    stars: [
      [0, 0.1],
      [0.2, 0.2],
      [0.36, 0.34],
      [0.54, 0.44],
      [0.58, 0.72],
      [0.9, 0.76],
      [0.96, 0.42],
    ],
    lines: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
  Lyra: {
    stars: [
      [0.5, 0],
      [0.36, 0.22],
      [0.66, 0.26],
      [0.4, 0.9],
      [0.72, 0.94],
    ],
    lines: [
      [0, 1],
      [0, 2],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
    ],
  },
  Cygnus: {
    stars: [
      [0.5, 0],
      [0.5, 0.34],
      [0.08, 0.5],
      [0.94, 0.3],
      [0.5, 1],
    ],
    lines: [
      [0, 1],
      [1, 4],
      [2, 1],
      [1, 3],
    ],
  },
};
