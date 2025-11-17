import Header from "@/components/Header";
import ProductGrid from "@/components/Products";
import AboutUs from "@/components/AboutUs";
import ProductSection from "@/components/ProductSection";
import HeroSection from "@/components/HeroSection";
import Services from "@/components/Services";
import LatestDeals from "@/components/Latest-deals";
import SocialConnectPopup from "@/components/SocialConnectPopup";

export default function Home() {
  return (
    <div className="font-sans min-h-screen flex flex-col">
      <SocialConnectPopup />
      <main className="flex flex-col items-center flex-1 w-full">
        <section id="hero" className="w-full">
          <HeroSection/>
        </section>
        <section id="services" className="w-full">
          <Services/>
        </section>
        <section id="laptops" className="w-full">
          <LatestDeals/>
        </section>
        <section id="products" className="w-full">
          <ProductGrid />
        </section>
        <section id="about" className="w-full">
          <AboutUs />
        </section>
      </main>
    </div>
  );
}
