import { site } from "@/data/site";

export type NavIcon = "home" | "github" | "x";

export type NavLink = {
  href: string;
  label: string;
  icon: NavIcon;
};

export const pageLinks: NavLink[] = [{ href: "/", icon: "home", label: "Home" }];

export const socialLinks: NavLink[] = [
  { href: "https://github.com/Yashwanth12321", icon: "github", label: "GitHub" },
  { href: `https://x.com/${site.xHandle}`, icon: "x", label: "X" },
];
