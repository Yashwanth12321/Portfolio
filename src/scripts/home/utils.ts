export const random = (min: number, max: number) => min + Math.random() * (max - min);

export const pickOne = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

export function find<T extends Element = HTMLElement>(selector: string, root: ParentNode = document) {
  const element = root.querySelector<T>(selector);
  if (!element) throw new Error(`Missing element: ${selector}`);
  return element;
}

export const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
