import Header from "@/components/Header";
import IPhoneGrid from "@/components/iPhoneProducts";

export default function iPhonesPage() {
  return (
    <div className="font-sans  min-h-screen flex flex-col">
      <Header />

      <main className="flex flex-col items-center flex-1 w-full mt-20">
        <section id="iphones" className="w-full">
          <IPhoneGrid />
        </section>
      </main>
    </div>
  );
}
