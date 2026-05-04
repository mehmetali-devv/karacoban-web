"use client";

import FadeIn from "./FadeIn";

export default function Story() {
  return (
    <section id="story" className="py-32 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <FadeIn>
          <p className="font-heading text-2xl md:text-4xl text-foreground/90 leading-relaxed font-light">
            "Safran'dan Karaçoban'a uzanan tecrübeyle, doğanın en saf halini sofralarınıza taşıyoruz."
          </p>
          <div className="w-1 h-16 bg-accent/30 mx-auto mt-16"></div>
        </FadeIn>
      </div>
    </section>
  );
}
