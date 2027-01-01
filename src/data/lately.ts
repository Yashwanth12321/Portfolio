import type { LatelyItem } from "@/lib/lately";

/** For repos whose last commit message says little to a visitor. Keys are repo names. */
export const repoNotes: Record<string, { about: string }> = {
  Shell_Ring: { about: "Pong and Snake in the terminal, alone or with friends." },
  lnreader: {
    about: "Adding text-to-speech to a light novel reader for Android, in my own fork.",
  },
};

/** Repos that never appear in "Lately", public or private. */
export const hiddenRepos: string[] = ["skills-code-with-codespaces"];

/** Shown only when GitHub could not be reached while the site was being built. */
export const savedLately: LatelyItem[] = [
  {
    name: "Portfolio",
    url: "https://github.com/Yashwanth12321/Portfolio",
    when: "2026-12-30T00:00:00Z",
    about: "Moving it from Next.js to Astro.",
  },
];
