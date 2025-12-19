"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitcher from "./ThemeSwitcher";


export default function Navbar() {
  const path = usePathname();

  const links = [
    { label: "Accueil", href: "/" },
    { label: "Projets", href: "/projects" },
    { label: "A propos", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-6 px-10 flex justify-between items-center backdrop-blur-md bg-white/5 border-b border-white/10">
      <h1 className="text-xl font-semibold tracking-tight">
        Nova<span className="text-fuchsia-500">.</span>
      </h1>

      <ul className="flex items-center gap-8">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={`text-sm relative group ${
                path === link.href ? "text-fuchsia-400" : "text-white/80"
              }`}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-fuchsia-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </li>
        ))}
        <ThemeSwitcher />
      </ul>
    </nav>
  );
}
