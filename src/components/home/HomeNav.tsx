import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/learnings", label: "Learnings" },
];

export function HomeNav() {
  return (
    <div className="flex items-center space-x-4">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="text-lg hover:underline hover:text-blue-500 transition-all"
        >
          {label}
        </Link>
      ))}
    </div>
  );
}
