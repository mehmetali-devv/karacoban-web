"use client";

import { Phone } from "lucide-react";
import FadeIn from "./FadeIn";

export default function WhatsAppButton() {
  const message = encodeURIComponent("Selamlar Safran Kuruyemiş, ürünleriniz hakkında bilgi almak istiyorum.");
  
  return (
    <FadeIn delay={0.5} className="fixed bottom-6 right-6 z-50">
      <a
        href={`https://wa.me/905000000000?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-accent text-[#FDFDFD] rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
        aria-label="WhatsApp ile iletişime geçin"
      >
        <Phone size={24} strokeWidth={1.5} />
      </a>
    </FadeIn>
  );
}
