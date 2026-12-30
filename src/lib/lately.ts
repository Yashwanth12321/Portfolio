/** One project in "Lately". A closed source project carries its name and time, and nothing else. */
export type LatelyItem = {
  name: string;
  when: string;
  url?: string;
  about?: string;
};

const HOUR = 3_600_000;
export const QUIET_DAYS = 30;

export const monthOf = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export function timeAgo(iso: string, now = Date.now()): string {
  const hours = Math.floor((now - Date.parse(iso)) / HOUR);
  if (hours < 1) return "just now";
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  if (hours < 48) return "yesterday";
  if (hours < 24 * 14) return `${Math.floor(hours / 24)} days ago`;
  return monthOf(iso);
}

/** True when nothing in the list, public or private, is newer than QUIET_DAYS. */
export const isQuiet = (items: LatelyItem[], now = Date.now()) =>
  items.every(({ when }) => now - Date.parse(when) > QUIET_DAYS * 24 * HOUR);
