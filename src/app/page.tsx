import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutUs from "@/components/AboutUs";
import ProductSection from "@/components/ProductSection";
import FooterSection from "@/components/FooterSection";

export default function Home() {
  return (
    <div className="font-sans bg-gradient-to-br from-gray-50 via-purple-100 to-blue-50 min-h-screen flex flex-col">
      <Header />
      <main className="flex flex-col gap-16 items-center flex-1 w-full">
        <section id="hero" className="w-full">
          <HeroSection />
        </section>
        <section id="about" className="w-full">
          <AboutUs />
        </section>
        <section id="products" className="w-full">
          <ProductSection />
        </section>
      </main>
      <FooterSection />
    </div>
  );
}
