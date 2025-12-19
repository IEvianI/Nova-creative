"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Loader() {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = loaderRef.current;
    if (!el) return;

    const tl = gsap.timeline({
      delay: 0.3,
    });

    tl.to(".loader-bar", {
      width: "100%",
      duration: 1.2,
      ease: "power2.inOut",
    })
      .to(".loader-text", { opacity: 0, duration: 0.4 }, "-=0.4")
      .to(el, {
        y: "-100%",
        duration: 1.2,
        ease: "power4.inOut",
      });
  }, []);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 bg-black z-[999] flex flex-col items-center justify-center"
    >
      <p className="loader-text text-lg tracking-widest mb-4">Chargement...</p>

      <div className="w-64 h-[3px] bg-white/10 overflow-hidden rounded">
        <div className="loader-bar h-full bg-fuchsia-500 w-0"></div>
      </div>
    </div>
  );
}
