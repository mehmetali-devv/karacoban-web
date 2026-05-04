"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-black/5">
      <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <Link href="/" className="font-heading text-2xl font-semibold tracking-wide text-foreground">
          Safran.
        </Link>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 -mr-2 min-h-[48px] min-w-[48px] flex items-center justify-center text-foreground"
          aria-label="Menü"
        >
          <Menu size={24} strokeWidth={1.5} />
        </button>
      </div>

      {/* Mobile Menu Overlay (Placeholder for future items) */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-background border-b border-black/5 p-6 flex flex-col gap-6 shadow-xl">
          <Link href="#collections" onClick={() => setIsOpen(false)} className="text-lg text-foreground hover:text-accent transition-colors">Koleksiyonlar</Link>
          <Link href="#story" onClick={() => setIsOpen(false)} className="text-lg text-foreground hover:text-accent transition-colors">Hikayemiz</Link>
          <Link href="#contact" onClick={() => setIsOpen(false)} className="text-lg text-foreground hover:text-accent transition-colors">İletişim</Link>
        </div>
      )}
    </nav>
  );
}
