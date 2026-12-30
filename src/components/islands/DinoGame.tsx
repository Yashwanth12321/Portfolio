import { useEffect, useRef, useState, type ReactElement } from "react";

export function DinoGame() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [game, setGame] = useState<ReactElement | null>(null);

  useEffect(() => {
    import("react-chrome-dino").then(({ default: ChromeDinoGame }) => {
      setGame(<ChromeDinoGame />);
      if (rootRef.current?.matches(":hover")) setIsActive(true);
    });
  }, []);

  useEffect(() => {
    if (!isActive) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isActive]);

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => setIsActive(true)}
      onMouseLeave={() => setIsActive(false)}
    >
      <div>
        {isActive
          ? "Click outside it or unhover from it to exit"
          : "Click on it or hover over it"}
      </div>
      {game ?? <div className="h-[200px] [@media(max-height:600px)]:h-[155px]" />}
    </div>
  );
}
