"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import Menu from "../../../components/Menu"; // Refactored eventually, keeping for now

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom center",
        scrub: 1, // Smooth scrubbing
        // pin: true, // Keep the hero pinned while animating? Maybe not if we want it to flow natural
      },
    });

    // 1. Text Animation: Scale down and move to top-left (logo position)
    if (titleRef.current) {
      // Initial state set in CSS or via GSAP set
      tl.to(
        titleRef.current,
        {
          scale: 0.2, // Becomes small like a logo
          transformOrigin: "top left",
          x: -window.innerWidth * 0.05, // Slight adjustment to hit the corner padding
          y: -window.innerHeight * 0.05, // Move up
          ease: "power1.inOut",
        },
        0
      );
    }

    // 2. Image Animation: Expand to 100% width
    if (imageWrapperRef.current) {
      tl.to(
        imageWrapperRef.current,
        {
          width: "100%",
          height: "100vh", // Optional: make full screen too?
          x: 0,
          borderRadius: 0,
          ease: "power2.inOut",
        },
        0
      ); // At the same time as text
    }
  }, []);

  return (
    <>
      <section
        ref={containerRef}
        className="min-h-[150vh] w-full bg-[var(--color-bg-main)] text-[var(--color-text-main)] relative"
      >
        {/* Sticky Top Bar for Logo/Menu */}
        <div className="fixed top-0 left-0 w-full p-8 md:p-12 z-50 flex justify-between items-start pointer-events-none">
          {/* Logo Placeholder - The Title will animate into this position */}
          <div className="w-1 h-1"></div>

          <button
            onClick={() => setIsMenuOpen(true)}
            className="text-white font-bold uppercase tracking-widest hover:text-[var(--color-highlight)] transition-colors pointer-events-auto"
            data-cursor="hover"
            data-cursor-text="Click"
          >
            Menu
          </button>
        </div>

        {/* Content Container */}
        <div className="pt-[20vh] px-8 md:px-12 w-full h-full flex flex-col md:flex-row shadow-2xl">
          {/* Left: Text Content */}
          <div className="w-full md:w-1/2 relative z-20">
            <h1
              ref={titleRef}
              className="text-[12vw] leading-none font-bold tracking-tighter fixed top-[20vh] left-[8vw] origin-top-left pointer-events-auto cursor-none"
            >
              <span>Iam</span>
              <span className="text-white" data-cursor-text="That's me!">
                Ahmar
              </span>
            </h1>

            {/* Description text that appears below/after scroll */}
            <div className="mt-[60vh] md:mt-[50vh] ml-2">
              <p className="text-2xl md:text-3xl font-medium leading-tight max-w-md">
                Freelance Front-end,
                <br /> from sunny Lisbon.
              </p>
              <button
                className="mt-8 px-8 py-4 bg-white text-black rounded-full font-bold uppercase tracking-wide hover:bg-[var(--color-highlight)] transition-colors"
                data-cursor="hover"
              >
                Get in touch
              </button>
            </div>
          </div>

          {/* Right: Expandable Image */}
          <div className="w-full md:w-1/2 flex justify-end items-start mt-20 md:mt-0 relative z-10 h-[80vh]">
            <div
              ref={imageWrapperRef}
              className="w-[80%] h-[60%] bg-gray-800 rounded-3xl overflow-hidden relative"
              style={{ transformOrigin: "center right" }}
            >
              {/* Actual Image would go here */}
              <div className="absolute inset-0 bg-stone-900 flex items-center justify-center text-white/20 text-4xl font-bold">
                IMAGE / WORK
              </div>
            </div>
          </div>
        </div>
      </section>

      <Menu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
