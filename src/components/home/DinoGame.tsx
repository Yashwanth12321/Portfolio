"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// @ts-expect-error react-chrome-dino ships no type declarations
const ChromeDinoGame = dynamic(() => import("react-chrome-dino"), { ssr: false });

// The game script edits its own DOM, so a stable element keeps React from
// re-rendering it when the hint text changes.
const game = <ChromeDinoGame />;

export function DinoGame() {
  const [isActive, setIsActive] = useState(false);

  // Stop the page scrolling while the pointer is over the game. The cleanup also
  // releases the lock if the user navigates away mid-game.
  useEffect(() => {
    if (!isActive) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isActive]);

  return (
    <div onMouseEnter={() => setIsActive(true)} onMouseLeave={() => setIsActive(false)}>
      <div className="Info">
        {isActive
          ? "Click outside it or unhover from it to exit"
          : "Click on it or hover over it"}
      </div>
      {game}
    </div>
  );
}
