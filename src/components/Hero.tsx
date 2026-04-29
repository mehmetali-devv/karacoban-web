"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Abstract Gradient Blur */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: ["-5%", "5%", "-5%"],
            y: ["-5%", "5%", "-5%"],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0 left-0 md:-left-[10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] bg-[#c5a059]/15 rounded-full blur-[120px] md:blur-[180px]"
        />
        <motion.div
          animate={{
            x: ["5%", "-5%", "5%"],
            y: ["5%", "-5%", "5%"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-0 right-0 md:-right-[10%] w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] bg-[#b58d3d]/10 rounded-full blur-[150px] md:blur-[200px]"
        />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 mt-12 md:mt-0">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-[0.15em] text-transparent bg-clip-text bg-gradient-to-br from-[#fdfbf6] via-[#d4af37] to-[#b58d3d] mb-6 drop-shadow-2xl"
        >
          Karaçoban
          <br />
          <span className="block mt-4 text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-[0.2em] font-light text-[#c5a059]">
            Kuruyemiş
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="mb-14"
        >
          <span className="uppercase tracking-[0.3em] text-xs sm:text-sm md:text-base text-zinc-300 font-light">
            Toprağın En Saf Hali, Sofranızın En Elit Tadı
          </span>
        </motion.div>

        {/* Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
        >
          <button className="group relative px-8 py-4 sm:px-10 sm:py-5 border border-[#d4af37] text-[#d4af37] uppercase tracking-[0.2em] text-xs sm:text-sm overflow-hidden transition-all duration-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]">
            <span className="relative z-10 group-hover:text-[#050505] font-medium transition-colors duration-500">
              Koleksiyonu Keşfet
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#e5c158] transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-[0.16,1,0.3,1]" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
