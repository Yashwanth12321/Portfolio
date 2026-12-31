import { isRecent, timeAgo, type LatelyItem } from "@/lib/lately";

import { find } from "./utils";

function row({ name, url, when, about }: LatelyItem) {
  const item = document.createElement("li");

  if (url) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = name;
    item.append(link);
  } else {
    const label = document.createElement("span");
    const closed = document.createElement("span");
    closed.className = "closed";
    closed.textContent = "(closed source)";
    label.append(`${name} `, closed);
    item.append(label);
  }

  const time = document.createElement("time");
  time.dateTime = when;
  time.textContent = timeAgo(when);
  item.append(time);

  if (about) {
    const line = document.createElement("p");
    line.textContent = about;
    item.append(line);
  }
  return item;
}

/**
 * Swaps the list from build time for a fresh one. If GitHub is down, the old one stays, with
 * months instead of "2 hours ago": it cannot know what has happened since.
 */
export async function refreshLately() {
  const list = find("#lately ul");

  try {
    const response = await fetch("/api/lately.json");
    if (!response.ok) return;
    // Vercel may hand out an answer that is a day old, so check the dates again.
    const items = ((await response.json()) as LatelyItem[]).filter(({ when }) => isRecent(when));
    list.replaceChildren(...items.map(row));
    list.hidden = !items.length;
    find("#quiet").hidden = items.length > 0;
  } catch {
    // Offline: the list from build time is still there.
  }
}
