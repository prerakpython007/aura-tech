import LaptopGrid from "@/components/LaptopProducts";

export default function LaptopsPage() {
  return (
    <div className="font-sans  min-h-screen flex flex-col">
      <main className="flex flex-col items-center flex-1 w-full mt-12 lg:mt-20">
        <section id="laptops" className="w-full">
          <LaptopGrid />
        </section>
      </main>
    </div>
  );
}
