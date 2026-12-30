import { GITHUB_TOKEN } from "astro:env/server";

import { hiddenRepos, repoNotes } from "@/data/lately";
import { site } from "@/data/site";
import { fetchLately } from "@/lib/github";

/** "Lately" from GitHub, with this site's names and hidden repos applied. Server only. */
export const loadLately = () =>
  fetchLately({
    user: site.githubUser,
    token: GITHUB_TOKEN,
    notes: repoNotes,
    hidden: hiddenRepos,
  });
