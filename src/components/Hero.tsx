"use client";

import FadeIn from "./FadeIn";

export default function Hero() {
  return (
    <section className="pt-32 pb-16 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
      <FadeIn>
        {/* Placeholder for an elegant image (e.g. Saffron threads, organic nuts) */}
        <div className="w-full max-w-md aspect-[4/5] bg-black/5 rounded-2xl overflow-hidden mb-12 relative">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop" 
            alt="Doğanın en değerli mirası Safran" 
            className="w-full h-full object-cover opacity-90"
          />
        </div>
      </FadeIn>

      <FadeIn delay={0.2} className="w-full max-w-2xl">
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-foreground leading-[1.15] mb-6">
          Doğanın En Değerli Mirası: <span className="text-accent italic">Safran.</span>
        </h1>
        <p className="text-lg sm:text-xl text-foreground/70 font-light max-w-md mx-auto">
          Kuruyemiş ve baharatta geleneksel lezzetin en elit formu.
        </p>
      </FadeIn>
    </section>
  );
}
