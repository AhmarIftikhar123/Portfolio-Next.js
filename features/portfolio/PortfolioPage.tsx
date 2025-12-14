"use client";

import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Work from "./sections/Work";
import Contacts from "./sections/Contacts";
import Typefaces from "./sections/Typefaces";

export default function PortfolioPage() {
  return (
    <main className="w-full bg-black">
      <Hero />
      <Services />
      <Work />
      <Contacts />
      <Typefaces />
    </main>
  );
}
