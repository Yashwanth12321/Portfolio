import type { LatelyItem } from "@/lib/lately";

/** Nicer names and descriptions for repos in the "Lately" list. Keys are repo names. */
export const repoNotes: Record<string, { name?: string; about?: string }> = {
  Portfolio: { name: "This portfolio", about: "Moving it from Next.js to Astro." },
  Shell_Ring: {
    name: "Shell Ring",
    about: "Pong and Snake in the terminal, alone or with friends.",
  },
  lnreader: {
    name: "LNReader",
    about: "Adding text-to-speech to a light novel reader for Android, in my own fork.",
  },
};

/** Repos that never appear in "Lately", public or private. */
export const hiddenRepos: string[] = ["skills-code-with-codespaces"];

/** Shown only when GitHub could not be reached while the site was being built. */
export const savedLately: LatelyItem[] = [
  {
    name: "This portfolio",
    url: "https://github.com/Yashwanth12321/Portfolio",
    when: "2026-12-30T00:00:00Z",
    about: "Moving it from Next.js to Astro.",
  },
];
