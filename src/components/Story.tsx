"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Story() {
  return (
    <section id="hikayemiz" className="relative w-full bg-[#050505] py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 lg:max-w-xl"
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#d4af37] mb-8 tracking-wider">
              Bir Aile Geleneği
            </h2>
            <div className="w-16 h-[1px] bg-[#d4af37] mb-8"></div>
            
            <p className="text-zinc-300 font-light text-lg md:text-xl leading-relaxed mb-6">
              Köklü geçmişimiz, <span className="text-[#e5c158] font-normal">Safran</span> ile attığımız ilk adımlarla başladı. Yıllar süren deneyim ve kalite tutkusu, bizi <span className="text-[#e5c158] font-normal">Karaçoban</span> ismiyle yeniden doğmaya itti. 
            </p>
            <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed mb-6">
              Sadece en seçkin hasatları işleme ilkemiz sayesinde, <span className="text-white font-medium">CarrefourSA</span> gibi dev markaların güvenilir çözüm ortağı olduk. Her bir kuruyemiş, toprağın sunduğu en saf lezzeti sofranıza elit bir dokunuşla taşımak için özenle seçilir.
            </p>
            <p className="text-zinc-400 font-light text-base md:text-lg leading-relaxed">
              Bizim için kalite bir standart değil, nesilden nesile aktarılan bir <span className="italic text-zinc-200">mirastır</span>.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="flex-1 w-full relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#d4af37]/20 to-transparent translate-x-4 translate-y-4 rounded-sm"></div>
              <div className="relative h-full w-full overflow-hidden rounded-sm border border-[#d4af37]/20">
                <Image
                  src="/images/premium-nuts.png"
                  alt="Karaçoban Premium Kuruyemiş"
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
