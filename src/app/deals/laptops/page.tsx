"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";

interface Laptop {
  id: string;
  price: number;
  rentPrice: number;
  name: string;
  specs: string;
  description: string;
  image: string;
  brand: string;
  discount?: string;
  rating?: number;
  reviews?: number;
}

export default function DealsLaptopsPage() {
  const router = useRouter();
  const [laptops, setLaptops] = useState<Laptop[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [isFilterDrawerClosing, setIsFilterDrawerClosing] = useState<boolean>(false);

  const brands = ["Dell", "Apple", "Lenovo", "HP", "Asus", "Acer", "MSI", "Samsung"];

  // Static laptop data
  const staticLaptops: Laptop[] = [
    {
      id: "1",
      name: "MacBook Pro 14\" M3",
      brand: "Apple",
      price: 169900,
      rentPrice: 8500,
      specs: "M3 chip, 16GB RAM, 512GB SSD",
      description: "Latest MacBook Pro with stunning performance",
      image: "https://images.unsplash.com/photo-1651241680016-cc9e407e7dc3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      discount: "15% OFF",
      rating: 5,
      reviews: 234
    },
    {
      id: "2",
      name: "Dell XPS 15",
      brand: "Dell",
      price: 135000,
      rentPrice: 7000,
      specs: "Intel i7, 16GB RAM, 512GB SSD",
      description: "Premium ultrabook with InfinityEdge display",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
      discount: "13% OFF",
      rating: 5,
      reviews: 189
    },
    {
      id: "3",
      name: "Lenovo ThinkPad X1",
      brand: "Lenovo",
      price: 125000,
      rentPrice: 6500,
      specs: "Intel i7, 16GB RAM, 1TB SSD",
      description: "Business-class laptop with legendary durability",
      image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=400&fit=crop",
      rating: 5,
      reviews: 312
    },
    {
      id: "4",
      name: "HP Envy 14",
      brand: "HP",
      price: 95000,
      rentPrice: 5000,
      specs: "Intel i5, 16GB RAM, 512GB SSD",
      description: "Sleek and powerful for creative professionals",
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=400&fit=crop",
      discount: "10% OFF",
      rating: 4,
      reviews: 156
    },
    {
      id: "5",
      name: "Asus ROG Strix G15",
      brand: "Asus",
      price: 145000,
      rentPrice: 7500,
      specs: "Ryzen 9, 32GB RAM, 1TB SSD, RTX 4060",
      description: "Gaming powerhouse with RGB lighting",
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=400&fit=crop",
      discount: "20% OFF",
      rating: 5,
      reviews: 287
    },
    {
      id: "6",
      name: "HP Spectre x360",
      brand: "HP",
      price: 125000,
      rentPrice: 6000,
      specs: "Intel i7, 16GB RAM, 512GB SSD",
      description: "Convertible 2-in-1 with stunning design",
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&h=400&fit=crop",
      rating: 4,
      reviews: 198
    },
    {
      id: "7",
      name: "Acer Swift 3",
      brand: "Acer",
      price: 65000,
      rentPrice: 3500,
      specs: "Ryzen 5, 8GB RAM, 512GB SSD",
      description: "Affordable and portable everyday laptop",
      image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&h=400&fit=crop",
      discount: "25% OFF",
      rating: 4,
      reviews: 423
    },
    {
      id: "8",
      name: "MSI Prestige 14",
      brand: "MSI",
      price: 115000,
      rentPrice: 6000,
      specs: "Intel i7, 16GB RAM, 512GB SSD",
      description: "Professional laptop for content creators",
      image: "https://images.unsplash.com/photo-1602080858428-57174f9431cf?w=600&h=400&fit=crop",
      rating: 4,
      reviews: 167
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

  // Load laptops
  useEffect(() => {
    setLaptops(staticLaptops);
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

  const toggleFavorite = (laptopId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      const isAdding = !newFavorites.has(laptopId);

      if (newFavorites.has(laptopId)) {
        newFavorites.delete(laptopId);
      } else {
        newFavorites.add(laptopId);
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

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => {
      const newBrands = new Set(prev);
      if (newBrands.has(brand)) {
        newBrands.delete(brand);
      } else {
        newBrands.add(brand);
      }
      return newBrands;
    });
  };

  const filteredLaptops = laptops.filter(laptop => {
    if (laptop.price < priceRange[0] || laptop.price > priceRange[1]) return false;
    if (selectedRating > 0 && (!laptop.rating || laptop.rating < selectedRating)) return false;
    if (selectedBrands.size > 0 && !selectedBrands.has(laptop.brand)) return false;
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
    <div className="font-sans  min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 w-full mt-20">
        <section className="w-full bg-gray-100 min-h-screen py-6">
          <div className="max-w-[92rem] mx-auto px-4">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-12 h-0.5 bg-[#2053db]"></div>
                <h2 className="text-5xl lg:text-6xl font-bold text-[#000000]">
                  New <span className="text-[#2053db]">Arrivals</span>
                </h2>
                <div className="w-12 h-0.5 bg-[#2053db]"></div>
              </div>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">Reasonable refurbished laptops at unbeatable prices</p>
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
                {(selectedBrands.size > 0 || selectedRating > 0 || priceRange[1] < 200000) && (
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

                  {/* Brand Filter */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-700 mb-3">Brand</h4>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {brands.map((brand) => (
                        <label key={brand} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedBrands.has(brand)}
                            onChange={() => toggleBrand(brand)}
                            className="w-4 h-4 text-[#2053db] rounded"
                          />
                          <span className="text-sm text-gray-700">{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Clear Filters */}
                  {(selectedBrands.size > 0 || selectedRating > 0 || priceRange[1] < 200000) && (
                    <button
                      onClick={() => {
                        setSelectedBrands(new Set());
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
                {filteredLaptops.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
                    {filteredLaptops.map((laptop) => (
                      <div
                        key={laptop.id}
                        onClick={() => router.push(`/laptop/${laptop.id}`)}
                        className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
                      >
                        <div className="relative h-40 md:h-72 bg-gray-100">
                          <Image
                            src={laptop.image}
                            alt={laptop.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          />

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(laptop.id);
                            }}
                            className="absolute top-2 right-2 md:top-4 md:right-4 p-1.5 md:p-2 bg-white/90 rounded-full backdrop-blur-sm hover:bg-white transition-colors duration-200 shadow-lg"
                          >
                            <svg
                              className={`w-4 h-4 md:w-6 md:h-6 transition-colors duration-200 ${
                                favorites.has(laptop.id) ? 'text-red-500 fill-current' : 'text-gray-400 hover:text-red-500'
                              }`}
                              fill={favorites.has(laptop.id) ? "currentColor" : "none"}
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          </button>

                          {laptop.discount && (
                            <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-red-500 text-white px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-sm font-semibold">
                              {laptop.discount}
                            </div>
                          )}
                        </div>

                        <div className="p-3 md:p-6">
                          <h3 className="font-semibold text-gray-800 text-xs md:text-base mb-0.5 md:mb-1 line-clamp-1">
                            {laptop.name}
                          </h3>
                          <div className="text-[10px] md:text-xs text-gray-500 mb-1 md:mb-2">{laptop.brand}</div>

                          {laptop.rating && (
                            <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-3">
                              <div className="flex items-center gap-0.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <div
                                    key={star}
                                    className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full ${
                                      star <= (laptop.rating || 0) ? "bg-[#2053db]" : "bg-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-[9px] md:text-xs text-gray-500">({laptop.reviews || 0})</span>
                            </div>
                          )}

                          <div className="h-[1px] bg-gray-200 mb-2 md:mb-3"></div>

                          <div className="flex justify-between items-start mb-2 md:mb-3">
                            <div>
                              <div className="text-sm md:text-lg font-bold text-gray-800">
                                ₹{laptop.price.toLocaleString()}
                              </div>
                              <div className="text-[9px] md:text-xs text-gray-500">Buy Price</div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs md:text-base font-semibold text-gray-800">
                                ₹{laptop.rentPrice.toLocaleString()}
                              </div>
                              <div className="text-[9px] md:text-xs text-gray-500">per week</div>
                            </div>
                          </div>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              router.push(`/laptop/${laptop.id}`);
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
                    <p className="text-gray-600 text-lg">No laptops found matching your filters.</p>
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

              {/* Brand Filter */}
              <div className="mb-6">
                <h4 className="font-semibold text-gray-700 mb-3">Brand</h4>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                  {brands.map((brand) => (
                    <label key={brand} className="flex items-center gap-2 p-2 rounded-lg bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.has(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="w-4 h-4 text-[#2053db] rounded"
                      />
                      <span className="text-sm text-gray-700">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex gap-3">
              <button
                onClick={() => {
                  setSelectedBrands(new Set());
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
