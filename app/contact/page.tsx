"use client";

import Navbar from "@/components/Navbar";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Magnetic from "@/components/Magnetic";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
    }
  }, []);

  return (
    <>
      <Navbar />

      <section className="px-20 py-28">
        <h1 className="text-5xl font-semibold mb-12">Contact</h1>

        <form ref={formRef} className="max-w-xl space-y-6">
          <div>
            <label className="text-sm">Nom</label>
            <input
              type="text"
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 mt-1"
            />
          </div>

          <div>
            <label className="text-sm">Email</label>
            <input
              type="email"
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 mt-1"
            />
          </div>

          <div>
            <label className="text-sm">Message</label>
            <textarea
              rows={5}
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 mt-1"
            />
          </div>
<Magnetic>
          <button className="px-8 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 rounded-xl transition-all">
            Envoyer
          </button>
          </Magnetic>
        </form>
      </section>
    </>
  );
}
