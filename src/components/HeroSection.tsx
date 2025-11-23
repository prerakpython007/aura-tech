"use client";
import React, { useState, useEffect } from "react";

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const images = [
    { 
      src: "/heroiphone2.png", 
      alt: "iPhone", 
      size: "max-w-xs lg:max-w-md", 
      position: "pt-32 lg:pt-40" 
    },
    { 
      src: "/heroLaptop.png", 
      alt: "Laptop", 
      size: "max-w-lg lg:max-w-2xl", 
      position: "pt-28 lg:pt-36" 
    },
    { 
      src: "/herogaminglaptop.png", 
      alt: "Gaming Laptop", 
      size: "max-w-xl lg:max-w-4xl", 
      position: "pt-24 lg:pt-32" 
    },
     { 
      src: "/heroiphonesall.png", 
      alt: "Gaming Laptop", 
      size: "max-w-xl lg:max-w-4xl", 
      position: "pt-24 lg:pt-32" 
    },
     { 
      src: "/herolaptop2.png", 
      alt: "Gaming Laptop", 
      size: "max-w-xl lg:max-w-4xl", 
      position: "pt-24 lg:pt-32" 
    },
     { 
      src: "/heroiphonecenter.png", 
      alt: "Gaming Laptop", 
      size: "max-w-xl lg:max-w-4xl", 
      position: "pt-24 lg:pt-32" 
    },
  ];

  const words = [
    { text: "Powerful", duration: 3500 },
    { text: "Fast", duration: 3500 },
    { text: "Reliable", duration: 3500 },
    { text: "Gaming", duration: 3500 },
    { text: "Performance", duration: 3500 },
    { text: "Tech", duration: 3500 },
  ];

  // Sync word and image changes together
  useEffect(() => {
    const CHANGE_INTERVAL = 3500; // Both text and images change every 3.5 seconds

    const timer = setTimeout(() => {
      setIsExiting(true);

      setTimeout(() => {
        setCurrentWordIndex((prevIndex) => (prevIndex + 1) % words.length);
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        setIsExiting(false);
      }, 500);
    }, CHANGE_INTERVAL);

    return () => clearTimeout(timer);
  }, [currentWordIndex, words.length, images.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 40;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 40;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  const handleBuyNow = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRentNow = () => {
    window.dispatchEvent(new CustomEvent('activateRentFilter'));
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      className="relative min-h-[95vh] md:min-h-[85vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-white"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dotted background */}
      <div className="absolute inset-0 bg-dotted-pattern"></div>

      {/* Faded upward arrow heads in background */}
      <div className="absolute top-1/2 left-1/2 mt-20 lg:mt-28 -translate-x-1/2 -translate-y-1/2 z-0 flex flex-col items-center justify-center">
        {/* First arrow head with fade */}
        <svg className="w-[1200px] h-[600px] lg:w-[2400px] lg:h-[1200px]" viewBox="0 0 200 100" fill="none">
          <defs>
            <linearGradient id="arrowGradient1" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.5 }} />
            </linearGradient>
          </defs>
          <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#arrowGradient1)" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {/* Second arrow head with fade */}
        <svg className="w-[1200px] h-[600px] lg:w-[2400px] lg:h-[1200px] -mt-[500px] lg:-mt-[1000px]" viewBox="0 0 200 100" fill="none">
          <defs>
            <linearGradient id="arrowGradient2" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.5 }} />
            </linearGradient>
          </defs>
          <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#arrowGradient2)" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      {/* Ticker - Behind the image */}
      <div className="absolute top-8 lg:top-14 left-0 w-full overflow-hidden opacity-20 z-0">
        <div className="ticker-wrapper">
          <div className="ticker-content">
            <span className="text-4xl md:text-6xl lg:text-9xl font-bold text-gray-300 whitespace-nowrap leading-relaxed">
              WELCOME TO AURA TECH • WELCOME TO AURA TECH • WELCOME TO AURA TECH • WELCOME TO AURA TECH •
            </span>
          </div>
        </div>
      </div>

      {/* Device image with fade effect and rotation */}
      <div className={`absolute inset-0 flex items-center justify-center ${images[currentImageIndex].position} z-5`}>
        <div className={`relative w-full ${images[currentImageIndex].size}`}>
          <img
            key={currentImageIndex}
            src={images[currentImageIndex].src || "/placeholder.svg"}
            alt={images[currentImageIndex].alt}
            className="w-full h-auto object-contain animate-fadeIn"
            style={{
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
              transition: 'transform 0.3s ease-out',
            }}
          />
        </div>
      </div>

      {/* Main content - Made smaller */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 lg:px-6 mt-8 lg:mt-12">
        <div
          className="relative text-center backdrop-blur-sm bg-white/60 rounded-full px-4 lg:px-8 py-4 lg:py-6"
          style={{
            transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <h1 className="relative text-2xl md:text-3xl lg:text-4xl xl:text-6xl font-bold text-gray-900 leading-tight flex flex-row items-center justify-center gap-2 lg:gap-3 xl:gap-4">
            <span>Aura</span>
            <span className="text-[#2053db] inline-block overflow-hidden" style={{ width: 'auto' }}>
              <span
                key={currentWordIndex}
                className={`inline-block ${isExiting ? 'animate-slideOut' : 'animate-slideUp'}`}
                style={{
                  width: 'fit-content',
                  transition: 'width 0.3s ease-in-out'
                }}
              >
                {words[currentWordIndex].text}
              </span>
            </span>
          </h1>
        </div>
      </div>

      {/* Bottom Bar - Made smaller */}
      <div className="absolute bottom-0 left-0 w-full h-14 md:h-12 lg:h-14 bg-[#5688fb] z-5 flex items-center justify-between px-2 md:px-3 lg:px-6">
        <p className="text-white font-medium text-[8px] md:text-xs whitespace-nowrap hidden sm:block">
          bestrentals / bestquality / fastdelivery
        </p>

        {/* Center blob with buttons - Made smaller */}
        <div className="w-[85%] sm:w-[200px] lg:w-[250px] h-10 md:h-10 lg:h-12 bg-[#5688fb] rounded-full absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center gap-2 md:gap-2 lg:gap-3 px-2 sm:px-0">
          <button
            onClick={handleBuyNow}
            className="group relative px-10 md:px-3 lg:px-6 py-1.5 md:py-1 lg:py-2 bg-white/55 hover:bg-[#165cff] font-bold text-black hover:text-white transition-all duration-300 shadow-lg border border-white rounded-full text-xs md:text-xs lg:text-sm"
          >
            <span className="relative z-10">Buy Now</span>
          </button>

          <button
            onClick={handleRentNow}
            className="group relative px-10 md:px-3 lg:px-6 py-1.5 md:py-1 lg:py-2 bg-white hover:bg-[#165cff] text-black font-bold rounded-full transition-all duration-300 shadow-lg text-xs md:text-xs lg:text-sm"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-500">Rent Now</span>
          </button>
        </div>

        <p className="text-white font-medium text-[8px] md:text-xs whitespace-nowrap hidden sm:block">
          affordable / reliable / trusted
        </p>
      </div>

      <style jsx>{`
        .bg-dotted-pattern {
          background-image: radial-gradient(circle, #e5e7eb 1.5px, transparent 1.5px);
          background-size: 12px 12px;
        }

        @keyframes ticker-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes slideUp {
          0% {
            transform: translateY(120%);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes slideOut {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateY(-120%);
            opacity: 0;
          }
        }

        /* Added fadeIn animation for image transitions */
        @keyframes fadeIn {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }

        .animate-slideUp {
          animation: slideUp 0.6s ease-out forwards;
        }

        .animate-slideOut {
          animation: slideOut 0.5s ease-in forwards;
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-in-out;
        }

        .ticker-wrapper {
          width: 100%;
          overflow: hidden;
        }

        .ticker-content {
          display: inline-flex;
          animation: ticker-scroll 30s linear infinite;
        }

        .ticker-content span {
          display: inline-block;
          padding-right: 1rem;
        }

        /* Responsive adjustments */
        @media (max-width: 1024px) {
          .bg-dotted-pattern {
            background-size: 10px 10px;
          }
        }

        @media (max-width: 768px) {
          .ticker-content span {
            padding-right: 0.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;