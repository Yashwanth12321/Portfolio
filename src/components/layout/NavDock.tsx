"use client";

import { HomeIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";

import { Icons } from "@/components/icons";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { pageLinks, socialLinks, type NavIcon, type NavLink } from "@/data/navigation";
import { cn } from "@/lib/utils";

const navIcons: Record<NavIcon, ComponentType<{ className?: string }>> = {
  home: HomeIcon,
  github: Icons.github,
  x: Icons.x,
};

function DockLink({ href, label, icon }: NavLink) {
  const Icon = navIcons[icon];

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link
          href={href}
          aria-label={label}
          className={cn(
            buttonVariants({ variant: "ghost", size: "icon" }),
            "size-12 rounded-full",
          )}
        >
          <Icon className="size-4" />
        </Link>
      </TooltipTrigger>
      <TooltipContent>
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
}

export function NavDock() {
  return (
    <div className="flex flex-col items-center justify-center">
      <TooltipProvider>
        {/* Dock only magnifies DockIcon elements that are its direct children. */}
        <Dock direction="middle">
          {pageLinks.map((link) => (
            <DockIcon key={link.label}>
              <DockLink {...link} />
            </DockIcon>
          ))}
          <Separator orientation="vertical" className="h-full" />
          {socialLinks.map((link) => (
            <DockIcon key={link.label}>
              <DockLink {...link} />
            </DockIcon>
          ))}
        </Dock>
      </TooltipProvider>
    </div>
  );
}
