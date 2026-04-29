import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Products from "@/components/Products";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#050505]">
      <Hero />
      <Story />
      <Products />
    </main>
  );
}
