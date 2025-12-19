"use client";

import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useParallax(selector = ".parallax") {
  useEffect(() => {
    gsap.utils.toArray(selector).forEach((el: any) => {
      gsap.fromTo(
        el,
        { y: 80 },
        {
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            scrub: true,
          },
        }
      );
    });
  }, []);
}
