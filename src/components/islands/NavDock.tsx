import {
  Arrow,
  Content,
  Portal,
  Provider,
  Root,
  Trigger,
} from "@radix-ui/react-tooltip";
import { HomeIcon } from "lucide-react";
import {
  domAnimation,
  LazyMotion,
  m,
  type MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { type ComponentType, useRef } from "react";

import { GitHubIcon, XIcon } from "@/components/islands/icons";
import { pageLinks, socialLinks, type NavIcon, type NavLink } from "@/data/navigation";

const ICON_SIZE = 30;
const MAGNIFIED_SIZE = 50;
const MAGNIFY_DISTANCE = 140;

const navIcons: Record<NavIcon, ComponentType<{ className?: string }>> = {
  home: HomeIcon,
  github: GitHubIcon,
  x: XIcon,
};

interface DockLinkProps {
  link: NavLink;
  mouseX: MotionValue<number>;
}

function DockLink({ link: { href, label, icon }, mouseX }: DockLinkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = navIcons[icon];

  const distance = useTransform(mouseX, (x) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return x - bounds.x - bounds.width / 2;
  });
  const targetSize = useTransform(
    distance,
    [-MAGNIFY_DISTANCE, 0, MAGNIFY_DISTANCE],
    [ICON_SIZE, MAGNIFIED_SIZE, ICON_SIZE],
  );
  const size = useSpring(targetSize, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <m.div
      ref={ref}
      style={{ width: size, height: size }}
      className="flex aspect-square cursor-pointer items-center justify-center rounded-full p-1.5"
    >
      <Root>
        <Trigger asChild>
          <a
            href={href}
            aria-label={label}
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full outline-none transition-all hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0"
          >
            <Icon className="size-4" />
          </a>
        </Trigger>
        <Portal>
          <Content className="bg-primary text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-fit origin-(--radix-tooltip-content-transform-origin) rounded-md px-3 py-1.5 text-xs">
            {label}
            <Arrow className="bg-primary fill-primary z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px]" />
          </Content>
        </Portal>
      </Root>
    </m.div>
  );
}

export function NavDock() {
  const mouseX = useMotionValue(Infinity);

  return (
    <LazyMotion features={domAnimation} strict>
      <Provider delayDuration={0}>
        <nav
          aria-label="Dock"
          onMouseMove={(event) => mouseX.set(event.pageX)}
          onMouseLeave={() => mouseX.set(Infinity)}
          className="mx-auto mt-8 flex h-[58px] w-max items-center justify-center gap-2 rounded-2xl border p-2 backdrop-blur-md"
        >
          {pageLinks.map((link) => (
            <DockLink key={link.href} link={link} mouseX={mouseX} />
          ))}
          <div className="h-full w-px shrink-0 bg-border" />
          {socialLinks.map((link) => (
            <DockLink key={link.href} link={link} mouseX={mouseX} />
          ))}
        </nav>
      </Provider>
    </LazyMotion>
  );
}
