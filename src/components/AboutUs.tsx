"use client"
import Image from "next/image"

const AboutUs = () => (
  <main className="w-full bg-gray-100">
    <section className="relative w-full h-auto md:h-[300vh] overflow-hidden">
      {/* Hero Text and Button */}
      <div className="relative pt-8 md:pt-32 pb-32 md:pb-40 lg:pb-48 text-center">
        <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
          <div className="w-12 h-0.5 bg-[#2053db]"></div>
          <h1 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
            <span className="">Student</span> <span className="text-[#2053db]">Exclusive Deals</span>
          </h1>
          <div className="w-12 h-0.5 bg-[#2053db]"></div>
        </div>
        <p className="text-sm md:text-lg lg:text-xl text-gray-700 mb-2 md:mb-8 px-4 max-w-2xl mx-auto">
          Unlock unbeatable laptop rental deals tailored for students. Experience top-tier technology at student-friendly prices, perfect for your academic journey.
        </p>
      </div>

      {/* Laptop Image Container - Fixed position */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[90%] h-[260px] md:h-[600px] lg:h-[800px] z-0 top-[320px] md:top-[280px] lg:top-[300px] xl:top-[320px] 2xl:top-[340px]">
        <Image
          src="/main-laptop2.png"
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
        className="relative md:absolute left-0 right-0 min-h-[450px] md:h-[40%] bg-[#2053db] flex items-center justify-center z-10 mt-[580px] md:mt-0 md:top-[680px] lg:top-[780px] xl:top-[840px] 2xl:top-[900px]"
        style={{
          clipPath:
            "polygon(0 10%, 2% 8%, 4% 10%, 6% 8%, 8% 10%, 10% 6%, 12% 10%, 14% 8%, 16% 10%, 18% 7%, 20% 10%, 22% 8%, 24% 10%, 26% 6%, 28% 10%, 30% 8%, 32% 10%, 34% 7%, 36% 10%, 38% 8%, 40% 10%, 42% 6%, 44% 10%, 46% 8%, 48% 10%, 50% 7%, 52% 10%, 54% 8%, 56% 10%, 58% 6%, 60% 10%, 62% 8%, 64% 10%, 66% 7%, 68% 10%, 70% 8%, 72% 10%, 74% 6%, 76% 10%, 78% 8%, 80% 10%, 82% 7%, 84% 10%, 86% 8%, 88% 10%, 90% 6%, 92% 10%, 94% 8%, 96% 10%, 98% 7%, 100% 10%, 100% 100%, 0 100%)",
        }}
      >
        <div className="w-full px-2 md:px-4 max-w-7xl mx-auto py-8 md:py-0 md:-mt-16">
          {/* Main Grid Container */}
          <div className="grid grid-cols-3 md:grid-cols-7 gap-0 border-2 border-white/30">
            {/* Left Side - 3 Logos */}
            <div className="hidden md:grid col-span-1 grid-rows-3">
              {[
                { name: "Dell", logo: "/brand-logos/dell.png" },
                { name: "Apple", logo: "/brand-logos/apple.png" },
                { name: "Alienware", logo: "/brand-logos/alienware.png" },
              ].map((company, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center h-20 md:h-32 border border-white/30 hover:bg-white/10 transition-all duration-300"
                >
                  <div className={`relative brightness-0 invert opacity-90 ${company.name === "Alienware" ? "w-16 h-8 md:w-28 md:h-14" : "w-12 h-6 md:w-20 md:h-10"}`}>
                    <Image
                      src={company.logo}
                      alt={company.name}
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Center Section */}
            <div className="col-span-3 md:col-span-5">
              {/* Top Row - 5 Logos */}
              <div className="grid grid-cols-3 md:grid-cols-5">
                {[
                  { name: "HP", logo: "/brand-logos/hp.png" },
                  { name: "Lenovo", logo: "/brand-logos/lenovo.png" },
                  { name: "Asus", logo: "/brand-logos/asus.png" },
                  { name: "Acer", logo: "/brand-logos/acer.png" },
                  { name: "MSI", logo: "/brand-logos/msi.png" },
                ].map((company, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-center h-24 md:h-32 border border-white/30 hover:bg-white/10 transition-all duration-300 ${index >= 3 ? 'hidden md:flex' : ''}`}
                  >
                    <div className="relative w-14 h-7 md:w-20 md:h-10 brightness-0 invert opacity-90">
                      <Image
                        src={company.logo}
                        alt={company.name}
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Center Text - Scrolling Ticker */}
              <div className="relative flex items-center justify-center h-24 md:h-32 border border-white/30 col-span-3 md:col-span-5 overflow-hidden">
                {/* Left Fade */}
                <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-[#2053db] to-transparent z-10" />

                {/* Scrolling Text */}
                <div className="flex w-max animate-ticker">
                  {[...Array(8)].map((_, i) => (
                    <h3
                      key={i}
                      className={`text-xl md:text-4xl font-bold px-4 md:px-8 whitespace-nowrap ${i % 2 === 0
                        ? 'text-white'
                        : 'text-transparent [-webkit-text-stroke:1px_white] md:[-webkit-text-stroke:2px_white] [text-stroke:1px_white] md:[text-stroke:2px_white]'
                        }`}
                    >
                      Trusted by Leading Brands
                    </h3>
                  ))}
                </div>

                {/* Right Fade */}
                <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-[#2053db] to-transparent z-10" />
              </div>

              {/* Bottom Row - 5 Logos */}
              <div className="grid grid-cols-3 md:grid-cols-5">
                {[
                  { name: "Samsung", logo: "/brand-logos/samsung.png" },
                  { name: "ROG", logo: "/brand-logos/rog.png" },
                  { name: "Microsoft", logo: "/brand-logos/microsoft.png" },
                  { name: "Sony", logo: "/brand-logos/sony.png" },
                  { name: "Razer", logo: "/brand-logos/razer.png" },
                ].map((company, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-center h-24 md:h-32 border border-white/30 hover:bg-white/10 transition-all duration-300 ${index >= 3 ? 'hidden md:flex' : ''}`}
                  >
                    <div className={`relative brightness-0 invert opacity-90 ${company.name === "Samsung" || company.name === "Razer" ? "w-16 h-8 md:w-28 md:h-14" : "w-14 h-7 md:w-20 md:h-10"}`}>
                      <Image
                        src={company.logo}
                        alt={company.name}
                        fill
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - 3 Logos */}
            <div className="hidden md:grid col-span-1 grid-rows-3">
              {[
                { name: "Intel", logo: "/brand-logos/intel.png" },
                { name: "AMD", logo: "/brand-logos/amd.png" },
                { name: "NVIDIA", logo: "/brand-logos/mi.png" },
              ].map((company, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center h-32 border border-white/30 hover:bg-white/10 transition-all duration-300"
                >
                  <div className="relative w-20 h-10 brightness-0 invert opacity-90">
                    <Image
                      src={company.logo}
                      alt={company.name}
                      fill
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Light Blue Section - Overlapping the dark blue */}
      <div
        className="relative md:absolute md:bottom-0 left-0 right-0 h-auto md:h-[37%] bg-blue-200 flex items-center justify-center z-20 -mt-12 md:-mt-20 lg:-mt-24 xl:-mt-28"
        style={{
          clipPath:
            "polygon(0 10%, 2% 8%, 4% 10%, 6% 8%, 8% 10%, 10% 6%, 12% 10%, 14% 8%, 16% 10%, 18% 7%, 20% 10%, 22% 8%, 24% 10%, 26% 6%, 28% 10%, 30% 8%, 32% 10%, 34% 7%, 36% 10%, 38% 8%, 40% 10%, 42% 6%, 44% 10%, 46% 8%, 48% 10%, 50% 7%, 52% 10%, 54% 8%, 56% 10%, 58% 6%, 60% 10%, 62% 8%, 64% 10%, 66% 7%, 68% 10%, 70% 8%, 72% 10%, 74% 6%, 76% 10%, 78% 8%, 80% 10%, 82% 7%, 84% 10%, 86% 8%, 88% 10%, 90% 6%, 92% 10%, 94% 8%, 96% 10%, 98% 7%, 100% 10%, 100% 100%, 0 100%)",
        }}
      >
        <div className="w-full max-w-7xl px-4 md:px-8 pt-24 pb-12 md:pt-28 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-12">
          {/* Left side content */}
          <div className="w-full md:w-1/2 space-y-3 md:space-y-6">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">
              Bulk & Corporate Orders
              <span className="block text-[#2053db] mt-1 md:mt-2 text-xl md:text-2xl lg:text-3xl">500+ Units & Enterprise Solutions</span>
            </h2>
            <p className="text-sm md:text-base lg:text-lg text-gray-600 leading-relaxed">
              Scale your business with our premium bulk ordering solutions. From startups to Fortune 500 companies,
              we provide enterprise-grade devices with volume discounts, dedicated support, and customized rental terms.
            </p>
            <div className="space-y-2 md:space-y-4">
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#2053db] rounded-full"></div>
                <span className="text-xs md:text-sm lg:text-base text-gray-700">Volume discounts for 500+ unit orders</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#2053db] rounded-full"></div>
                <span className="text-xs md:text-sm lg:text-base text-gray-700">Customized corporate rental programs</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#2053db] rounded-full"></div>
                <span className="text-xs md:text-sm lg:text-base text-gray-700">Dedicated account management & priority support</span>
              </div>
              <div className="flex items-center gap-2 md:gap-3">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#2053db] rounded-full"></div>
                <span className="text-xs md:text-sm lg:text-base text-gray-700">Flexible terms & bulk delivery options</span>
              </div>
            </div>
          </div>

          {/* Right side images */}
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 md:gap-6">
            {[
              { image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=400&fit=crop", borderRadius: "rounded-t-3xl rounded-bl-3xl" },
              { image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=400&fit=crop", borderRadius: "rounded-t-3xl rounded-br-3xl" },
              { image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=400&h=400&fit=crop", borderRadius: "rounded-b-3xl rounded-tl-3xl" },
              { image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop", borderRadius: "rounded-b-3xl rounded-tr-3xl" },
            ].map((item, index) => (
              <div key={index} className="items-center">
                <div className={`relative w-full h-32 md:h-36 lg:h-44 overflow-hidden transition-shadow ${item.borderRadius}`}>
                  <Image src={item.image} alt="Corporate workspace" fill className="object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <style jsx>{`
      @keyframes ticker {
        0% {
          transform: translateX(0);
        }
        100% {
          transform: translateX(-50%);
        }
      }

      .animate-ticker {
        animation: ticker 15s linear infinite;
      }
    `}</style>
  </main>
)

export default AboutUs