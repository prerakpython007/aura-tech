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

            <div className="flex flex-col lg:flex-row gap-6">
              {/* Filters Sidebar */}
              <div className="lg:w-72 flex-shrink-0">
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
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredIPhones.map((iphone) => (
                      <div
                        key={iphone.id}
                        onClick={() => router.push(`/iphone/${iphone.id}`)}
                        className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
                      >
                        <div className="relative h-72 bg-gray-100">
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
                            className="absolute top-4 right-4 p-2 bg-white/90 rounded-full backdrop-blur-sm hover:bg-white transition-colors duration-200 shadow-lg"
                          >
                            <svg
                              className={`w-6 h-6 transition-colors duration-200 ${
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
                            <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                              {iphone.discount}
                            </div>
                          )}
                        </div>

                        <div className="p-6">
                          <h3 className="font-semibold text-gray-800 text-base mb-1 line-clamp-1">
                            {iphone.name}
                          </h3>
                          <div className="text-xs text-gray-500 mb-2">{iphone.brand}</div>

                          {iphone.rating && (
                            <div className="flex items-center gap-2 mb-3">
                              <div className="flex items-center gap-0.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <div
                                    key={star}
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      star <= (iphone.rating || 0) ? "bg-[#2053db]" : "bg-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-xs text-gray-500">({iphone.reviews || 0})</span>
                            </div>
                          )}

                          <div className="h-[1px] bg-gray-200 mb-3"></div>

                          <div className="mb-3">
                            <div className="text-lg font-bold text-gray-800">
                              ₹{iphone.price.toLocaleString()}
                            </div>
                            <div className="text-xs text-gray-500">Buy Price</div>
                          </div>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              router.push(`/iphone/${iphone.id}`);
                            }}
                            className="w-full px-6 py-2.5 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150"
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
      `}</style>
    </div>
  );
}
