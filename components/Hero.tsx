"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);



  useEffect(() => {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  const textEls = textRef.current?.children;
  const imageEl = imageRef.current;

  if (textEls && textEls.length > 0) {
    tl.fromTo(
      textEls,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.15,
      }
    );
  }

  if (imageEl) {
    tl.fromTo(
      imageEl,
      { scale: 1.2, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.3 },
      "-=0.8"
    );
  }

  tl.fromTo(
    ".glow",
    { opacity: 0 },
    { opacity: 0.4, duration: 1 },
    "-=1"
  );
}, []);


  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-between px-20"
    >
      {/* Glow */}
      <div className="glow absolute inset-0 bg-fuchsia-600/20 blur-[140px] pointer-events-none"></div>

      {/* Texte */}
      <div ref={textRef} className="space-y-4 z-10 max-w-xl">
        <h1 className="text-6xl font-semibold leading-tight">
          Expériences numériques créatives
        </h1>
        <p className="text-lg text-white/70">
          Nous créons des interfaces numériques immersives à l'esthétique audacieuse et aux
animations de pointe.
        </p>
        <button className="mt-4 px-6 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 rounded-xl text-sm transition-all">
          Découvrez notre travail
        </button>
      </div>

      {/* Image */}
      <div ref={imageRef} className="relative w-[480px] h-[580px] rounded-xl overflow-hidden">
        <Image
          src="/images/hero-creative.jpg"
          alt="hero"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}
