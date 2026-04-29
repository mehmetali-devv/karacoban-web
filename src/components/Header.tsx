"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#050505]/70 backdrop-blur-md py-4 shadow-lg shadow-[#050505]/50 border-b border-[#d4af37]/10"
          : "bg-transparent py-8"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-2xl md:text-3xl tracking-widest text-[#d4af37]"
        >
          Karaçoban
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {["Koleksiyonumuz", "Hikayemiz", "İletişim"].map((item, index) => (
            <Link
              key={index}
              href={`#${item.toLowerCase().replace(/ı/g, "i").replace(/ /g, "-")}`}
              className="group relative text-xs tracking-[0.15em] text-zinc-300 uppercase transition-colors hover:text-[#d4af37]"
            >
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#d4af37] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
