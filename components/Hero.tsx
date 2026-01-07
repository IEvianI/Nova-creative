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
        { y: 0, opacity: 1, duration: 1.1, stagger: 0.15 }
      );
    }

    if (imageEl) {
      tl.fromTo(
        imageEl,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.2 },
        "-=0.7"
      );
    }

    tl.fromTo(".glow", { opacity: 0 }, { opacity: 0.4, duration: 0.9 }, "-=0.9");
  }, []);

  return (
    <section ref={containerRef} className="relative pt-28">
      {/* Glow */}
      <div className="glow absolute inset-0 bg-fuchsia-600/20 blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* grid responsive : 1 colonne mobile, 2 colonnes desktop */}
        <div className="min-h-[calc(100vh-7rem)] grid items-center gap-10 lg:grid-cols-2">
          {/* Texte */}
          <div ref={textRef} className="space-y-4 z-10 max-w-xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
              Expériences numériques créatives
            </h1>

            <p className="text-base sm:text-lg text-white/70">
              Nous créons des interfaces numériques immersives à l&apos;esthétique audacieuse et aux animations de
              pointe.
            </p>

            <button className="mt-4 w-full sm:w-auto px-6 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 rounded-xl text-sm sm:text-base transition-all">
              Découvrez notre travail
            </button>
          </div>

          {/* Image */}
          <div
            ref={imageRef}
            className="relative w-full rounded-2xl overflow-hidden border border-white/10 bg-white/5"
          >
            {/* hauteur responsive, l'image reste en fill */}
            <div className="relative h-[340px] sm:h-[440px] lg:h-[580px]">
              <Image src="/images/hero-creative.jpg" alt="hero" fill className="object-cover" priority />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
