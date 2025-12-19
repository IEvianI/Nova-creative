"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Sparkles, PenTool, Cpu } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current.children,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  const services = [
    {
      icon: <Sparkles size={28} />,
      title: "Identité Visuelle & Branding",
      desc: "Création d’identités modernes et impactantes pour renforcer votre présence digitale.",
    },
    {
      icon: <PenTool size={28} />,
      title: "Design d’Interfaces (UI/UX)",
      desc: "Expériences intuitives, esthétiques et centrées utilisateurs.",
    },
    {
      icon: <Cpu size={28} />,
      title: "Développement Front-End",
      desc: "Sites web performants, animés et optimisés construits avec les technologies modernes.",
    },
  ];

  return (
    <section className="px-20 py-28">
      <h2 className="text-4xl font-semibold mb-16">Nos Services</h2>

      <div
        ref={containerRef}
        className="grid grid-cols-1 md:grid-cols-3 gap-12"
      >
        {services.map((service, i) => (
          <div
            key={i}
            className="p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur hover:bg-white/10 transition-all duration-300 cursor-default"
          >
            <div className="text-fuchsia-400 mb-4">{service.icon}</div>
            <h3 className="text-xl font-medium mb-2">{service.title}</h3>
            <p className="text-white/70 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
