import { useEffect, useState, type ReactElement } from "react";

export function DinoGame() {
  const [isActive, setIsActive] = useState(false);
  // The game script edits its own DOM. Keeping one element in state stops React
  // from re-rendering it when the hint text changes.
  const [game, setGame] = useState<ReactElement | null>(null);

  // Load in the browser only: the package cannot be server-rendered.
  useEffect(() => {
    import("react-chrome-dino").then(({ default: ChromeDinoGame }) =>
      setGame(<ChromeDinoGame />),
    );
  }, []);

  // Stop the page scrolling while the pointer is over the game.
  useEffect(() => {
    if (!isActive) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isActive]);

  return (
    <div onMouseEnter={() => setIsActive(true)} onMouseLeave={() => setIsActive(false)}>
      <div>
        {isActive
          ? "Click outside it or unhover from it to exit"
          : "Click on it or hover over it"}
      </div>
      {/* Hold the game's height until it loads, so the page does not jump. */}
      {game ?? <div className="h-[200px] [@media(max-height:600px)]:h-[155px]" />}
    </div>
  );
}
