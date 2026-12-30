const YEAR = 31_556_952_000;

/** Years since a date, rounded down to one decimal place: "1.5+". */
export const yearsSince = (date: string, now = Date.now()) =>
  `${Math.floor(((now - Date.parse(`${date}T00:00`)) / YEAR) * 10 + 1e-6) / 10}+`;
