import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import type { Project } from "@/data/projects";

interface IconLinkProps {
  href: string;
  icon: string;
  alt: string;
}

function IconLink({ href, icon, alt }: IconLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-500 hover:scale-105 transition-all"
    >
      <Image src={icon} width={20} height={20} alt={alt} />
    </Link>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const { image, title, description, skills, links } = project;

  return (
    <div className="flex flex-col justify-between space-y-4 border border-zinc-800 rounded-md p-6 hover:scale-105 transition-all h-full">
      <div className="w-[300px] h-[200px] overflow-hidden rounded-md">
        {image ? (
          <Image
            src={image}
            width={300}
            height={200}
            alt={title}
            className="object-cover w-full h-full"
          />
        ) : (
          <Image src="/globe.svg" width={100} height={100} alt={title} className="mx-auto" />
        )}
      </div>

      <h1 className="text-lg">{title}</h1>
      <p className="text-sm">{description}</p>

      <div className="flex flex-wrap gap-2 ">
        {skills.map((skill) => (
          <Badge variant="default" className="text-sm bg-zinc-800" key={skill}>
            {skill}
          </Badge>
        ))}
      </div>

      <div className="flex flex-row space-x-4">
        <IconLink
          href={links.github}
          icon="/github-mark/github-mark/github-mark-white.svg"
          alt="github"
        />
        {links.demo && (
          <IconLink href={links.demo} icon="/icons8-eye-64.png" alt="deployed link" />
        )}
      </div>
    </div>
  );
}
