"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import gsap from "gsap";

export default function ThemeSwitcher() {
  const [dark, setDark] = useState(true);

  const toggle = () => {
    setDark(!dark);
    document.documentElement.classList.toggle("light");

    gsap.fromTo(
      "html",
      { opacity: 0 },
      { opacity: 1, duration: 0.4, ease: "power2.out" }
    );
  };

  return (
    <button
      onClick={toggle}
      className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all"
    >
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
