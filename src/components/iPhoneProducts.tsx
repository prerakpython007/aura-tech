"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';

interface iPhone {
  id: string;
  price: number;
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

const IPhoneGrid = () => {
  const router = useRouter();
  const [phones, setPhones] = useState<iPhone[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [dataMinPrice, setDataMinPrice] = useState<number>(0);
  const [dataMaxPrice, setDataMaxPrice] = useState<number>(200000);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [selectedCondition, setSelectedCondition] = useState<'All' | 'New' | 'Refurbished'>('All');
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [showAllPhones, setShowAllPhones] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [isFilterDrawerClosing, setIsFilterDrawerClosing] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch iPhones from backend API
  useEffect(() => {
    const fetchPhones = async () => {
      try {
        setLoading(true);

        const apiEndpoint = `${BACKEND_API_BASE_URL}/api/products?type=phone&page=1&limit=50&sortBy=createdAt&sortOrder=desc`;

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
        let backendPhones = responseData;
        if (responseData.data && Array.isArray(responseData.data)) {
          backendPhones = responseData.data;
        } else if (responseData.products && Array.isArray(responseData.products)) {
          backendPhones = responseData.products;
        } else if (!Array.isArray(responseData)) {
          console.error('Unexpected API response structure:', responseData);
          throw new Error('API response is not an array');
        }

        console.log(`Loaded ${backendPhones.length} iPhones from backend API`);

        // Transform backend data to match our iPhone interface
        const transformedPhones: iPhone[] = backendPhones.map((phone: any) => {
          // Get the primary image or first image from the images array
          const primaryImage = phone.images?.find((img: any) => img.isPrimary) || phone.images?.[0];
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
          if (Array.isArray(phone.reviews)) {
            reviewsCount = phone.reviews.length;
          } else if (typeof phone.reviews === 'number') {
            reviewsCount = phone.reviews;
          } else {
            reviewsCount = Math.floor(Math.random() * 500) + 100;
          }

          return {
            id: phone.id || phone._id,
            price: parseFloat(phone.price) || 0,
            name: phone.name,
            specs: phone.specs || Object.entries(phone.specifications || {})
              .map(([key, value]) => `${value}`)
              .join(' ')
              .trim() || 'No specifications',
            description: phone.description || `Premium ${phone.category} phone`,
            image: imageUrl,
            brand: phone.brand || 'Unknown',
            discount: phone.discount,
            rating: phone.rating || 4.5,
            reviews: reviewsCount,
            condition: phone.condition === 'new' ? 'New' : 'Refurbished',
          };
        });

        setPhones(transformedPhones);

        // Set price range based on actual data
        if (transformedPhones.length > 0) {
          const prices = transformedPhones.map((phone: iPhone) => phone.price);
          const min = Math.min(...prices);
          const max = Math.max(...prices);
          setDataMinPrice(min);
          setDataMaxPrice(max);
          setPriceRange([min, max]);
        }
      } catch (error) {
        console.error("Error fetching iPhones:", error);
        setPhones([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPhones();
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

  const toggleFavorite = (phoneId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      const isAdding = !newFavorites.has(phoneId);

      if (newFavorites.has(phoneId)) {
        newFavorites.delete(phoneId);
      } else {
        newFavorites.add(phoneId);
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

  const handlePhoneClick = (phoneId: string) => {
    router.push(`/iphone/${phoneId}`);
  };

  // Filter phones based on selected filters
  const filteredPhones = phones.filter(phone => {
    // Condition filter
    if (selectedCondition !== 'All' && phone.condition !== selectedCondition) {
      return false;
    }

    // Price filter
    if (phone.price < priceRange[0] || phone.price > priceRange[1]) {
      return false;
    }

    // Rating filter - show phones with rating >= selected rating
    if (selectedRating > 0 && phone.rating && phone.rating < selectedRating) {
      return false;
    }

    // Search query filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchesName = phone.name.toLowerCase().includes(query);
      const matchesBrand = phone.brand.toLowerCase().includes(query);
      const matchesSpecs = phone.specs.toLowerCase().includes(query);
      const matchesDescription = phone.description.toLowerCase().includes(query);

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
          <div className="text-gray-600">Loading iPhones...</div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-gray-100 min-h-screen py-6">
      <div className="max-w-[92rem] mx-auto px-4">

        {/* Section Header */}
        <div className="text-center mb-6 md:mb-12">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-2 md:mb-4">
            <div className="w-6 md:w-12 h-0.5 bg-[#2053db]"></div>
            <h2 className="text-2xl md:text-5xl lg:text-6xl font-bold text-[#000000]">
              Our <span className="text-[#2053db]">iPhones</span>
            </h2>
            <div className="w-6 md:w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-gray-600 text-sm md:text-lg max-w-2xl mx-auto px-4 md:px-0">Discover our premium collection of iPhones</p>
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
            {(selectedCondition !== 'All' || selectedRating > 0 || priceRange[1] < 200000) && (
              <span className="px-2 py-0.5 bg-[#2053db] text-white rounded-full text-xs">Active</span>
            )}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* Floating Dock - Filters Sidebar */}
          <div className="hidden lg:block lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-6">

              {/* Search Bar */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Search</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search iPhones..."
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
                      {/* Star Rating */}
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${star <= rating
                              ? 'fill-[#2053db] text-[#2053db]'
                              : 'fill-transparent text-gray-300'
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

          {/* iPhone Cards Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-2 xl:grid-cols-2 2xl:grid-cols-3 gap-3 md:gap-6 px-2 md:px-0">
              {(isMobile && !showAllPhones ? filteredPhones.slice(0, 4) : filteredPhones).map(phone => (
                <div
                  key={phone.id}
                  onClick={() => handlePhoneClick(phone.id)}
                  className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
                >

                  {/* Image with Heart Icon */}
                  <div className="relative h-36 md:h-72 bg-gray-100">
                    <Image
                      src={phone.image}
                      alt={phone.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />

                    {/* Heart Icon */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(phone.id);
                      }}
                      className="absolute top-2 right-2 md:top-4 md:right-4 p-1.5 md:p-2 bg-white/90 rounded-full backdrop-blur-sm hover:bg-white transition-colors duration-200 shadow-lg"
                    >
                      <svg
                        className={`w-4 h-4 md:w-6 md:h-6 transition-colors duration-200 ${favorites.has(phone.id) ? 'text-red-500 fill-current' : 'text-gray-400 hover:text-red-500'
                          }`}
                        fill={favorites.has(phone.id) ? "currentColor" : "none"}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>

                    {/* Discount Badge */}
                    {phone.discount && (
                      <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-red-500 text-white px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-sm font-semibold">
                        {phone.discount}
                      </div>
                    )}
                  </div>

                  {/* iPhone Info */}
                  <div className="p-3 md:p-6">
                    {/* Model Name */}
                    <h3 className="font-semibold text-gray-800 text-xs md:text-base mb-1 line-clamp-1">
                      {phone.name}
                    </h3>

                    {/* Brand Name */}
                    <div className="text-[10px] md:text-xs text-gray-500 mb-1 md:mb-2">
                      {phone.brand}
                    </div>

                    {/* Rating - Stars */}
                    {phone.rating && (
                      <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-3">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star
                              key={star}
                              className={`w-3 h-3 md:w-4 md:h-4 ${star <= (phone.rating || 0)
                                ? 'fill-[#2053db] text-[#2053db]'
                                : 'fill-transparent text-gray-300'
                                }`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] md:text-xs text-gray-500">
                          ({phone.reviews || 0})
                        </span>
                      </div>
                    )}

                    {/* Divider Line */}
                    <div className="h-[1px] bg-gray-200 mb-2 md:mb-3"></div>

                    {/* Pricing Section */}
                    <div className="mb-2 md:mb-3">
                      {/* Buy Price */}
                      <div>
                        <div className="text-sm md:text-lg font-bold text-gray-800">
                          ₹{phone.price.toLocaleString()}
                        </div>
                        <div className="text-[9px] md:text-xs text-gray-500">{phone.condition}</div>
                      </div>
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
            {isMobile && filteredPhones.length > 4 && (
              <div className="flex justify-center mt-6">
                <button
                  onClick={() => setShowAllPhones(!showAllPhones)}
                  className="px-6 py-2 bg-[#2053db] text-white rounded-full font-semibold border-[2px] border-black shadow-[3px_3px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0_#000] transition-all duration-150 text-sm"
                >
                  {showAllPhones ? 'View Less' : 'View More'}
                </button>
              </div>
            )}

            {/* No Results */}
            {filteredPhones.length === 0 && (
              <div className="text-center py-16">
                <div className="text-gray-500 text-xl font-medium mb-4">No iPhones found matching your criteria</div>
                <button
                  onClick={() => {
                    setPriceRange([dataMinPrice, dataMaxPrice]);
                    setSelectedRating(0);
                    setSelectedCondition('All');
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
      {showMobileFilters && (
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
              {/* Condition Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Condition</h3>
                <div className="flex flex-wrap gap-2">
                  {(['All', 'New', 'Refurbished'] as const).map(condition => (
                    <button
                      key={condition}
                      onClick={() => setSelectedCondition(condition)}
                      className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${selectedCondition === condition
                        ? 'bg-[#2053db] text-white border-2 border-[#2053db]'
                        : 'bg-gray-100 text-gray-700 border-2 border-transparent hover:border-gray-300'
                        }`}
                    >
                      {condition}
                    </button>
                  ))}
                </div>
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
                      {/* Star Rating */}
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${star <= rating
                              ? 'fill-[#2053db] text-[#2053db]'
                              : 'fill-transparent text-gray-300'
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

            {/* Footer Buttons */}
            <div className="sticky bottom-0 bg-white border-t border-gray-200 px-6 py-4 flex gap-3">
              <button
                onClick={() => {
                  setPriceRange([dataMinPrice, dataMaxPrice]);
                  setSelectedRating(0);
                  setSelectedCondition('All');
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
    </section>
  );
};

export default IPhoneGrid;
