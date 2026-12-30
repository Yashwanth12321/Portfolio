import * as motion from "motion/react-client";
import type { ReactNode } from "react";

interface BlurRevealProps {
  children: ReactNode;
  /** Seconds to wait before the reveal starts. */
  delay?: number;
  /** Length of the reveal in seconds. */
  duration?: number;
}

/** Fades content in, then sharpens it from a blur, once on mount. */
export function BlurReveal({
  children,
  delay = 0.2,
  duration = 0.6,
}: BlurRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{
        opacity: [0, 1, 1],
        filter: ["blur(10px)", "blur(10px)", "blur(0px)"],
      }}
      transition={{ delay, duration, times: [0, 0.666, 1] }}
    >
      {children}
    </motion.div>
  );
}
