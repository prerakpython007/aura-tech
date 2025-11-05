"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';

interface Laptop {
  id: string;
  price: number;
  rentPrice?: number;
  name: string;
  specs: string;
  description: string;
  image: string;
  brand: string;
  discount?: string;
  rating?: number;
  reviews?: number;
}

const LaptopGrid = () => {
  const router = useRouter();
  const [laptops, setLaptops] = useState<Laptop[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Available brands for filter
  const brands = ["Dell", "Apple", "Lenovo", "HP", "Asus", "Acer", "MSI", "Samsung"];

  // Categories
  const categories = [
    { id: "all", name: "All Laptops" },
    { id: "gaming", name: "Gaming" },
    { id: "business", name: "Business" },
    { id: "ultrabook", name: "Ultrabook" },
    { id: "budget", name: "Budget" }
  ];

  // Fetch laptops from your API
  useEffect(() => {
    const fetchLaptops = async () => {
      try {
        setLoading(true);
        const baseUrl = process.env.NEXT_PUBLIC_API_URL;
        const response = await fetch(`${baseUrl}/api/laptops`);

        if (!response.ok) throw new Error(`API error: ${response.status}`);

        const laptopsData = await response.json();
        
        // Store laptops in localStorage
        localStorage.setItem('laptops', JSON.stringify(laptopsData));
        
        setLaptops(laptopsData);
        
        // Set price range based on actual data
        if (laptopsData.length > 0) {
          const prices = laptopsData.map((laptop: Laptop) => laptop.price);
          const minPrice = Math.min(...prices);
          const maxPrice = Math.max(...prices);
          setPriceRange([minPrice, maxPrice]);
        }
      } catch (error) {
        console.error("Failed to fetch laptops:", error);
        setLaptops([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLaptops();
  }, []);

  const toggleFavorite = (laptopId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(laptopId)) {
        newFavorites.delete(laptopId);
      } else {
        newFavorites.add(laptopId);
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

  const handleLaptopClick = (laptopId: string) => {
    router.push(`/laptop/${laptopId}`);
  };

  // Filter laptops based on selected filters
  const filteredLaptops = laptops.filter(laptop => {
    // Price filter
    if (laptop.price < priceRange[0] || laptop.price > priceRange[1]) {
      return false;
    }
    
    // Rating filter
    if (selectedRating > 0 && (!laptop.rating || laptop.rating < selectedRating)) {
      return false;
    }
    
    // Brand filter
    if (selectedBrands.size > 0 && !selectedBrands.has(laptop.brand)) {
      return false;
    }
    
    // Category filter (you might need to add category field to your laptop data)
    if (selectedCategory !== "all") {
      // This is a placeholder - you'll need to adjust based on your actual category data
      return true;
    }
    
    return true;
  });

  if (loading) {
    return (
      <section className="w-[100%] min-h-[60vh] relative overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
          <div className="text-gray-600">Loading laptops...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-gray-100 min-h-screen py-6">
      <div className="max-w-[92rem] mx-auto px-4">
        
        {/* Categories Filter */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2 justify-start">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full border-1 border-[#2053db] text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-[#2053db] text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* Floating Dock - Filters Sidebar */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-6">
              
              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Price Range</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min="0"
                    max="200000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>₹{priceRange[0].toLocaleString()}</span>
                    <span>₹{priceRange[1].toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Star Ratings */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Rating</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(rating => (
                    <button
                      key={rating}
                      onClick={() => setSelectedRating(rating === selectedRating ? 0 : rating)}
                      className={`flex items-center gap-3 w-full p-3 rounded-lg transition-all duration-200 ${
                        selectedRating === rating ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                      }`}
                    >
                      {/* Small Blue Rating Dots */}
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <div
                            key={star}
                            className={`w-2 h-2 rounded-full ${
                              star <= rating 
                                ? 'bg-[#2053db]' 
                                : 'bg-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 font-medium">& above</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Brand</h3>
                <div className="space-y-1 max-h-48 overflow-y-auto">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200">
                      <input
                        type="checkbox"
                        checked={selectedBrands.has(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="w-5 h-5 text-[#2053db] bg-gray-100 border-gray-300 rounded focus:ring-[#2053db]"
                      />
                      <span className="text-gray-700 font-medium">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Laptop Cards Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
              {filteredLaptops.map(laptop => (
                <div
                  key={laptop.id}
                  onClick={() => handleLaptopClick(laptop.id)}
                  className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
                >
                  
                  {/* Image with Heart Icon */}
                  <div className="relative h-72 bg-gray-100">
                    <Image
                      src={laptop.image}
                      alt={laptop.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Heart Icon */}
                    <button
                      onClick={() => toggleFavorite(laptop.id)}
                      className="absolute top-4 right-4 p-2 bg-white/90 rounded-full backdrop-blur-sm hover:bg-white transition-colors duration-200 shadow-lg"
                    >
                      <svg 
                        className={`w-6 h-6 transition-colors duration-200 ${
                          favorites.has(laptop.id) ? 'text-[#2053db] fill-current' : 'text-gray-400 hover:text-[#2053db'
                        }`}
                        fill={favorites.has(laptop.id) ? "currentColor" : "none"}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>

                    {/* Discount Badge */}
                    {laptop.discount && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {laptop.discount}
                      </div>
                    )}
                  </div>

                  {/* Laptop Info */}
                  <div className="p-6">
                    {/* Model Name */}
                    <h3 className="font-semibold text-gray-800 text-base mb-1 line-clamp-1">
                      {laptop.name}
                    </h3>

                    {/* Brand Name */}
                    <div className="text-xs text-gray-500 mb-2">
                      {laptop.brand}
                    </div>

                    {/* Rating - Small Blue Dots */}
                    {laptop.rating && (
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map(star => (
                            <div
                              key={star}
                              className={`w-1.5 h-1.5 rounded-full ${
                                star <= (laptop.rating || 0) 
                                  ? 'bg-[#2053db]' 
                                  : 'bg-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">
                          ({laptop.reviews || 0})
                        </span>
                      </div>
                    )}

                    {/* Divider Line */}
                    <div className="h-[1px] bg-gray-200 mb-3"></div>

                    {/* Pricing Section */}
                    <div className="flex justify-between items-start mb-3">
                      {/* Buy Price */}
                      <div>
                        <div className="text-lg font-bold text-gray-800">
                          ₹{laptop.price.toLocaleString()}
                        </div>
                        <div className="text-xs text-gray-500">Buy Price</div>
                      </div>

                      {/* Rent Price */}
                      {laptop.rentPrice && (
                        <div className="text-right">
                          <div className="text-base font-semibold text-gray-800">
                            ₹{laptop.rentPrice.toLocaleString()}
                          </div>
                          <div className="text-xs text-gray-500">per week</div>
                        </div>
                      )}
                    </div>

                    {/* Stock Status */}
                    <div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {true ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No Results */}
            {filteredLaptops.length === 0 && (
              <div className="text-center py-16">
                <div className="text-gray-500 text-xl font-medium mb-4">No laptops found matching your criteria</div>
                <button 
                  onClick={() => {
                    setPriceRange([0, 200000]);
                    setSelectedRating(0);
                    setSelectedBrands(new Set());
                  }}
                  className="mt-6 px-8 py-3 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #2053db;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 1px 3px rgba(0,0,0,0.2);
          transition: all 0.2s ease;
        }
        
        .slider::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #2053db;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 1px 3px rgba(0,0,0,0.2);
          transition: all 0.2s ease;
        }

        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
        }
        
        .slider::-moz-range-thumb:hover {
          transform: scale(1.1);
        }
      `}</style>
    </section>
  );
};

export default LaptopGrid;