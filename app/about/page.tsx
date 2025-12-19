"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Navbar from "@/components/Navbar";

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timelineRef.current) return;
    gsap.fromTo(
      timelineRef.current.children,
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      }
    );
  }, []);

  const steps = [
    { year: "2019", text: "Création de l’agence pour répondre à une vision : allier esthétique et technologie." },
    { year: "2020", text: "Développement de nos premiers projets primés sur des plateformes créatives." },
    { year: "2022", text: "Collaboration avec des startups internationales sur des interfaces innovantes." },
    { year: "2024", text: "Expansion de l’équipe et ouverture vers des expériences web immersives." },
  ];

  return (
    <>
      <Navbar />

      <section className="px-20 py-32">
        <h1 className="text-5xl font-semibold mb-16">À propos de nous</h1>

        <div className="space-y-12" ref={timelineRef}>
          {steps.map((s, i) => (
            <div
              key={i}
              className="border-l border-white/20 pl-6 py-3"
            >
              <p className="text-fuchsia-400 text-sm">{s.year}</p>
              <p className="text-xl mt-1">{s.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
