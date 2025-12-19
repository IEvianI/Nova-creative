"use client";

import Navbar from "@/components/Navbar";
import FeaturedProjects from "@/components/FeaturedProjects";

export default function ProjectsPage() {
  return (
    <>
      <Navbar />

      <section className="px-20 py-32">
        <h1 className="text-5xl font-semibold mb-12">Nos Projets</h1>

        <p className="text-white/70 max-w-2xl mb-16">
          Découvrez une sélection de projets créatifs réalisés pour nos clients.
          Interfaces modernes, animations fluides, expériences immersives : notre expertise
          se traduit dans chaque détail.
        </p>

        <FeaturedProjects />
      </section>
    </>
  );
}
