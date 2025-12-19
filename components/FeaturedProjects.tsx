"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const handleMouseMove = (e: any, card: any) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;

  gsap.to(card, {
    rotateX: -y / 20,
    rotateY: x / 20,
    duration: 0.3,
    transformPerspective: 500,
    ease: "power2.out",
  });
};

const resetCard = (card: any) => {
  gsap.to(card, {
    rotateX: 0,
    rotateY: 0,
    duration: 0.3,
    ease: "power2.out",
  });
};

const projects = [
  {
    title: "Refonte complète d’une marque digitale",
    image:
      "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=1200&q=80",
    category: "Branding, UI/UX",
  },
  {
    title: "Site vitrine interactif pour une startup tech",
    image:
      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&q=80",
    category: "Développement, Animation",
  },
  {
    title: "Plateforme créative immersive",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1200&q=80",
    category: "3D, Web Interactif",
  },
];

export default function FeaturedProjects() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardsRef.current) return;

    gsap.fromTo(
      cardsRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.2,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section className="px-20 py-10">
      <h2 className="text-4xl font-semibold mb-16">Projets Récents</h2>

      <div
        ref={cardsRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-12"
      >
        {projects.map((p, i) => (
          <div
            key={i}
            ref={(el) => {
              if (!el) return;
              el.addEventListener("mousemove", (e) => handleMouseMove(e, el));
              el.addEventListener("mouseleave", () => resetCard(el));
            }}
            className="relative h-[380px] rounded-2xl overflow-hidden group cursor-pointer will-change-transform"
            style={{ perspective: "1000px" }}
          >
            <Image
              src={p.image}
              alt={p.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>

            <div className="absolute bottom-6 left-6">
              <p className="text-sm text-fuchsia-400">{p.category}</p>
              <h3 className="text-xl font-medium">{p.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
