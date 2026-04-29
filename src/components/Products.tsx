"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Kavrulmuş Antep Fıstığı",
    weight: "500g",
    price: "₺850",
    image: "/images/pistachio.png",
  },
  {
    id: 2,
    name: "Kelebek Ceviz İçi",
    weight: "500g",
    price: "₺650",
    image: "/images/walnut.png",
  },
  {
    id: 3,
    name: "Kavrulmuş Badem",
    weight: "500g",
    price: "₺550",
    image: "/images/almond.png",
  },
];

export default function Products() {
  const handleWhatsApp = (productName: string) => {
    const message = encodeURIComponent(`Merhaba, ${productName} siparişi vermek istiyorum.`);
    window.open(`https://wa.me/905555555555?text=${message}`, "_blank");
  };

  return (
    <section id="koleksiyonumuz" className="w-full bg-[#050505] py-32 md:py-48 relative">
      <div className="container mx-auto px-6 md:px-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center mb-20 md:mb-32"
        >
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-[#d4af37] mb-8 tracking-wider text-center">
            Seçkin Lezzetler
          </h2>
          <div className="h-[1px] w-24 bg-[#d4af37]/50" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-2 gap-8 md:gap-12">
          {products.map((product, index) => {
            const isLarge = index === 0;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                className={`group flex flex-col bg-[#050505]/40 backdrop-blur-xl border border-[#d4af37]/10 hover:border-[#d4af37]/50 shadow-[0_8px_30px_rgba(212,175,55,0.02)] hover:shadow-[0_8px_40px_rgba(212,175,55,0.08)] transition-all duration-700 rounded-2xl overflow-hidden ${
                  isLarge ? "lg:col-span-2 lg:row-span-2" : "lg:col-span-1 lg:row-span-1"
                }`}
              >
                {/* Product Image */}
                <div className={`relative w-full overflow-hidden bg-[#030303] ${isLarge ? "aspect-[4/3] lg:aspect-auto lg:h-[60%]" : "aspect-[4/3]"}`}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority={isLarge}
                    className="object-cover transition-transform duration-1000 ease-[0.25,0.46,0.45,0.94] group-hover:scale-105 opacity-80 group-hover:opacity-100"
                    sizes={isLarge ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 to-transparent pointer-events-none"></div>
                </div>

                {/* Product Details */}
                <div className="flex flex-col flex-1 p-8 md:p-10 justify-between relative z-10 bg-gradient-to-b from-transparent to-[#050505]">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <h3 className={`font-serif text-white tracking-wide leading-tight ${isLarge ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"} max-w-[75%]`}>
                        {product.name}
                      </h3>
                      <span className="text-[#d4af37] font-light tracking-widest text-sm md:text-base mt-1">
                        {product.weight}
                      </span>
                    </div>
                    
                    <div className={`text-zinc-400 font-light mb-8 ${isLarge ? "text-2xl" : "text-lg"}`}>
                      {product.price}
                    </div>
                  </div>

                  {/* WhatsApp Button */}
                  <button
                    onClick={() => handleWhatsApp(product.name)}
                    className="relative w-full py-4 text-xs tracking-[0.2em] uppercase text-zinc-300 border border-zinc-800 hover:border-[#d4af37] hover:text-[#d4af37] transition-all duration-500 overflow-hidden group/btn flex items-center justify-center gap-3 rounded-md"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                      </svg>
                      WhatsApp ile Sipariş
                    </span>
                    <div className="absolute inset-0 bg-[#d4af37]/10 transform scale-y-0 origin-bottom group-hover/btn:scale-y-100 transition-transform duration-300 ease-out" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
