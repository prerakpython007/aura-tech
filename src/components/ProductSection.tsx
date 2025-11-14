"use client";
import Image from "next/image";

const ProductSection = () => {
  const companies = [
    { 
      name: "Dell", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dell_logo_2016.svg/1200px-Dell_logo_2016.svg.png" 
    },
    { 
      name: "Apple", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1024px-Apple_logo_black.svg.png" 
    },
    { 
      name: "HP", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/HP_logo_2012.svg/1024px-HP_logo_2012.svg.png" 
    },
    { 
      name: "Lenovo", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Lenovo_global_logo.svg/1024px-Lenovo_global_logo.svg.png" 
    },
    { 
      name: "Asus", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/ASUS_Logo.svg/1024px-ASUS_Logo.svg.png" 
    },
    { 
      name: "Acer", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Acer_logo_2011.svg/1024px-Acer_logo_2011.svg.png" 
    },
    { 
      name: "MSI", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/MSI_logo.svg/1024px-MSI_logo.svg.png" 
    },
    { 
      name: "Samsung", 
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/1024px-Samsung_Logo.svg.png" 
    },
  ];

  return (
    <div className="w-full bg-white py-12 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-8">
          Trusted by Leading Brands
        </h3>

        {/* Logo Ticker */}
        <div className="relative">
          {/* Left Fade */}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10" />

          {/* Scrolling Wrapper */}
          <div className="overflow-hidden">
            <div className="flex w-max animate-marquee">
              {[...companies, ...companies].map((company, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-24 h-12 mx-8 relative grayscale hover:grayscale-0 transition-all duration-300"
                >
                  <Image
                    src={company.logo}
                    alt={company.name}
                    fill
                    className="object-contain"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Fade */}
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10" />
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          display: flex;
          animation: marquee 25s linear infinite;
        }

        /* Smooth animation on hover pause */
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default ProductSection;