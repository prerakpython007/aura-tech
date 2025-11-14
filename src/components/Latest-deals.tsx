"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DealBanner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  bgGradient: string;
}

const LatestDeals = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const dealBanners: DealBanner[] = [
    {
      id: "laptops",
      title: "New Arrivals",
      subtitle: "Reasonable Refurbished Laptops",
      image: "/man-laptop.png",
      link: "/deals/laptops",
      bgGradient: "from-blue-500 via-purple-500 to-pink-500",
    },
    {
      id: "iphones",
      title: "Latest iPhones",
      subtitle: "Premium Smartphones at Great Prices",
      image: "/girl-laptop.png",
      link: "/deals/iphones",
      bgGradient: "from-green-500 via-teal-500 to-blue-500",
    },
  ];

  // Navigation handlers
  const handleNext = () => {
    if (currentIndex < dealBanners.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section className="w-full py-16 bg-white">
      <div className="w-full px-6 lg:px-8 xl:px-12 2xl:px-16">
        {/* Section Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Latest <span className="text-[#2053db]">Deals</span>
            </h2>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-gray-600">
            Grab the hottest deals on laptops and iPhones
          </p>
        </div>

        {/* Banner Carousel Container */}
        <div className="relative">
          {/* Navigation Buttons */}
          {dealBanners.length > 1 && (
            <>
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-3 bg-white rounded-full hover:bg-gray-100 transition-all ${
                  currentIndex === 0 ? "opacity-40 cursor-not-allowed" : "shadow-lg"
                }`}
              >
                <ChevronLeft className="w-6 h-6 text-gray-700" />
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex >= dealBanners.length - 1}
                className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-3 bg-white rounded-full hover:bg-gray-100 transition-all ${
                  currentIndex >= dealBanners.length - 1
                    ? "opacity-40 cursor-not-allowed"
                    : "shadow-lg"
                }`}
              >
                <ChevronRight className="w-6 h-6 text-gray-700" />
              </button>
            </>
          )}

          {/* Banner Track */}
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {dealBanners.map((banner) => (
                <Link
                  key={banner.id}
                  href={banner.link}
                  className="group flex-shrink-0 w-full"
                >
                  <div className={`relative h-[300px] bg-gradient-to-r ${banner.bgGradient} rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300`}>
                    {/* Banner Content */}
                    <div className="absolute inset-0 flex items-center justify-between px-8 md:px-16">
                      {/* Text Content */}
                      <div className="z-10">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-3">
                          {banner.title}
                        </h2>
                        <p className="text-lg md:text-xl text-white/90 mb-6">
                          {banner.subtitle}
                        </p>
                        <div className="inline-flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-all duration-200">
                          Shop Now
                          <span className="text-xl">→</span>
                        </div>
                      </div>

                      {/* Banner Image */}
                      <div className="relative w-[300px] h-[250px] hidden md:block">
                        <Image
                          src={banner.image}
                          alt={banner.title}
                          fill
                          className="object-contain"
                          sizes="300px"
                          unoptimized
                          priority
                        />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Carousel Indicators */}
          {dealBanners.length > 1 && (
            <div className="flex justify-center gap-2 mt-6">
              {dealBanners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    currentIndex === index
                      ? "w-6 bg-[#2053db]"
                      : "w-2 bg-gray-400 hover:bg-gray-500"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
};

export default LatestDeals;
