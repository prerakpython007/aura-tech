"use client";
import React, { useState, useEffect } from "react";
import { Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import HeroSection from "@/components/HeroSection";
import Services from "@/components/Services";
import LatestDeals from "@/components/Latest-deals";
import ProductGrid from "@/components/Products";
import AboutUs from "@/components/AboutUs";

export default function ConnectPage() {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Lock scroll when popup is visible
    document.body.style.overflow = 'hidden';

    // Show popup after a short delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'unset';
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    // Redirect to home page after closing
    setTimeout(() => {
      router.push("/");
    }, 300);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Website Content */}
      <main className="flex flex-col items-center w-full">
        <section id="hero" className="w-full">
          <HeroSection/>
        </section>
        <section id="services" className="w-full">
          <Services/>
        </section>
        <section id="laptops" className="w-full">
          <LatestDeals/>
        </section>
        <section id="products" className="w-full">
          <ProductGrid />
        </section>
        <section id="about" className="w-full">
          <AboutUs />
        </section>
      </main>

      {/* Popup Overlay */}
      {isVisible && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] transition-opacity duration-300 animate-fadeIn"
            onClick={handleClose}
          />

          {/* Popup Card */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[10000] animate-scaleIn">
            <div className="relative bg-white rounded-3xl w-[90vw] max-w-md overflow-hidden shadow-xl">
          {/* Arrow Background - Positioned behind content */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 flex flex-col items-center justify-center opacity-30">
            {/* First arrow head with fade */}
            <svg className="w-[800px] h-[400px]" viewBox="0 0 200 100" fill="none">
              <defs>
                <linearGradient id="connectArrowGradient1" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
                  <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.3 }} />
                  <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.5 }} />
                </linearGradient>
              </defs>
              <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#connectArrowGradient1)" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {/* Second arrow head with fade */}
            <svg className="w-[800px] h-[400px] -mt-[330px]" viewBox="0 0 200 100" fill="none">
              <defs>
                <linearGradient id="connectArrowGradient2" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
                  <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.3 }} />
                  <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.5 }} />
                </linearGradient>
              </defs>
              <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#connectArrowGradient2)" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Content */}
          <div className="relative z-10 p-8 md:p-10">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <div className="relative w-24 h-24 md:w-32 md:h-32">
                <Image
                  src="/Final_logo.svg"
                  alt="Aura Tech Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Title */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Connect with <span className="text-[#2053db]">Aura Tech</span>
              </h2>
              <p className="text-sm md:text-base text-gray-600">
                Follow us on social media for latest updates and deals
              </p>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center justify-center gap-4 md:gap-6 mb-8">
              {/* Instagram */}
              <a
                href="https://instagram.com/auratech"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-4 md:p-5 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-2xl border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150"
              >
                <Instagram className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-4 md:p-5 bg-[#25D366] rounded-2xl border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150"
              >
                <svg
                  className="w-7 h-7 md:w-8 md:h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/company/auratech"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-4 md:p-5 bg-[#0077B5] rounded-2xl border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150"
              >
                <Linkedin className="w-7 h-7 md:w-8 md:h-8 text-white" />
              </a>
            </div>

            {/* Back to Home button */}
            <button
              onClick={handleClose}
              className="w-full px-6 py-3 md:py-4 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150 text-sm md:text-base"
            >
              Back to Home
            </button>
          </div>
        </div>
          </div>
        </>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
