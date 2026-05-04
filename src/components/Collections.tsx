"use client";

import FadeIn from "./FadeIn";

const collections = [
  {
    id: 1,
    title: "Özel Karışımlar",
    image: "https://images.unsplash.com/photo-1626082896492-766af4eb65ed?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Gurme Baharatlar",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Lüks Kuruyemişler",
    image: "https://images.unsplash.com/photo-1599575971402-1bd0fb4b38d3?q=80&w=2000&auto=format&fit=crop",
  },
];

export default function Collections() {
  return (
    <section id="collections" className="py-24 overflow-hidden">
      <div className="px-6 mb-12 max-w-7xl mx-auto">
        <FadeIn>
          <h2 className="font-heading text-3xl md:text-4xl text-foreground">Koleksiyonlar</h2>
          <div className="w-12 h-[1px] bg-accent mt-6"></div>
        </FadeIn>
      </div>

      {/* Horizontal Scroll Area */}
      <div className="pl-6 md:px-6 max-w-7xl mx-auto">
        <FadeIn delay={0.2}>
          <div className="flex gap-6 overflow-x-auto pb-8 pr-6 hide-scrollbar snap-x snap-mandatory">
            {collections.map((item) => (
              <div 
                key={item.id} 
                className="min-w-[280px] w-[85vw] max-w-[360px] aspect-[3/4] flex-none snap-center group relative overflow-hidden bg-black/5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/80 via-transparent to-transparent flex flex-col justify-end p-8">
                  <h3 className="font-heading text-2xl text-[#FDFDFD] mb-2">{item.title}</h3>
                  <div className="w-0 h-[1px] bg-accent transition-all duration-500 group-hover:w-12"></div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
