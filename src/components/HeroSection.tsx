"use client";
import React, { useState, useEffect } from "react";

const HeroSection = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [count, setCount] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 40;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 40;
    setMousePosition({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const target = 500;
    const increment = target / (duration / 16); // 60fps

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="relative min-h-[120vh] flex items-center justify-center overflow-hidden bg-[#060509]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dotted background */}
      <div className="absolute inset-0 bg-dotted-pattern"></div>

      {/* Subtle gradient orbs */}
    

      {/* Ticker - Behind the image */}
      <div className="absolute top-1/2 -translate-y-80 left-0 w-full overflow-hidden opacity-30 z-0">
        <div className="ticker-wrapper">
          <div className="ticker-content">
            <span className="text-9xl font-bold text-gray-400 whitespace-nowrap leading-relaxed">
              WELCOME TO AURA TECH • WELCOME TO AURA TECH • WELCOME TO AURA TECH • WELCOME TO AURA TECH •
            </span>
          </div>
        </div>
      </div>

      {/* Laptop image with fade effect */}
      <div className="absolute inset-0 flex items-center justify-center pt-20 z-5">
        <div className="relative w-full max-w-3xl">
          <img
            src="/heroLaptop.png"
            alt="Laptop"
            className="w-full h-auto object-contain"
            style={{
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
              transition: 'transform 0.3s ease-out',

            }}
          />
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 mt-44">
        <div className="relative text-center backdrop-blur-xl bg-black/30 rounded-3xl px-12 py-16 border border-white/10 pointer-events-none">
          {/* Subtle glow effect */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-xl opacity-50"></div>

          <h1 className="relative text-5xl lg:text-5xl font-bold text-white leading-tight">
            Premium refurbished laptops with<br />{count}+ options to buy or rent in one click.
          </h1>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4 mt-8 pointer-events-auto">
          {/* Buy Now Button - Black Background */}
          <button className="group relative px-8 py-3 bg-white text-black font-medium rounded-full overflow-hidden transition-all duration-300 hover:scale-105">
            <span className="relative z-10">Buy Now</span>
          </button>

          {/* Rent Now Button - Blur background with Blue on Hover */}
          <button className="group relative px-8 py-3 bg-white/10 backdrop-blur-md text-white font-medium rounded-full border border-white/30 overflow-hidden transition-all duration-300 hover:scale-105 hover:border-blue-500/50">
            <span className="relative z-10">Rent Now</span>
            <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          </button>
        </div>
      </div>

      <style jsx>{`
        .bg-dotted-pattern {
          background-image: radial-gradient(circle, #FFFFFF1A 1.5px, transparent 1.5px);
          background-size: 15px 15px;
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.05);
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }

        .animate-pulse-slow-delayed {
          animation: pulse-slow 8s ease-in-out infinite 4s;
        }

        @keyframes ticker-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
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
          padding-right: 2rem;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
