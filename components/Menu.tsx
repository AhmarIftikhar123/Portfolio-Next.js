"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Menu({ isOpen, onClose }: MenuProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (isOpen) {
      gsap.to(containerRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.inOut",
      });
    } else {
      gsap.to(containerRef.current, {
        y: "-100%",
        opacity: 0,
        duration: 0.8,
        ease: "power3.inOut",
      });
    }
  }, [isOpen]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-[var(--color-highlight)] text-black flex flex-col opacity-0 translate-y-[-100%]"
    >
      {/* Header with Close Button */}
      <div className="flex justify-between items-center p-8 md:p-12">
        <div className="w-8 h-8 rounded-full bg-white opacity-0"></div>{" "}
        {/* Spacer or Logo placeholder */}
        <button
          onClick={onClose}
          className="text-lg font-bold uppercase tracking-wide hover:opacity-60 transition-opacity p-2"
          data-cursor="hover"
          data-cursor-text="Close"
        >
          Close
        </button>
      </div>

      {/* Main Content Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 px-8 md:px-12 pb-12 overflow-y-auto">
        {/* Left Column: Navigation */}
        <div className="flex flex-col justify-center space-y-6">
          <h2 className="text-xl font-bold mb-4 opacity-50">NAVIGATION</h2>
          {["HOME", "SERVICES", "WORK", "CONTACTS"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-5xl md:text-7xl font-bold uppercase tracking-tighter hover:italic transition-all flex items-center gap-4 group"
              data-cursor="hover"
              data-cursor-text="Go"
              onClick={onClose}
            >
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                #
              </span>{" "}
              {item}
            </a>
          ))}
        </div>

        {/* Right Column: Details */}
        <div className="flex flex-col justify-center space-y-12 md:pl-20">
          {/* Socials */}
          <div>
            <h2 className="text-sm font-bold mb-4 uppercase tracking-widest">
              Socials
            </h2>
            <div className="flex flex-col space-y-2 text-lg font-medium">
              {["DRIBBBLE", "BEHANCE", "LOGOPOND", "INSTAGRAM", "LINKEDIN"].map(
                (social) => (
                  <a
                    key={social}
                    href="#"
                    className="flex items-center gap-2 hover:translate-x-2 transition-transform w-fit"
                    data-cursor="hover"
                  >
                    {social} <span className="text-xs">↗</span>
                  </a>
                )
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-bold mb-2 uppercase tracking-widest">
              Ready to start a project?
            </p>
            <p className="text-sm font-bold mb-4 uppercase tracking-widest text-opacity-70">
              Let's work together.
            </p>
            <a
              href="mailto:hi@i-am-tiago.com"
              className="text-3xl md:text-4xl font-bold hover:underline"
              data-cursor="hover"
              data-cursor-text="Email Me"
            >
              hi@i-am-tiago.com
            </a>
          </div>

          {/* Typefaces section from design */}
          <div>
            <h1 className="text-5xl font-bold uppercase tracking-tight">
              TYPEFACES
            </h1>
          </div>
        </div>
      </div>
    </div>
  );
}
