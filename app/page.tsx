import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import FeaturedProjects from "@/components/FeaturedProjects";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <FeaturedProjects />
    </>
  );
}
