"use client";

import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "motion/react";

const gradient =
  "bg-[radial-gradient(circle_farthest-side_at_0_100%,#00ccb1,transparent),radial-gradient(circle_farthest-side_at_100%_0,#7b61ff,transparent),radial-gradient(circle_farthest-side_at_100%_100%,#ffc414,transparent),radial-gradient(circle_farthest-side_at_0_0,#1ca0fb,#141316)]";

const gradientMotion = {
  variants: {
    initial: {
      backgroundPosition: "0 50%",
    },
    animate: {
      backgroundPosition: ["0, 50%", "100% 50%", "0 50%"],
    },
  },
  initial: "initial",
  animate: "animate",
  transition: {
    duration: 5,
    repeat: Infinity,
    repeatType: "reverse" as const,
  },
  style: {
    backgroundSize: "400% 400%",
  },
};

export const BackgroundGradient = ({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className="relative p-[4px] group">
      {/* Blurred glow behind the border */}
      <motion.div
        {...gradientMotion}
        className={cn(
          "absolute inset-0 rounded-3xl z-[1] opacity-60 group-hover:opacity-100 blur-xl  transition duration-500 will-change-transform",
          gradient
        )}
      />
      <motion.div
        {...gradientMotion}
        className={cn(
          "absolute inset-0 rounded-3xl z-[1] will-change-transform",
          gradient
        )}
      />

      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
};
