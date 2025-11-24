"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';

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
  condition: 'New' | 'Refurbished';
}

// Backend API base URL
const BACKEND_API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const LaptopGrid = () => {
  const router = useRouter();
  const [laptops, setLaptops] = useState<Laptop[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [dataMinPrice, setDataMinPrice] = useState<number>(0);
  const [dataMaxPrice, setDataMaxPrice] = useState<number>(200000);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [selectedCondition, setSelectedCondition] = useState<'All' | 'New' | 'Refurbished'>('All');
  const [showOnlyRentable, setShowOnlyRentable] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [showAllLaptops, setShowAllLaptops] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [isFilterDrawerClosing, setIsFilterDrawerClosing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch laptops from backend API
  useEffect(() => {
    const fetchLaptops = async () => {
      try {
        setLoading(true);

        const apiEndpoint = `${BACKEND_API_BASE_URL}/api/products?type=laptop&page=1&limit=50&sortBy=createdAt&sortOrder=desc`;

        const response = await fetch(apiEndpoint, {
          mode: 'cors',
          credentials: 'omit',
          headers: {
            'Accept': 'application/json',
          },
        });

        if (!response.ok) throw new Error(`API error: ${response.status}`);

        const responseData = await response.json();

        // Handle different response structures
        let backendLaptops = responseData;
        if (responseData.data && Array.isArray(responseData.data)) {
          backendLaptops = responseData.data;
        } else if (responseData.products && Array.isArray(responseData.products)) {
          backendLaptops = responseData.products;
        } else if (!Array.isArray(responseData)) {
          console.error('Unexpected API response structure:', responseData);
          throw new Error('API response is not an array');
        }

        console.log(`Loaded ${backendLaptops.length} laptops from backend API`);

        // Transform backend data to match our Laptop interface
        const transformedLaptops: Laptop[] = backendLaptops.map((laptop: any) => {
          // Get the primary image or first image from the images array
          const primaryImage = laptop.images?.find((img: any) => img.isPrimary) || laptop.images?.[0];
          let imageUrl = primaryImage?.imageUrl || '';

          // If image is a relative path, make it absolute with backend URL
          if (imageUrl && imageUrl.startsWith('/')) {
            imageUrl = `${BACKEND_API_BASE_URL}${imageUrl}`;
          }

          // If still no valid image URL, use placeholder
          if (!imageUrl) {
            imageUrl = 'https://via.placeholder.com/400x300?text=No+Image';
          }

          // Handle reviews - it might be an array or a number
          let reviewsCount = 0;
          if (Array.isArray(laptop.reviews)) {
            reviewsCount = laptop.reviews.length;
          } else if (typeof laptop.reviews === 'number') {
            reviewsCount = laptop.reviews;
          } else {
            reviewsCount = Math.floor(Math.random() * 500) + 100;
          }

          return {
            id: laptop.id || laptop._id,
            price: parseFloat(laptop.price) || 0,
            rentPrice: parseFloat(laptop.rentPrice || laptop.dailyRentalPrice) || undefined,
            name: laptop.name,
            specs: laptop.specs || Object.entries(laptop.specifications || {})
              .map(([key, value]) => `${value}`)
              .join(' ')
              .trim() || 'No specifications',
            description: laptop.description || `Premium ${laptop.category} laptop`,
            image: imageUrl,
            brand: laptop.brand || 'Unknown',
            discount: laptop.discount,
            rating: laptop.rating || 4.5,
            reviews: reviewsCount,
            condition: laptop.condition === 'new' ? 'New' : 'Refurbished',
          };
        });

        setLaptops(transformedLaptops);

        // Set price range based on actual data
        if (transformedLaptops.length > 0) {
          const prices = transformedLaptops.map((laptop: Laptop) => laptop.price);
          const min = Math.min(...prices);
          const max = Math.max(...prices);
          setDataMinPrice(min);
          setDataMaxPrice(max);
          setPriceRange([min, max]);
        }
      } catch (error) {
        console.error("Error fetching laptops:", error);
        setLaptops([]);
      } finally {
        setLoading(false);
      }
    };

    fetchLaptops();
  }, []);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Lock body scroll when mobile filters are open
  useEffect(() => {
    if (showFilters) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showFilters]);

  // Handle closing mobile filter drawer with animation
  const closeMobileFilters = () => {
    setIsFilterDrawerClosing(true);
    setTimeout(() => {
      setShowFilters(false);
      setIsFilterDrawerClosing(false);
    }, 300);
  };

  // Load favorites from localStorage on component mount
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

  const toggleFavorite = (laptopId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      const isAdding = !newFavorites.has(laptopId);

      if (newFavorites.has(laptopId)) {
        newFavorites.delete(laptopId);
      } else {
        newFavorites.add(laptopId);
      }

      // Save to localStorage
      try {
        localStorage.setItem("favorites", JSON.stringify(Array.from(newFavorites)));

        // Show toast notification
        setToastMessage(isAdding ? "Added to favourites" : "Removed from favourites");
        setShowToast(true);

        // Hide toast after 3 seconds
        setTimeout(() => {
          setShowToast(false);
        }, 3000);
      } catch (error) {
        console.error("Error saving favorites:", error);
      }

      return newFavorites;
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

    // Rating filter - show laptops with rating >= selected rating
    if (selectedRating > 0 && laptop.rating && laptop.rating < selectedRating) {
      return false;
    }

    // Condition filter
    if (selectedCondition !== 'All' && laptop.condition !== selectedCondition) {
      return false;
    }

    // Rentable filter
    if (showOnlyRentable && !laptop.rentPrice) {
      return false;
    }

    // Search query filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchesName = laptop.name.toLowerCase().includes(query);
      const matchesBrand = laptop.brand.toLowerCase().includes(query);
      const matchesSpecs = laptop.specs.toLowerCase().includes(query);
      const matchesDescription = laptop.description.toLowerCase().includes(query);

      if (!matchesName && !matchesBrand && !matchesSpecs && !matchesDescription) {
        return false;
      }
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
      <div className="w-full px-3 md:px-6 lg:px-8 xl:px-12 2xl:px-16">

        {/* Section Header */}
        <div className="text-center mb-6 md:mb-12">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-2 md:mb-4">
            <div className="w-6 md:w-12 h-0.5 bg-[#2053db]"></div>
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-bold text-[#000000]">
              Our <span className="text-[#2053db]">Laptops</span>
            </h2>
            <div className="w-6 md:w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-gray-600 text-sm md:text-lg max-w-2xl mx-auto px-4 md:px-0">Discover our premium collection of laptops</p>
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-4">
          <button
            onClick={() => setShowFilters(true)}
            className="w-full px-4 py-3 bg-white rounded-xl border-2 border-gray-300 font-semibold text-sm flex items-center justify-between hover:border-[#2053db] transition-colors duration-200"
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters
            </span>
            {(selectedCondition !== 'All' || showOnlyRentable || selectedRating > 0) && (
              <span className="px-2 py-0.5 bg-[#2053db] text-white rounded-full text-xs">Active</span>
            )}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-6">

              {/* Search Bar */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Search</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search laptops..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-[#2053db] focus:ring-1 focus:ring-[#2053db] transition-all duration-200"
                  />
                  <svg
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>

              {/* Condition Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Condition</h3>
                <div className="flex flex-wrap gap-2">
                  {(['All', 'New', 'Refurbished'] as const).map(condition => (
                    <button
                      key={condition}
                      onClick={() => setSelectedCondition(condition)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${selectedCondition === condition
                        ? 'bg-[#2053db] text-white border-2 border-[#2053db]'
                        : 'bg-gray-100 text-gray-700 border-2 border-transparent hover:border-gray-300'
                        }`}
                    >
                      {condition}
                    </button>
                  ))}
                </div>
              </div>

              {/* Available for Rent Checkbox */}
              <div className="mb-6">
                <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-all duration-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showOnlyRentable}
                    onChange={(e) => setShowOnlyRentable(e.target.checked)}
                    className="w-4 h-4 text-[#2053db] border-gray-300 rounded focus:ring-[#2053db] focus:ring-2 cursor-pointer"
                  />
                  <span className="text-sm font-medium text-gray-700">Available for Rent</span>
                </label>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Price Range</h3>
                <div className="space-y-4">
                  <input
                    type="range"
                    min={dataMinPrice}
                    max={dataMaxPrice}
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
                      className={`flex items-center gap-3 w-full p-3 rounded-lg transition-all duration-200 ${selectedRating === rating ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                        }`}
                    >
                      {/* Star Ratings */}
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${star <= rating
                              ? 'fill-[#2053db] text-[#2053db]'
                              : 'fill-gray-300 text-gray-300'
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 font-medium">& above</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Laptop Cards Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-3 md:gap-6 px-2 md:px-0">
              {(isMobile && !showAllLaptops ? filteredLaptops.slice(0, 4) : filteredLaptops).map(laptop => (
                <div
                  key={laptop.id}
                  onClick={() => handleLaptopClick(laptop.id)}
                  className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
                >

                  {/* Image with Heart Icon */}
                  <div className="relative h-36 md:h-72 bg-gray-100">
                    <Image
                      src={laptop.image}
                      alt={laptop.name}
                      fill
                      className="object-contain p-2 md:p-4"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={false}
                      unoptimized
                    />

                    {/* Heart Icon */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(laptop.id);
                      }}
                      className="absolute top-2 right-2 md:top-4 md:right-4 p-1.5 md:p-2 bg-white/90 rounded-full backdrop-blur-sm hover:bg-white transition-colors duration-200 shadow-lg"
                    >
                      <svg
                        className={`w-4 h-4 md:w-6 md:h-6 transition-colors duration-200 ${favorites.has(laptop.id) ? 'text-red-500 fill-current' : 'text-gray-400 hover:text-red-500'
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
                      <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-red-500 text-white px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-sm font-semibold">
                        {laptop.discount}
                      </div>
                    )}

                    {/* Condition Badge */}
                    <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 bg-white/90 backdrop-blur-sm px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-semibold text-gray-700">
                      {laptop.condition}
                    </div>
                  </div>

                  {/* Laptop Info */}
                  <div className="p-3 md:p-6">
                    {/* Model Name */}
                    <h3 className="font-semibold text-gray-800 text-xs md:text-base mb-1 line-clamp-1">
                      {laptop.name}
                    </h3>

                    {/* Brand Name */}
                    <div className="text-[10px] md:text-xs text-gray-500 mb-1 md:mb-2">
                      {laptop.brand}
                    </div>

                    {/* Rating - Stars */}
                    {laptop.rating && (
                      <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-3">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star
                              key={star}
                              className={`w-2.5 h-2.5 md:w-3.5 md:h-3.5 ${star <= (laptop.rating || 0)
                                ? 'fill-[#2053db] text-[#2053db]'
                                : 'fill-gray-300 text-gray-300'
                                }`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] md:text-xs text-gray-500">
                          ({laptop.reviews || 0})
                        </span>
                      </div>
                    )}

                    {/* Divider Line */}
                    <div className="h-[1px] bg-gray-200 mb-2 md:mb-3"></div>

                    {/* Pricing Section */}
                    <div className="flex justify-between items-start mb-2 md:mb-3">
                      {/* Buy Price */}
                      <div>
                        <div className="text-sm md:text-lg font-bold text-gray-800">
                          ₹{laptop.price.toLocaleString()}
                        </div>
                        <div className="text-[9px] md:text-xs text-gray-500">Buy Price</div>
                      </div>

                      {/* Rent Price */}
                      {laptop.rentPrice && (
                        <div className="text-right">
                          <div className="text-xs md:text-base font-semibold text-gray-800">
                            ₹{laptop.rentPrice.toLocaleString()}
                          </div>
                          <div className="text-[9px] md:text-xs text-gray-500">rent</div>
                        </div>
                      )}
                    </div>

                    {/* Stock Status */}
                    <div>
                      <span className={`inline-flex items-center px-1.5 md:px-2.5 py-0.5 rounded-full text-[9px] md:text-xs font-medium ${true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                        {true ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View More/Less Button - Mobile Only */}
            {isMobile && filteredLaptops.length > 4 && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => setShowAllLaptops(!showAllLaptops)}
                  className="px-6 py-2 bg-[#2053db] text-white rounded-full font-semibold border-[2px] border-black shadow-[3px_3px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#000] transition-all duration-150 text-sm"
                >
                  {showAllLaptops ? 'View Less' : 'View More'}
                </button>
              </div>
            )}

            {/* No Results */}
            {filteredLaptops.length === 0 && (
              <div className="text-center py-16">
                <div className="text-gray-500 text-xl font-medium mb-4">No laptops found matching your criteria</div>
                <button
                  onClick={() => {
                    setPriceRange([dataMinPrice, dataMaxPrice]);
                    setSelectedRating(0);
                    setSelectedCondition('All');
                    setShowOnlyRentable(false);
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

      {/* Mobile Filter Drawer */}
      {showFilters && (
        <>
          {/* Backdrop */}
          <div
            className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-300 ${isFilterDrawerClosing ? 'animate-fadeOut' : 'animate-fadeIn'
              }`}
            onClick={closeMobileFilters}
          />

          {/* Drawer */}
          <div className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-[70] lg:hidden max-h-[85vh] overflow-y-auto ${isFilterDrawerClosing ? 'animate-slideDown' : 'animate-slideUp'
            }`}>
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-4 flex items-center justify-between rounded-t-3xl">
              <h2 className="text-lg font-bold text-gray-900">Filters</h2>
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
            <div className="p-4 space-y-6">
              {/* Condition Filter */}
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Condition</h3>
                <div className="flex gap-2">
                  {(['All', 'New', 'Refurbished'] as const).map(condition => (
                    <button
                      key={condition}
                      onClick={() => setSelectedCondition(condition)}
                      className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${selectedCondition === condition
                        ? 'bg-[#2053db] text-white'
                        : 'bg-gray-100 text-gray-700'
                        }`}
                    >
                      {condition}
                    </button>
                  ))}
                </div>
              </div>

              {/* Available for Rent */}
              <div>
                <label className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showOnlyRentable}
                    onChange={(e) => setShowOnlyRentable(e.target.checked)}
                    className="w-5 h-5 text-[#2053db] border-gray-300 rounded focus:ring-[#2053db]"
                  />
                  <span className="text-sm font-medium text-gray-700">Available for Rent</span>
                </label>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Price Range</h3>
                <input
                  type="range"
                  min={dataMinPrice}
                  max={dataMaxPrice}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-sm text-gray-600 mt-2">
                  <span>₹{priceRange[0].toLocaleString()}</span>
                  <span>₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>

              {/* Rating */}
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Rating</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(rating => (
                    <button
                      key={rating}
                      onClick={() => setSelectedRating(rating === selectedRating ? 0 : rating)}
                      className={`flex items-center gap-3 w-full p-3 rounded-lg transition-all duration-200 ${selectedRating === rating ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                        }`}
                    >
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${star <= rating
                              ? 'fill-[#2053db] text-[#2053db]'
                              : 'fill-gray-300 text-gray-300'
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 font-medium">& above</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Apply and Clear Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    setPriceRange([dataMinPrice, dataMaxPrice]);
                    setSelectedRating(0);
                    setSelectedCondition('All');
                    setShowOnlyRentable(false);
                  }}
                  className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold text-sm hover:bg-gray-200 transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={closeMobileFilters}
                  className="flex-1 px-4 py-3 bg-[#2053db] text-white rounded-xl font-semibold text-sm hover:bg-[#1a45c4] transition-colors"
                >
                  Apply Filters
                </button>
              </div>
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

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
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

        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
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

        .animate-slideDown {
          animation: slideDown 0.3s ease-in;
        }

        @keyframes fadeOut {
          from {
            opacity: 1;
          }
          to {
            opacity: 0;
          }
        }

        .animate-fadeOut {
          animation: fadeOut 0.3s ease-out;
        }
      `}</style>
    </section>
  );
};

export default LaptopGrid;
