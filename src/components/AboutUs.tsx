"use client";
import Image from "next/image";

const AboutUs = () => (
  <section className="w-full bg-gradient-to-br from-slate-50 via-blue-25 to-indigo-50 min-h-[520px] relative overflow-hidden">
    {/* Enhanced Marquee at top */}
    <div className="w-full bg-gradient-to-r from-[#25a9ff]/20 via-[#e3f2fd]/60 to-[#667eea]/20 py-2 overflow-hidden border-b border-[#25a9ff]/30 shadow-sm flex items-center">
      <div className="relative w-full overflow-hidden h-8 flex items-center">
        <div className="absolute left-0 top-0 flex items-center animate-marquee2 whitespace-nowrap">
          {/* Repeat the marquee content twice for seamless loop */}
          {[...Array(2)].map((_, repeatIdx) => (
            <div key={repeatIdx} className="flex items-center gap-12 px-4">
              <span className="flex items-center gap-2 text-[#181c24] font-bold text-base tracking-wide">
                <svg width="18" height="18" fill="#25a9ff" className="inline">
                  <circle cx="9" cy="9" r="8" />
                </svg>
                Trusted Brands
              </span>
              <span className="mx-12"></span>
              <span className="flex items-center gap-2 text-[#181c24] font-bold text-base tracking-wide">
                <svg width="18" height="18" fill="#25a9ff" className="inline">
                  <circle cx="9" cy="9" r="8" />
                </svg>
                Latest Models
              </span>
              <span className="mx-12"></span>
              <span className="flex items-center gap-2 text-[#181c24] font-bold text-base tracking-wide">
                <svg width="18" height="18" fill="#25a9ff" className="inline">
                  <circle cx="9" cy="9" r="8" />
                </svg>
                Fast Delivery
              </span>
              <span className="mx-12"></span>
              <span className="flex items-center gap-2 text-[#181c24] font-bold text-base tracking-wide">
                <svg width="18" height="18" fill="#25a9ff" className="inline">
                  <circle cx="9" cy="9" r="8" />
                </svg>
                Expert Support
              </span>
              <span className="mx-12"></span>
              <span className="flex items-center gap-2 text-[#181c24] font-bold text-base tracking-wide">
                <svg width="18" height="18" fill="#25a9ff" className="inline">
                  <circle cx="9" cy="9" r="8" />
                </svg>
                100% Genuine Products
              </span>
              <span className="mx-12"></span>
              <span className="flex items-center gap-2 text-[#181c24] font-bold text-base tracking-wide">
                <svg width="18" height="18" fill="#25a9ff" className="inline">
                  <circle cx="9" cy="9" r="8" />
                </svg>
                Best Price Guarantee
              </span>
              <span className="mx-12"></span>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .animate-marquee2 {
          animation: marquee2 28s linear infinite;
        }
        @keyframes marquee2 {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>

    {/* NEW ELEGANT Background Design */}
    <div className="absolute inset-0 pointer-events-none z-0">
      {/* Subtle Wave Pattern */}
      <svg
        className="absolute bottom-0 left-0 w-full h-[300px]"
        viewBox="0 0 1200 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0,200 C300,100 600,250 900,150 1200,50 1200,200 1200,200 L1200,300 L0,300 Z"
          fill="#25a9ff"
          fillOpacity="0.05"
        />
        <path
          d="M0,250 C400,150 800,300 1200,200"
          stroke="#667eea"
          strokeWidth="2"
          fill="none"
          opacity="0.1"
        />
      </svg>
      {/* Futuristic floating shapes around image */}
      <div className="absolute top-24 left-16 w-20 h-20 bg-[#25a9ff]/10 rounded-full blur-2xl"></div>
      <div className="absolute bottom-32 right-24 w-16 h-16 bg-[#667eea]/10 rounded-full blur-2xl"></div>
      <div className="absolute top-1/2 left-8 w-6 h-6 bg-[#25a9ff]/30 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-1/4 right-16 w-4 h-4 bg-[#667eea]/20 rounded-full animate-bounce delay-300"></div>
      <div className="absolute top-1/3 right-1/3 w-12 h-12 bg-[#25a9ff]/15 rounded-full blur-lg"></div>
      <div className="absolute bottom-10 left-1/2 w-8 h-8 bg-[#667eea]/15 rounded-full blur-lg"></div>
    </div>

    <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-12">
      {/* Left: Text */}
      <div className="flex-1 flex flex-col items-start mb-16 md:mb-0">
        <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-[#181c24] via-[#25a9ff] to-[#667eea] bg-clip-text text-transparent mb-8 leading-[0.9] tracking-[-0.02em]">
          Buy or Rent Laptops
        </h1>

        <h2 className="text-2xl md:text-3xl font-bold text-[#25a9ff] mb-6 tracking-wide">
          Same Day Delivery
        </h2>

        <p className="text-[#232a36] text-lg mb-8 max-w-xl leading-relaxed">
          Premium laptops for purchase or flexible rental plans. Gaming laptops,
          business notebooks at best prices. Authorized dealer for HP, Dell,
          ASUS, Lenovo, Apple MacBook.
        </p>

        {/* AI Laptop Finder and View All Laptops buttons side by side */}
        <div className="flex gap-4 mb-8">
          <button className="bg-gradient-to-r from-[#25a9ff] via-[#42a5f5] to-[#1e88e5] text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 cursor-pointer border border-[#25a9ff]/20 text-sm">
            🤖 AI Laptop Finder
          </button>
          <button className="bg-[#f94f1c] text-white font-semibold px-6 py-3 rounded-xl shadow hover:bg-[#d63d0f] transition flex items-center gap-2 cursor-pointer text-sm">
            View All Laptops <span className="text-lg">▢</span>
          </button>
        </div>

        {/* ✓ FEATURES - ONE LINE */}
        <div className="flex flex-wrap gap-6 text-[#181c24] text-sm font-semibold">
          <span className="flex items-center gap-1">
            <span className="text-[#25a9ff]">✓</span> Free Delivery
          </span>
          <span className="flex items-center gap-1">
            <span className="text-[#25a9ff]">✓</span> Easy EMI
          </span>
          <span className="flex items-center gap-1">
            <span className="text-[#25a9ff]">✓</span> 24/7 Support
          </span>
          <span className="flex items-center gap-1">
            <span className="text-[#25a9ff]">✓</span> Best Prices
          </span>
        </div>
      </div>

      {/* Right: ONLY IMAGE - Increased Size, No Container/Design */}
      <div className="flex-1 flex flex-col items-center relative mt-10 md:mt-0">
        <Image
          src="/about.png"
          alt="Laptop Splash"
          width={600}
          height={600}
          className="object-cover"
          priority
        />
      </div>
    </div>

    {/* Left-side decorative design only */}
    <div className="absolute left-0 top-0 h-full w-1/3 pointer-events-none z-0">
      {/* Abstract polygon shape bottom left */}
      <svg
        className="absolute bottom-0 left-0 w-[320px] h-[180px]"
        viewBox="0 0 320 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <polygon
          points="320,180 0,180 0,60 80,30 200,90 320,120"
          fill="#25a9ff"
          fillOpacity="0.10"
        />
        <polygon
          points="0,180 0,100 80,60 200,120 320,180"
          fill="#667eea"
          fillOpacity="0.13"
        />
      </svg>
      {/* Floating dots */}
      <div className="absolute bottom-24 left-32 w-8 h-8 bg-[#25a9ff]/30 rounded-full blur-lg"></div>
      <div className="absolute bottom-40 left-80 w-4 h-4 bg-[#667eea]/20 rounded-full blur-md"></div>
      <div className="absolute bottom-16 left-24 w-6 h-6 bg-[#25a9ff]/15 rounded-full blur-md"></div>
      {/* Top left diagonal bar */}
      <div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-[#25a9ff]/40 to-transparent -rotate-12"></div>
    </div>
  </section>
);

export default AboutUs;