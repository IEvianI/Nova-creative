"use client";

import "./globals.css";
import { useEffect, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Loader from "@/components/Loader";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const pageRef = useRef<HTMLDivElement>(null);

  // Smooth scrolling (Lenis)
  useEffect(() => {
  const lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 1.2,
  });

  let rafId = 0;
  const raf = (time: number) => {
    lenis.raf(time);
    rafId = requestAnimationFrame(raf);
  };

  rafId = requestAnimationFrame(raf);

  return () => {
    cancelAnimationFrame(rafId);
    // selon la version, destroy peut exister ou non
    lenis.destroy?.();
  };
}, []);


  return (
    <html lang="fr">
      <body className="bg-black text-white overflow-x-hidden selection:bg-fuchsia-500/40">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            ref={pageRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{
              duration: 0.5,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            <Loader />
            {children}
          </motion.div>
        </AnimatePresence>
      </body>
    </html>
  );
}
