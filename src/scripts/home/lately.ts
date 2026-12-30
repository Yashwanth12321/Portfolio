import { isQuiet, timeAgo, type LatelyItem } from "@/lib/lately";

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

/** Swaps the list from build time for a fresh one. If GitHub is down, the old one stays. */
export async function refreshLately() {
  const list = find("#lately ul");
  list.querySelectorAll("time").forEach((time) => {
    time.textContent = timeAgo(time.dateTime);
  });

  try {
    const response = await fetch("/api/lately.json");
    if (!response.ok) return;
    const items: LatelyItem[] = await response.json();
    if (items.length) list.replaceChildren(...items.map(row));
    // Only said when GitHub has answered: a saved list is old, but that proves nothing.
    find("#quiet").hidden = !isQuiet(items);
  } catch {
    // Offline: the list from build time is still there.
  }
}
