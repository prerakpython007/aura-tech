import Header from "@/components/Header";
import LaptopGrid from "@/components/Products";
import FooterSection from "@/components/FooterSection";

export default function LaptopsPage() {
  return (
    <div className="font-sans  min-h-screen flex flex-col">
      <Header />

      <main className="flex flex-col items-center flex-1 w-full mt-20">
        <section id="laptops" className="w-full">
          <LaptopGrid />
        </section>
      </main>

      <FooterSection />
    </div>
  );
}
