"use client"
import Image from "next/image"

const AboutUs = () => (
  <main className="w-full bg-gray-100">
    <section className="relative w-full h-[270vh] overflow-hidden">
      {/* Hero Text and Button */}
      <div className="relative pt-32 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          Get Best Laptop Deals
          <br />
          <span className="text-[#2053db]">at Cheaper Rates</span>
        </h1>
       <button className="mt-6 px-8 py-3 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150">
  Explore Deals
</button>

      </div>

      {/* Laptop Image Container */}
      <div className="relative w-[90%] h-[800px] mx-auto z-0">
        <Image
          src="/main-laptop.png"
          alt="Laptop blank screen"
          fill
          priority
          className="object-contain rounded-2xl"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1800px"
          unoptimized
        />
      </div>

      {/* Zigzag Overlay - Dark Blue */}
      <div
        className="absolute bottom-[25%] left-0 right-0 h-[35%] bg-[#2053db] flex items-center justify-center z-10"
        style={{
          clipPath:
            "polygon(0 10%, 2% 8%, 4% 10%, 6% 8%, 8% 10%, 10% 6%, 12% 10%, 14% 8%, 16% 10%, 18% 7%, 20% 10%, 22% 8%, 24% 10%, 26% 6%, 28% 10%, 30% 8%, 32% 10%, 34% 7%, 36% 10%, 38% 8%, 40% 10%, 42% 6%, 44% 10%, 46% 8%, 48% 10%, 50% 7%, 52% 10%, 54% 8%, 56% 10%, 58% 6%, 60% 10%, 62% 8%, 64% 10%, 66% 7%, 68% 10%, 70% 8%, 72% 10%, 74% 6%, 76% 10%, 78% 8%, 80% 10%, 82% 7%, 84% 10%, 86% 8%, 88% 10%, 90% 6%, 92% 10%, 94% 8%, 96% 10%, 98% 7%, 100% 10%, 100% 100%, 0 100%)",
        }}
      >
        <div className="w-full max-w-6xl px-8 mt-16">
         <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
  {[
    {
      name: "Dell",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dell_logo_2016.svg/1200px-Dell_logo_2016.svg.png",
      invert: true,
    },
    {
      name: "Apple",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1024px-Apple_logo_black.svg.png",
      invert: true,
    },
    {
      name: "HP",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/HP_logo_2012.svg/1024px-HP_logo_2012.svg.png",
      invert: true,
    },
    {
      name: "Lenovo",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Lenovo_logo_2015.svg/2560px-Lenovo_logo_2015.svg.png",
      invert: false,
    },
    {
      name: "ASUS",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/ASUS_Logo.svg/1024px-ASUS_Logo.svg.png",
      invert: true,
    },
    {
      name: "Acer",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Acer_Logo.svg/1024px-Acer_Logo.svg.png",
      invert: false,
    },
  ].map((brand, index) => (
    <div key={index} className="text-white text-center">
      <div className="relative w-24 h-10 flex items-center justify-center">
        <Image
          src={brand.logo}
          alt={brand.name}
          width={100}
          height={50}
          className={`object-contain opacity-90 hover:opacity-100 transition-opacity ${
            brand.invert ? "brightness-0 invert" : ""
          }`}
        />
      </div>
    </div>
  ))}
</div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-[35%] bg-blue-200 flex items-center justify-center z-10"
        style={{
          clipPath:
            "polygon(0 10%, 2% 8%, 4% 10%, 6% 8%, 8% 10%, 10% 6%, 12% 10%, 14% 8%, 16% 10%, 18% 7%, 20% 10%, 22% 8%, 24% 10%, 26% 6%, 28% 10%, 30% 8%, 32% 10%, 34% 7%, 36% 10%, 38% 8%, 40% 10%, 42% 6%, 44% 10%, 46% 8%, 48% 10%, 50% 7%, 52% 10%, 54% 8%, 56% 10%, 58% 6%, 60% 10%, 62% 8%, 64% 10%, 66% 7%, 68% 10%, 70% 8%, 72% 10%, 74% 6%, 76% 10%, 78% 8%, 80% 10%, 82% 7%, 84% 10%, 86% 8%, 88% 10%, 90% 6%, 92% 10%, 94% 8%, 96% 10%, 98% 7%, 100% 10%, 100% 100%, 0 100%)",
        }}
      >
        <div className="w-full max-w-7xl px-8 flex items-center justify-between gap-12">
          {/* Left side content */}
          <div className="w-1/2 space-y-6">
            <h2 className="text-4xl font-bold text-gray-900">
              Wide Range of Products
              <span className="block text-[#2053db] mt-2">For Every Need</span>
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Explore our extensive collection of premium devices. From powerful laptops to essential accessories,
              we have everything you need to stay productive and connected.
            </p>
            <button className="px-6 py-3 bg-[#2053db] text-white rounded-full text-sm font-medium hover:bg-[#1842b3] transition-colors">
              View All Products
            </button>
          </div>

          {/* Right side images */}
          <div className="w-1/2 grid grid-cols-2 gap-6">
            {[
              {
                image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
              },
              {
                image: "https://images.unsplash.com/photo-1511707267537-b85faf00021e?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
              },
              {
                image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
              },
              {
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
              },
            ].map((item, index) => (
              <div key={index} className="items-center">
                <div className="relative w-full h-44 rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                  <Image src={item.image} alt="." fill className="object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </main>
)

export default AboutUs