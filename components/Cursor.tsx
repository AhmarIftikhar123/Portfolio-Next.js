"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorTextRef = useRef<HTMLSpanElement>(null);
  const [cursorText, setCursorText] = useState("");

  useGSAP(() => {
    const cursor = cursorRef.current;

    // Initial setup
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power3" });

    const moveCursor = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  // Handle scaling and text interaction
  useEffect(() => {
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Check for specific cursor interactions
      const cursorType = target
        .closest("[data-cursor]")
        ?.getAttribute("data-cursor");
      const text = target
        .closest("[data-cursor-text]")
        ?.getAttribute("data-cursor-text");

      if (text) {
        setCursorText(text);
        gsap.to(cursorRef.current, {
          scale: 4,
          backgroundColor: "#FFF44F", // Yellow
          duration: 0.3,
        });
        gsap.to(cursorTextRef.current, {
          opacity: 1,
          duration: 0.2,
          delay: 0.1,
        });
      } else if (
        cursorType === "hover" ||
        target.tagName === "A" ||
        target.tagName === "BUTTON"
      ) {
        setCursorText(""); // No text for generic hover
        gsap.to(cursorRef.current, {
          scale: 1.5, // Slight scale for clickable
          backgroundColor: "#FFF44F",
          duration: 0.3,
        });
        gsap.to(cursorTextRef.current, { opacity: 0, duration: 0.1 });
      } else {
        setCursorText("");
        gsap.to(cursorRef.current, {
          scale: 1,
          backgroundColor: "#FFF44F",
          duration: 0.3,
        });
        gsap.to(cursorTextRef.current, { opacity: 0, duration: 0.1 });
      }
    };

    window.addEventListener("mouseover", onMouseOver);
    return () => window.removeEventListener("mouseover", onMouseOver);
  }, []);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-6 h-6 rounded-full bg-[var(--color-highlight)] pointer-events-none z-[9999] flex items-center justify-center mix-blend-difference"
      style={{
        mixBlendMode: "normal",
      }}
    >
      <span
        ref={cursorTextRef}
        className="opacity-0 text-[6px] font-bold text-black uppercase tracking-widest text-center leading-tight whitespace-nowrap"
      >
        {cursorText}
      </span>
    </div>
  );
}
