"use client"
import Image from "next/image"

const AboutUs = () => (
  <main className="w-full bg-gray-100">
    <section className="relative w-full h-auto md:h-[270vh] overflow-hidden">
      {/* Hero Text and Button */}
      <div className="relative pt-8 md:pt-32 text-center">
        <h1 className="text-2xl md:text-4xl lg:text-6xl font-bold text-gray-900 mb-1 md:mb-4">
          <span className="text-[#2053db]">Student </span>
            Exclusive  Deals

        </h1>
        <p className="text-sm md:text-lg lg:text-xl text-gray-700 mb-2 md:mb-8 px-4 max-w-2xl mx-auto">
          Unlock unbeatable laptop rental deals tailored for students. Experience top-tier technology at student-friendly prices, perfect for your academic journey.
        </p>

      </div>

      {/* Laptop Image Container */}
      <div className="relative w-[90%] h-[260px] md:h-[600px] lg:h-[800px] mx-auto z-0 mt-24 md:mt-0">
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
        className="relative md:absolute md:bottom-[25%] left-0 right-0 min-h-[450px] md:h-[35%] bg-[#2053db] flex items-center justify-center z-10 -mt-10 md:mt-0"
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
                { name: "Dell", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dell_logo_2016.svg/1200px-Dell_logo_2016.svg.png" },
                { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1024px-Apple_logo_black.svg.png" },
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
                  { name: "HP", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/HP_logo_2012.svg/1024px-HP_logo_2012.svg.png" },
                  { name: "Lenovo", logo: "/brand-logos/lenovo.png" },
                  { name: "Asus", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/ASUS_Logo.svg/1024px-ASUS_Logo.svg.png" },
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
                      className={`text-xl md:text-4xl font-bold px-4 md:px-8 whitespace-nowrap ${
                        i % 2 === 0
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
                  { name: "Sony", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Sony_logo.svg/1024px-Sony_logo.svg.png" },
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
                { name: "Intel", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Intel_logo_%282006-2020%29.svg/1024px-Intel_logo_%282006-2020%29.svg.png" },
                { name: "AMD", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/AMD_Logo.svg/1024px-AMD_Logo.svg.png" },
                { name: "NVIDIA", logo: "https://upload.wikimedia.org/wikipedia/sco/thumb/2/21/Nvidia_logo.svg/1024px-Nvidia_logo.svg.png" },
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

      <div
        className="relative md:absolute md:bottom-0 left-0 right-0 h-auto md:h-[37%] bg-blue-200 flex items-center justify-center z-10 -mt-20 md:mt-0"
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
    {/* <button className="mt-6 px-8 py-3 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150">
      Get Corporate Quote
    </button> */}
  </div>

  {/* Right side images - Same structure kept */}
  <div className="w-full md:w-1/2 grid grid-cols-2 gap-3 md:gap-6">
    {[
       {
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
      borderRadius: "rounded-t-3xl rounded-bl-3xl" // Fully rounded
    },
    {
      image: "data:image/jpeg;base64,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",
      borderRadius: "rounded-t-3xl rounded-br-3xl" // Top-right & bottom-left
    },
    {
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
      borderRadius: "rounded-b-3xl rounded-tl-3xl" // Bottom-right & top-left
    },
    {
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&w=300&h=300&fit=crop",
      borderRadius: "rounded-b-3xl rounded-tr-3xl" // Circular
    },
    ].map((item, index) => (
      <div key={index} className="items-center">
        <div className={`relative w-full h-32 md:h-36 lg:h-44 overflow-hidden transition-shadow ${item.borderRadius}`}>
          <Image src={item.image} alt="Product" fill className="object-cover" />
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