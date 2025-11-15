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
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white"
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

      {/* Social Media Icons - Right Side */}
      <div className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 flex flex-col gap-4 lg:gap-6">
        {/* Instagram */}
        <a
          href="#"
          className="group relative flex items-center justify-end overflow-visible transition-all duration-500"
        >
          <span className="absolute right-12 lg:right-14 whitespace-nowrap text-gray-500 font-light text-sm lg:text-base flex items-center h-10 lg:h-12">
            Instagram
          </span>
          <div className="relative w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center text-black bg-white rounded-full transition-all duration-500 z-10">
            <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </div>
        </a>

        {/* Facebook */}
        <a
          href="#"
          className="group relative flex items-center justify-end overflow-visible transition-all duration-500"
        >
          <span className="absolute right-12 lg:right-14 whitespace-nowrap text-gray-500 font-light text-sm lg:text-base flex items-center h-10 lg:h-12">
            Facebook
          </span>
          <div className="relative w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center text-black bg-white rounded-full transition-all duration-500 z-10">
            <svg className="w-5 h-5 lg:w-6 lg:h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </div>
        </a>

        {/* X (Twitter) */}
        <a
          href="#"
          className="group relative flex items-center justify-end overflow-visible transition-all duration-500"
        >
          <span className="absolute right-12 lg:right-14 whitespace-nowrap text-gray-500 font-light text-sm lg:text-base flex items-center h-10 lg:h-12">
            Twitter
          </span>
          <div className="relative w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center text-black bg-white rounded-full transition-all duration-500 z-10">
            <svg className="w-4 h-4 lg:w-5 lg:h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </div>
        </a>
      </div>

      {/* Main content - Made smaller */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 lg:px-6 mt-8 lg:mt-12">
        <div
          className="relative text-center backdrop-blur-sm bg-white/60 rounded-full px-4 lg:px-8 py-4 lg:py-6 pointer-events-none"
          style={{
            transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        >
          <h1 className="relative text-2xl md:text-3xl lg:text-4xl xl:text-6xl font-bold text-gray-900 leading-tight flex flex-col md:flex-row items-center justify-center gap-2 lg:gap-3 xl:gap-4">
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
      <div className="absolute bottom-0 left-0 w-full h-12 lg:h-14 bg-[#5688fb] z-5 flex items-center justify-between px-3 lg:px-6">
        <p className="text-white font-medium text-xs whitespace-nowrap">
          bestrentals / bestquality / fastdelivery
        </p>

        {/* Center blob with buttons - Made smaller */}
        <div className="w-[200px] lg:w-[250px] h-10 lg:h-12 bg-[#5688fb] rounded-full -translate-y-1/2 flex items-center justify-center gap-2 lg:gap-3">
          <button
            onClick={handleBuyNow}
            className="group relative px-3 lg:px-6 py-1 lg:py-2 bg-white/55 hover:bg-[#165cff] font-bold text-black hover:text-white transition-all duration-300 shadow-lg border border-white rounded-full text-xs lg:text-sm"
          >
            <span className="relative z-10">Buy Now</span>
          </button>

          <button
            onClick={handleRentNow}
            className="group relative px-3 lg:px-6 py-1 lg:py-2 bg-white hover:bg-[#165cff] text-black font-bold rounded-full transition-all duration-300 shadow-lg text-xs lg:text-sm"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-500">Rent Now</span>
          </button>
        </div>

        <p className="text-white font-medium text-xs whitespace-nowrap">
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