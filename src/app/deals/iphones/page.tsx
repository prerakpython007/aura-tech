"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";

interface iPhone {
  id: string;
  name: string;
  brand: string;
  price: number;
  specs: string;
  description: string;
  image: string;
  discount?: string;
  rating?: number;
  reviews?: number;
}

export default function DealsIPhonesPage() {
  const router = useRouter();
  const [iphones, setIPhones] = useState<iPhone[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [isFilterDrawerClosing, setIsFilterDrawerClosing] = useState<boolean>(false);

  // Static iPhone data
  const staticPhones: iPhone[] = [
    {
      id: "1",
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 159900,
      specs: "A17 Pro chip, 256GB",
      description: "The ultimate iPhone with titanium design",
      image: "/iphone-15-pro-max.webp",
      discount: "10% OFF",
      rating: 5,
      reviews: 342
    },
    {
      id: "2",
      name: "iPhone 15 Pro",
      brand: "Apple",
      price: 134900,
      specs: "A17 Pro chip, 128GB",
      description: "Pro performance in a compact size",
      image: "/iphone-15-pro.webp",
      rating: 5,
      reviews: 289
    },
    {
      id: "3",
      name: "iPhone 15",
      brand: "Apple",
      price: 79900,
      specs: "A16 Bionic, 128GB",
      description: "Dynamic Island and advanced camera",
      image: "/iphone-15.webp",
      rating: 4,
      reviews: 456
    },
    {
      id: "4",
      name: "iPhone 15 Plus",
      brand: "Apple",
      price: 89900,
      specs: "A16 Bionic, 128GB",
      description: "Larger display with all-day battery",
      image: "/iphone-15plus.webp",
      rating: 4,
      reviews: 234
    },
    {
      id: "5",
      name: "iPhone 14",
      brand: "Apple",
      price: 69900,
      specs: "A15 Bionic, 128GB",
      description: "Great value and performance",
      image: "/iphone-14.webp",
      discount: "20% OFF",
      rating: 4,
      reviews: 678
    },
    {
      id: "6",
      name: "iPhone 14 Pro",
      brand: "Apple",
      price: 109900,
      specs: "A16 Bionic, 128GB",
      description: "Previous gen Pro with exceptional performance",
      image: "/iphone-14-pro.webp",
      discount: "15% OFF",
      rating: 5,
      reviews: 567
    },
  ];

  // Load favorites from localStorage
  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem("favorites");
      if (storedFavorites) {
        const favoriteIds = JSON.parse(storedFavorites);
        setFavorites(new Set(favoriteIds));
      }
    } catch (error) {
      console.error("Error loading favorites:", error);
    }
  }, []);

  // Load iPhones
  useEffect(() => {
    setIPhones(staticPhones);
    setLoading(false);
  }, []);

  // Scroll lock when mobile filters are open
  useEffect(() => {
    if (showMobileFilters) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showMobileFilters]);

  // Function to close mobile filters with animation
  const closeMobileFilters = () => {
    setIsFilterDrawerClosing(true);
    setTimeout(() => {
      setShowMobileFilters(false);
      setIsFilterDrawerClosing(false);
    }, 300);
  };

  const toggleFavorite = (iphoneId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      const isAdding = !newFavorites.has(iphoneId);

      if (newFavorites.has(iphoneId)) {
        newFavorites.delete(iphoneId);
      } else {
        newFavorites.add(iphoneId);
      }

      try {
        localStorage.setItem("favorites", JSON.stringify(Array.from(newFavorites)));
        setToastMessage(isAdding ? "Added to favourites" : "Removed from favourites");
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      } catch (error) {
        console.error("Error saving favorites:", error);
      }

      return newFavorites;
    });
  };

  const filteredIPhones = iphones.filter(iphone => {
    if (iphone.price < priceRange[0] || iphone.price > priceRange[1]) return false;
    if (selectedRating > 0 && (!iphone.rating || iphone.rating < selectedRating)) return false;
    return true;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
          <div className="text-gray-600">Loading deals...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-sans min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 w-full mt-20">
        <section className="w-full bg-gray-100 min-h-screen py-6">
          <div className="max-w-[92rem] mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-12 h-0.5 bg-[#2053db]"></div>
                <h2 className="text-5xl lg:text-6xl font-bold text-[#000000]">
                  Latest <span className="text-[#2053db]">iPhones</span>
                </h2>
                <div className="w-12 h-0.5 bg-[#2053db]"></div>
              </div>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">Premium smartphones at great prices</p>
            </div>

            {/* Mobile Filter Button */}
            <div className="lg:hidden mb-4">
              <button
                onClick={() => setShowMobileFilters(true)}
                className="w-full px-4 py-3 bg-white rounded-xl border-2 border-gray-300 font-semibold text-sm flex items-center justify-between hover:border-[#2053db] transition-colors duration-200"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  Filters
                </span>
                {(selectedRating > 0 || priceRange[1] < 200000) && (
                  <span className="px-2 py-0.5 bg-[#2053db] text-white rounded-full text-xs">Active</span>
                )}
              </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
              {/* Filters Sidebar */}
              <div className="hidden lg:block lg:w-72 flex-shrink-0">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Filters</h3>

                  {/* Price Filter */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-700 mb-3">Price Range</h4>
                    <div className="space-y-2">
                      <input
                        type="range"
                        min="0"
                        max="200000"
                        step="1000"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full slider"
                      />
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>₹{priceRange[0].toLocaleString()}</span>
                        <span>₹{priceRange[1].toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Rating Filter */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-700 mb-3">Minimum Rating</h4>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          onClick={() => setSelectedRating(rating === selectedRating ? 0 : rating)}
                          className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                            selectedRating === rating
                              ? "bg-[#2053db] text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }`}
                        >
                          {rating}★
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Clear Filters */}
                  {(selectedRating > 0 || priceRange[1] < 200000) && (
                    <button
                      onClick={() => {
                        setSelectedRating(0);
                        setPriceRange([0, 200000]);
                      }}
                      className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
              </div>

              {/* Products Grid */}
              <div className="flex-1">
                {filteredIPhones.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                    {filteredIPhones.map((iphone) => (
                      <div
                        key={iphone.id}
                        onClick={() => router.push(`/iphone/${iphone.id}`)}
                        className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
                      >
                        <div className="relative h-40 md:h-72 bg-gray-100">
                          <Image
                            src={iphone.image}
                            alt={iphone.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(iphone.id);
                            }}
                            className="absolute top-2 right-2 md:top-4 md:right-4 p-1.5 md:p-2 bg-white/90 rounded-full backdrop-blur-sm hover:bg-white transition-colors duration-200 shadow-lg"
                          >
                            <svg
                              className={`w-4 h-4 md:w-6 md:h-6 transition-colors duration-200 ${
                                favorites.has(iphone.id) ? 'text-red-500 fill-current' : 'text-gray-400 hover:text-red-500'
                              }`}
                              fill={favorites.has(iphone.id) ? "currentColor" : "none"}
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          </button>

                          {iphone.discount && (
                            <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-red-500 text-white px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-sm font-semibold">
                              {iphone.discount}
                            </div>
                          )}
                        </div>

                        <div className="p-3 md:p-6">
                          <h3 className="font-semibold text-gray-800 text-xs md:text-base mb-0.5 md:mb-1 line-clamp-1">
                            {iphone.name}
                          </h3>
                          <div className="text-[10px] md:text-xs text-gray-500 mb-1 md:mb-2">{iphone.brand}</div>

                          {iphone.rating && (
                            <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-3">
                              <div className="flex items-center gap-0.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <div
                                    key={star}
                                    className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full ${
                                      star <= (iphone.rating || 0) ? "bg-[#2053db]" : "bg-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-[9px] md:text-xs text-gray-500">({iphone.reviews || 0})</span>
                            </div>
                          )}

                          <div className="h-[1px] bg-gray-200 mb-2 md:mb-3"></div>

                          <div className="mb-2 md:mb-3">
                            <div className="text-sm md:text-lg font-bold text-gray-800">
                              ₹{iphone.price.toLocaleString()}
                            </div>
                            <div className="text-[9px] md:text-xs text-gray-500">Buy Price</div>
                          </div>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              router.push(`/iphone/${iphone.id}`);
                            }}
                            className="w-full px-3 py-2 md:px-6 md:py-2.5 bg-[#2053db] text-white rounded-full font-semibold border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] md:hover:translate-x-[2px] md:hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] transition-all duration-150 text-[10px] md:text-base"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-gray-600 text-lg">No iPhones found matching your filters.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterSection />

      {/* Mobile Filter Drawer */}
      {showMobileFilters && (
        <>
          {/* Backdrop */}
          <div
            className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-300 ${
              isFilterDrawerClosing ? 'animate-fadeOut' : 'animate-fadeIn'
            }`}
            onClick={closeMobileFilters}
          />

          {/* Drawer */}
          <div className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-[70] lg:hidden max-h-[85vh] overflow-y-auto ${
            isFilterDrawerClosing ? 'animate-slideDown' : 'animate-slideUp'
          }`}>
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-3xl">
              <h3 className="text-lg font-bold text-gray-900">Filters</h3>
              <button
                onClick={closeMobileFilters}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Filter Content */}
            <div className="px-6 py-4">
              {/* Price Filter */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-700 mb-3">Price Range</h4>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="200000"
                    step="1000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full slider"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₹{priceRange[0].toLocaleString()}</span>
                    <span>₹{priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Rating Filter */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-700 mb-3">Minimum Rating</h4>
                <div className="flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      onClick={() => setSelectedRating(rating === selectedRating ? 0 : rating)}
                      className={`flex-1 px-3 py-2 rounded-full text-sm font-medium transition ${
                        selectedRating === rating
                          ? "bg-[#2053db] text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {rating}★
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex gap-3">
              <button
                onClick={() => {
                  setSelectedRating(0);
                  setPriceRange([0, 200000]);
                }}
                className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Clear All
              </button>
              <button
                onClick={closeMobileFilters}
                className="flex-1 px-4 py-3 bg-[#2053db] text-white rounded-xl font-semibold hover:bg-[#1a4bc7] transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-8 left-8 z-50 animate-slideInLeft">
          <div className="bg-white border-[3px] border-black rounded-2xl px-6 py-4 shadow-[4px_4px_0_#000] flex items-center gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-semibold text-gray-900">{toastMessage}</span>
          </div>
        </div>
      )}

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #2053db;
          cursor: pointer;
        }

        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #2053db;
          cursor: pointer;
        }

        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.3s ease-out;
        }

        @keyframes slideUp {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes slideDown {
          from {
            transform: translateY(0);
            opacity: 1;
          }
          to {
            transform: translateY(100%);
            opacity: 0;
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }

        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-in;
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-fadeOut {
          animation: fadeOut 0.3s ease-in;
        }
      `}</style>
    </div>
  );
}
