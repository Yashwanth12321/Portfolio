import Link from "next/link";

import { BackgroundGradient } from "@/components/ui/background-gradient";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/coolstuff", label: "Cool Stuff" },
];

export function WorkLinks() {
  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl">Some things I have built</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6 mt-6 text-xl sm:text-xl md:text-2xl lg:text-2xl">
        {links.map(({ href, label }) => (
          <BackgroundGradient
            key={href}
            className="rounded-[22px] w-80 sm:max-w-sm p-4 sm:p-10 bg-black dark:bg-zinc-900"
          >
            <Link
              className="flex flex-col items-center justify-center space-y-4 p-6 hover:scale-105 transition-all"
              href={href}
            >
              {label}
            </Link>
          </BackgroundGradient>
        ))}
      </div>
    </div>
  );
}
