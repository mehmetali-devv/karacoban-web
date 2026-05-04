"use client";

import { MessageCircle, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const products = [
  {
    id: 1,
    name: "VIP Safranlı Özel Sandık",
    weight: "1.2 kg",
    price: "1.450 ₺",
    image: "https://images.unsplash.com/photo-1626082896492-766af4eb65ed?q=80&w=600&auto=format&fit=crop",
    category: "Hediyelik Paketler",
  },
  {
    id: 2,
    name: "Kavrulmuş Lüks Karışık Kuruyemiş",
    weight: "500 gr",
    price: "320 ₺",
    image: "https://images.unsplash.com/photo-1599575971402-1bd0fb4b38d3?q=80&w=600&auto=format&fit=crop",
    category: "Lüks Kuruyemiş",
  },
  {
    id: 3,
    name: "Birinci Kalite İran Safranı",
    weight: "5 gr",
    price: "950 ₺",
    image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600&auto=format&fit=crop",
    category: "Taze Baharatlar",
  },
  {
    id: 4,
    name: "Premium Antep Fıstığı (Duble)",
    weight: "500 gr",
    price: "450 ₺",
    image: "https://images.unsplash.com/photo-1563223771-460ce9df4383?q=80&w=600&auto=format&fit=crop",
    category: "Lüks Kuruyemiş",
  },
  {
    id: 5,
    name: "Özel Tasarım Kuruyemiş Tepsisi",
    weight: "2 kg",
    price: "2.100 ₺",
    image: "https://images.unsplash.com/photo-1605333240212-3211516e87b7?q=80&w=600&auto=format&fit=crop",
    category: "Hediyelik Paketler",
  },
  {
    id: 6,
    name: "Doğal Çiğ Badem (İri Boy)",
    weight: "500 gr",
    price: "280 ₺",
    image: "https://images.unsplash.com/photo-1585827725906-8d54c7d0d0e2?q=80&w=600&auto=format&fit=crop",
    category: "Lüks Kuruyemiş",
  },
  {
    id: 7,
    name: "Organik Toz Tarçın",
    weight: "250 gr",
    price: "90 ₺",
    image: "https://images.unsplash.com/photo-1614316212558-9fb56f8f1de7?q=80&w=600&auto=format&fit=crop",
    category: "Taze Baharatlar",
  },
  {
    id: 8,
    name: "A Kalite Kavrulmuş Fındık",
    weight: "500 gr",
    price: "260 ₺",
    image: "https://images.unsplash.com/photo-1563200782-938f9b9f71c1?q=80&w=600&auto=format&fit=crop",
    category: "Lüks Kuruyemiş",
  },
  {
    id: 9,
    name: "Tane Karabiber (Çekirdek)",
    weight: "250 gr",
    price: "110 ₺",
    image: "https://images.unsplash.com/photo-1509358271058-acd22cc93898?q=80&w=600&auto=format&fit=crop",
    category: "Taze Baharatlar",
  },
  {
    id: 10,
    name: "Ahşap Kutulu Gurme Set",
    weight: "1.8 kg",
    price: "1.850 ₺",
    image: "https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?q=80&w=600&auto=format&fit=crop",
    category: "Hediyelik Paketler",
  },
  {
    id: 11,
    name: "Taze Çekilmiş Zerdeçal",
    weight: "250 gr",
    price: "85 ₺",
    image: "https://images.unsplash.com/photo-1615486511484-92e172fc4ca0?q=80&w=600&auto=format&fit=crop",
    category: "Taze Baharatlar",
  },
  {
    id: 12,
    name: "Çiğ Kaju Fıstığı (Jumbo)",
    weight: "500 gr",
    price: "340 ₺",
    image: "https://images.unsplash.com/photo-1531265726475-52ad60219627?q=80&w=600&auto=format&fit=crop",
    category: "Lüks Kuruyemiş",
  },
];

const categories = ["Tüm Ürünler", "Hediyelik Paketler", "Taze Baharatlar", "Lüks Kuruyemiş"];

export default function Home() {
  const phoneNumber = "905000000000";

  return (
    <main className="min-h-screen bg-[#F8F9FA] relative selection:bg-accent/30 selection:text-foreground">
      {/* Informative Top Bar */}
      <div className="bg-foreground text-background text-xs sm:text-sm font-medium py-2 px-4 text-center z-[60] relative">
        Hızlı ve Güvenilir WhatsApp Siparişi
      </div>

      <Navbar />

      {/* Main Content Area */}
      <div className="py-8 sm:py-12 px-4 sm:px-6 max-w-7xl mx-auto">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-foreground/60 mb-6 font-medium">
          <a href="#" className="hover:text-accent transition-colors">Ana Sayfa</a>
          <ChevronRight size={14} className="mx-2" />
          <span className="text-foreground">Hediyelik Paketler & Baharatlar</span>
        </nav>

        {/* Page Title & Description */}
        <div className="mb-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-semibold text-foreground mb-2">
            Özel Ürün Koleksiyonu
          </h1>
          <p className="text-foreground/70">
            Taptaze kuruyemişler, gurme baharatlar ve sevdiklerinize özel hediyelik paketler.
          </p>
        </div>

        {/* Categories (Scrollable horizontally on mobile) */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-4 mb-6">
          {categories.map((cat, index) => (
            <button
              key={cat}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                index === 0 
                  ? "bg-foreground text-background shadow-md" 
                  : "bg-white text-foreground border border-black/5 hover:border-black/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {products.map((product) => (
            <div 
              key={product.id} 
              className="group flex flex-col bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-black/5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Product Image Area */}
              <div className="aspect-square bg-white relative p-4 flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Product Content Area */}
              <div className="p-4 sm:p-5 flex flex-col flex-grow border-t border-black/5">
                <h3 className="font-bold text-foreground text-sm sm:text-base leading-snug mb-1 line-clamp-2">
                  {product.name}
                </h3>
                <span className="text-xs sm:text-sm text-foreground/50 font-medium mb-4">
                  {product.weight}
                </span>
                
                <div className="mt-auto">
                  <div className="text-accent font-bold text-lg sm:text-xl mb-3">
                    {product.price}
                  </div>
                  
                  {/* WhatsApp CTA Button */}
                  <a
                    href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(`Selamlar Safran Kuruyemiş, ${product.name} ürününüzden sipariş vermek istiyorum.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white py-2.5 sm:py-3 rounded-lg font-semibold text-sm transition-colors shadow-sm shadow-[#25D366]/20"
                  >
                    <MessageCircle size={18} />
                    <span>Sipariş Ver</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
