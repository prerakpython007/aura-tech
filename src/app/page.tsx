import Header from "@/components/Header";
import LaptopGrid from "@/components/Products";
import AboutUs from "@/components/AboutUs";
import ProductSection from "@/components/ProductSection";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <div className="font-sans bg-gradient-to-br from-gray-50 via-purple-100 to-blue-50 min-h-screen flex flex-col">
     
      <main className="flex flex-col items-center flex-1 w-full">
        <section id="hero" className="w-full">
          <HeroSection/>
        </section>
        <section id="products" className="w-full">
          <LaptopGrid />
        </section>
        <section id="about" className="w-full">
          <AboutUs />
        </section>
        <section id="products" className="w-full">
          <ProductSection />
        </section>
      </main>
    
    </div>
  );
}
