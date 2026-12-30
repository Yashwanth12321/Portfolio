"use client";

import anime from "animejs";
import { useEffect, useRef } from "react";

import "./footer.scss";

export function Footer() {
  const flamesRef = useRef<HTMLDivElement>(null);
  const baseFireRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animations = [
      anime({
        targets: flamesRef.current?.children,
        delay: anime.stagger(400),
        translateX: () => anime.random(-30, 0),
        translateY: () => anime.random(0, -260),
        scale: 0,
        rotate: () => anime.random(0, 60),
        skew: () => anime.random(0, 30),
        loop: true,
        easing: "easeInOutSine",
      }),
      anime({
        targets: baseFireRef.current,
        delay: anime.stagger(300),
        translateY: () => anime.random(0, -10),
        keyframes: [
          { scale: 0.8 },
          { scale: 0.825 },
          { scale: 0.9 },
          { scale: 0.925 },
          { scale: 1 },
        ],
        duration: 300,
        easing: "easeInOutSine",
        loop: true,
      }),
    ];

    // These loop forever, so stop them when the footer unmounts.
    return () => animations.forEach((animation) => animation.pause());
  }, []);

  return (
    <footer className="bg-black absolute w-full h-40 mt-20 mb-10 flex flex-col items-center justify-center">
      <div className="cf-container ">
        {/* Empty on purpose: footer.scss sizes the next container with :nth-child(2). */}
        <div className="cf-flame-container" id="fireNodes1"></div>
        <div className="cf-flame-container" id="fireNodes2" ref={flamesRef}>
          <div className="cf-flame"></div>
          <div className="cf-flame"></div>
          <div className="cf-flame"></div>
          <div className="cf-flame"></div>
        </div>
        <div className="cf-flame-container" id="base-fire" ref={baseFireRef}>
          <div className="cf-flame"></div>
          <div className="cf-flame"></div>
          <div className="cf-flame"></div>
        </div>
        <div className="cf-log-container">
          <div className="cf-log"></div>
          <div className="cf-log"></div>
        </div>
      </div>
      <div className="flex flex-col items-center justify-center mb-0 pb-0">
        <p className="text-white ">Have a great day ahead</p>
        <p className="text-white">Yashwanth Napa</p>
      </div>
    </footer>
  );
}
