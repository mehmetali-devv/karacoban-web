"use client";

import FadeIn from "./FadeIn";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 px-6 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <FadeIn>
          <div className="font-heading text-3xl font-semibold tracking-wide">
            Safran.
          </div>
        </FadeIn>
        
        <FadeIn delay={0.2} className="text-sm text-background/60 text-center md:text-right">
          <p>© {new Date().getFullYear()} Safran Kuruyemiş ve Baharat.</p>
          <p className="mt-1">Tüm hakları saklıdır.</p>
        </FadeIn>
      </div>
    </footer>
  );
}
