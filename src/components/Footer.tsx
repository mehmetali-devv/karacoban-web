import Link from "next/link";

export default function Footer() {
  return (
    <footer id="iletisim" className="w-full bg-[#030303] py-16 border-t border-[#d4af37]/10">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        
        {/* Brand */}
        <h2 className="font-serif text-3xl md:text-4xl text-[#d4af37] mb-8 tracking-widest">
          Karaçoban
        </h2>

        {/* Info Links */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-12 text-zinc-400 font-light text-sm tracking-[0.15em] uppercase">
          
          <a 
            href="https://wa.me/905555555555" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-[#d4af37] transition-colors duration-300 flex items-center gap-2"
          >
            WhatsApp İletişim
          </a>
          
          <span className="hidden md:block w-1 h-1 rounded-full bg-[#d4af37]/50"></span>
          
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-[#d4af37] transition-colors duration-300 flex items-center gap-2"
          >
            Instagram
          </a>
          
          <span className="hidden md:block w-1 h-1 rounded-full bg-[#d4af37]/50"></span>
          
          <span className="text-zinc-300">
            CarrefourSA Satış Noktalarımız
          </span>

        </div>

        {/* Divider */}
        <div className="w-24 h-[1px] bg-[#d4af37]/20 mb-8"></div>

        {/* Copyright */}
        <p className="text-zinc-600 font-light text-xs tracking-wider">
          © 2026 Karaçoban Kuruyemiş - Tüm Hakları Saklıdır
        </p>

      </div>
    </footer>
  );
}
