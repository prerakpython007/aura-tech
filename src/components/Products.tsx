"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';

interface Product {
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
  category: 'iPhone' | 'Laptop';
  condition: 'New' | 'Refurbished';
}

// Static New Laptops data
const staticNewLaptops: Product[] = [
  {
    id: "laptop-new-1",
    name: "Dell XPS 13 Plus",
    price: 145000,
    rentPrice: 7500,
    specs: "Intel Core i7 13th Gen, 16GB RAM, 512GB SSD",
    description: "Ultra-premium ultrabook with stunning InfinityEdge display",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
    brand: "Dell",
    rating: 5,
    reviews: 189,
    category: 'Laptop',
    condition: 'New'
  },
  {
    id: "laptop-new-2",
    name: "HP Spectre x360 14",
    price: 135000,
    rentPrice: 7000,
    specs: "Intel Core i7 12th Gen, 16GB RAM, 1TB SSD",
    description: "Convertible 2-in-1 laptop with OLED display",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600&h=400&fit=crop",
    brand: "HP",
    discount: "5% OFF",
    rating: 5,
    reviews: 156,
    category: 'Laptop',
    condition: 'New'
  },
  {
    id: "laptop-new-3",
    name: "Lenovo ThinkPad X1 Carbon Gen 11",
    price: 165000,
    rentPrice: 8500,
    specs: "Intel Core i7 13th Gen, 32GB RAM, 1TB SSD",
    description: "Business flagship with military-grade durability",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=400&fit=crop",
    brand: "Lenovo",
    rating: 5,
    reviews: 243,
    category: 'Laptop',
    condition: 'New'
  },
  {
    id: "laptop-new-4",
    name: "ASUS ROG Zephyrus G14",
    price: 155000,
    rentPrice: 8000,
    specs: "AMD Ryzen 9, 16GB RAM, 1TB SSD, RTX 4060",
    description: "Compact gaming powerhouse with AniMe Matrix display",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&h=400&fit=crop",
    brand: "Asus",
    discount: "8% OFF",
    rating: 5,
    reviews: 298,
    category: 'Laptop',
    condition: 'New'
  },
  {
    id: "laptop-new-5",
    name: "Acer Swift 3",
    price: 65000,
    rentPrice: 3500,
    specs: "Intel Core i5 12th Gen, 8GB RAM, 512GB SSD",
    description: "Affordable and portable laptop for everyday use",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop",
    brand: "Acer",
    rating: 4,
    reviews: 167,
    category: 'Laptop',
    condition: 'New'
  },
  {
    id: "laptop-new-6",
    name: "MSI Stealth 15M",
    price: 125000,
    rentPrice: 6500,
    specs: "Intel Core i7 12th Gen, 16GB RAM, 512GB SSD, RTX 3060",
    description: "Slim gaming laptop with powerful performance",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=600&h=400&fit=crop",
    brand: "MSI",
    rating: 4,
    reviews: 134,
    category: 'Laptop',
    condition: 'New'
  }
];

// Static iPhone data
const staticIPhones: Product[] = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 159900,
    specs: "A17 Pro chip, 256GB",
    description: "The ultimate iPhone with titanium design and advanced camera system",
    image: "/iphone-15-pro-max.webp",
    discount: "10% OFF",
    rating: 5,
    reviews: 342,
    category: 'iPhone',
    condition: 'New'
  },
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    brand: "Apple",
    price: 134900,
    specs: "A17 Pro chip, 128GB",
    description: "Pro performance in a more compact size",
    image: "/iphone-15-pro.webp",
    rating: 5,
    reviews: 289,
    category: 'iPhone',
    condition: 'New'
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    brand: "Apple",
    price: 79900,
    specs: "A16 Bionic, 128GB",
    description: "Dynamic Island and advanced dual-camera system",
    image: "/iphone-15.webp",
    rating: 4,
    reviews: 456,
    category: 'iPhone',
    condition: 'New'
  },
  {
    id: "iphone-15-plus",
    name: "iPhone 15 Plus",
    brand: "Apple",
    price: 89900,
    specs: "A16 Bionic, 128GB",
    description: "Larger display with all-day battery life",
    image: "/iphone-15plus.webp",
    rating: 4,
    reviews: 234,
    category: 'iPhone',
    condition: 'New'
  },
  {
    id: "iphone-14-pro",
    name: "iPhone 14 Pro",
    brand: "Apple",
    price: 109900,
    specs: "A16 Bionic, 128GB",
    description: "Previous generation Pro with exceptional performance",
    image: "/iphone-14-pro.webp",
    discount: "15% OFF",
    rating: 5,
    reviews: 567,
    category: 'iPhone',
    condition: 'Refurbished'
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    brand: "Apple",
    price: 69900,
    specs: "A15 Bionic, 128GB",
    description: "Powerful performance at a great value",
    image: "/iphone-14.webp",
    rating: 4,
    reviews: 678,
    category: 'iPhone',
    condition: 'Refurbished'
  },
  {
    id: "iphone-13",
    name: "iPhone 13",
    brand: "Apple",
    price: 59900,
    specs: "A15 Bionic, 128GB",
    description: "Still powerful, incredible value",
    image: "/iphone-13.webp",
    discount: "20% OFF",
    rating: 4,
    reviews: 892,
    category: 'iPhone',
    condition: 'Refurbished'
  },
  {
    id: "iphone-se-2022",
    name: "iPhone SE (2022)",
    brand: "Apple",
    price: 43900,
    specs: "A15 Bionic, 64GB",
    description: "Classic design with modern power",
    image: "/iphone-se.webp",
    rating: 4,
    reviews: 445,
    category: 'iPhone',
    condition: 'Refurbished'
  }
];

const ProductGrid = () => {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200000]);
  const [selectedRating, setSelectedRating] = useState<number>(0);
  const [selectedBrands, setSelectedBrands] = useState<Set<string>>(new Set());
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'iPhone' | 'Laptop'>('All');
  const [selectedCondition, setSelectedCondition] = useState<'All' | 'New' | 'Refurbished'>('All');
  const [showOnlyRentable, setShowOnlyRentable] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showAllProducts, setShowAllProducts] = useState<boolean>(false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);
  const [isFilterDrawerClosing, setIsFilterDrawerClosing] = useState<boolean>(false);

  // Check if mobile on mount and window resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Lock body scroll when mobile filters are open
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

  // Handle closing mobile filter drawer with animation
  const closeMobileFilters = () => {
    setIsFilterDrawerClosing(true);
    setTimeout(() => {
      setShowMobileFilters(false);
      setIsFilterDrawerClosing(false);
    }, 300); // Match animation duration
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

  // Listen for rent filter activation event
  useEffect(() => {
    const handleActivateRentFilter = () => {
      setShowOnlyRentable(true);
    };

    window.addEventListener('activateRentFilter', handleActivateRentFilter);

    return () => {
      window.removeEventListener('activateRentFilter', handleActivateRentFilter);
    };
  }, []);

  // Listen for search events from Header
  useEffect(() => {
    const handleSearch = (event: any) => {
      const query = event.detail.query;
      setSearchQuery(query);
    };

    window.addEventListener('searchProducts', handleSearch);

    return () => {
      window.removeEventListener('searchProducts', handleSearch);
    };
  }, []);

  // Available brands for filter
  const brands = ["Dell", "Apple", "Lenovo", "HP", "Asus", "Acer", "MSI", "Samsung"];

  // Fetch laptops from backend API and combine with iPhones
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        // Validate cached data has new fields, clear if outdated
        let cachedLaptops = localStorage.getItem('laptops');
        if (cachedLaptops) {
          try {
            const laptopsData = JSON.parse(cachedLaptops);
            if (laptopsData.length > 0 && (!laptopsData[0].category || !laptopsData[0].condition)) {
              console.log("Clearing outdated cache...");
              localStorage.removeItem('laptops');
              cachedLaptops = null; // Clear the reference
            }
          } catch (e) {
            localStorage.removeItem('laptops');
            cachedLaptops = null;
          }
        }

        const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.auratechservices.in';

        // Try to fetch with timeout and better error handling
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch(`${baseUrl}/api/laptops`, {
          signal: controller.signal,
          mode: 'cors',
          credentials: 'omit',
          headers: {
            'Accept': 'application/json',
          },
        }).catch(error => {
          // If fetch fails and we have cached data, use it silently
          if (cachedLaptops) {
            const laptopsData = JSON.parse(cachedLaptops);
            // Ensure cached laptops have category and condition properties
            const normalizedLaptops = laptopsData.map((laptop: any) => ({
              ...laptop,
              category: laptop.category || 'Laptop',
              condition: laptop.condition || 'Refurbished'
            }));
            const allProducts = [...normalizedLaptops, ...staticNewLaptops, ...staticIPhones];
            setProducts(allProducts);
            if (allProducts.length > 0) {
              const prices = allProducts.map((product: Product) => product.price);
              setPriceRange([Math.min(...prices), Math.max(...prices)]);
            }
            console.log("Using cached laptop data");
            return null;
          }
          // Only log error if we don't have fallback
          console.warn("Network error, using fallback data:", error.message);
          throw error;
        });

        clearTimeout(timeoutId);

        if (!response) {
          return; // Already handled with cached data
        }

        if (!response.ok) throw new Error(`API error: ${response.status}`);

        const backendLaptops = await response.json();

        // Transform backend data to match our Product interface
        const transformedLaptops: Product[] = backendLaptops.map((laptop: any) => ({
          id: laptop.id || laptop._id,
          price: laptop.price,
          rentPrice: laptop.rentPrice,
          name: laptop.name,
          specs: `${laptop.processor || ''} ${laptop.ram || ''} ${laptop.storage || ''}`.trim(),
          description: laptop.description || `${laptop.category || 'Premium'} laptop with ${laptop.display || 'high-quality display'}`,
          image: laptop.image,
          brand: laptop.brand || 'Unknown',
          discount: laptop.discount,
          rating: laptop.rating || 4.5,
          reviews: laptop.reviews || Math.floor(Math.random() * 500) + 100,
          category: 'Laptop' as const,
          condition: 'Refurbished' as const,
          // Additional fields from backend
          ram: laptop.ram,
          storage: laptop.storage,
          graphics: laptop.graphic,
          display: laptop.display,
          processor: laptop.processor,
        }));

        // Store ONLY the backend laptops (6 laptops)
        localStorage.setItem('laptops', JSON.stringify(transformedLaptops));

        // Combine refurbished laptops from API, new static laptops, and iPhones
        const allProducts = [...transformedLaptops, ...staticNewLaptops, ...staticIPhones];
        console.log(`Loaded ${transformedLaptops.length} refurbished laptops (API), ${staticNewLaptops.length} new laptops (static), and ${staticIPhones.length} iPhones`);
        console.log('Sample API laptop:', transformedLaptops[0]);
        console.log('Sample new laptop:', staticNewLaptops[0]);
        console.log('Sample iPhone:', staticIPhones[0]);
        setProducts(allProducts);

        // Set price range based on actual data
        if (allProducts.length > 0) {
          const prices = allProducts.map((product: Product) => product.price);
          const minPrice = Math.min(...prices);
          const maxPrice = Math.max(...prices);
          setPriceRange([minPrice, maxPrice]);
        }
      } catch (error) {
        // Silently use fallback data - no need to alarm the user
        console.log("Using fallback product data");

        // Fallback to the 6 laptops we know exist in the backend
        const fallbackLaptops: Product[] = [
          {
            id: "68f280cba2b837a56b8db3db",
            name: "MacBook Pro A2141",
            price: 39999,
            rentPrice: 3999,
            specs: "i9 9Th Gen 16GB 1TB SSD",
            description: "Premium laptop with 16 inch Retina display",
            image: "https://slide-images-aura.s3.ap-south-1.amazonaws.com/5fdbf04c-9bb6-439d-823e-b4b2fce586fa-macA2141.png",
            brand: "Apple",
            rating: 4.8,
            reviews: 250,
            category: 'Laptop',
            condition: 'Refurbished'
          },
          {
            id: "68c70fe7336b2b58e6f60127",
            name: "Lenovo ThinkPad T490",
            price: 18500,
            specs: "I7 16GB 256GB SSD",
            description: "Premium laptop with 14-inch TouchScreen",
            image: "https://slide-images-aura.s3.ap-south-1.amazonaws.com/ad73582c-cca4-477a-9524-e91c8749133c-fe0e57aa-f914-4782-9b36-b6e715147395.jpeg",
            brand: "Lenovo",
            rating: 4.5,
            reviews: 180,
            category: 'Laptop',
            condition: 'Refurbished'
          },
          {
            id: "687fc53177762cf03c7697a1",
            name: "Refurbished HP EliteBook 840 G8",
            price: 28000,
            rentPrice: 2800,
            specs: "Core i5 11th Gen",
            description: "Business/Enterprise laptop",
            image: "https://slide-images-aura.s3.ap-south-1.amazonaws.com/02aee89b-a17e-4f90-95f3-adbd9269e3a1-EliteBook%20840%20G8%20Notebook.jpg",
            brand: "HP",
            rating: 4.6,
            reviews: 210,
            category: 'Laptop',
            condition: 'Refurbished'
          },
          {
            id: "687fc53177762cf03c7697a2",
            name: "Refurbished Dell Latitude 7310",
            price: 22000,
            specs: "Intel i5 8GB RAM 256GB SSD",
            description: "Premium business laptop",
            image: "https://slide-images-aura.s3.ap-south-1.amazonaws.com/d6dbe694-80ee-420b-aa29-4cc521927b50-7310.jpg",
            brand: "Dell",
            rating: 4.4,
            reviews: 150,
            category: 'Laptop',
            condition: 'Refurbished'
          },
          {
            id: "687fc53177762cf03c7697a3",
            name: "Refurbished Dell Latitude 7310",
            price: 21500,
            specs: "Intel i5 8GB RAM 256GB SSD",
            description: "Premium business laptop",
            image: "https://slide-images-aura.s3.ap-south-1.amazonaws.com/c7d141f5-4836-41c4-a19c-1fbaa075e9ef-7310.jpg",
            brand: "Dell",
            rating: 4.4,
            reviews: 145,
            category: 'Laptop',
            condition: 'Refurbished'
          },
          {
            id: "687fc53177762cf03c7697a4",
            name: "MacBook Air M1",
            price: 37999,
            rentPrice: 3500,
            specs: "M1 Chip 8GB RAM 256GB SSD",
            description: "Ultra-portable laptop with incredible performance",
            image: "https://slide-images-aura.s3.ap-south-1.amazonaws.com/fe99c5cf-15f0-4ec9-b377-2a7915866ce5-Apple%20MacBook%20Air%20M1.jpg",
            brand: "Apple",
            rating: 4.9,
            reviews: 320,
            category: 'Laptop',
            condition: 'Refurbished'
          }
        ];

        // Combine fallback refurbished laptops, new static laptops, and iPhones
        const allProducts = [...fallbackLaptops, ...staticNewLaptops, ...staticIPhones];
        console.log(`Using fallback: ${fallbackLaptops.length} refurbished laptops, ${staticNewLaptops.length} new laptops, and ${staticIPhones.length} iPhones`);
        console.log('Sample fallback laptop:', fallbackLaptops[0]);
        console.log('Sample new laptop:', staticNewLaptops[0]);
        localStorage.setItem('laptops', JSON.stringify(fallbackLaptops));
        setProducts(allProducts);

        const prices = allProducts.map((product: Product) => product.price);
        setPriceRange([Math.min(...prices), Math.max(...prices)]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const toggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      const isAdding = !newFavorites.has(productId);

      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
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

  const handleProductClick = (product: Product) => {
    if (product.category === 'iPhone') {
      router.push(`/iphone/${product.id}`);
    } else {
      router.push(`/laptop/${product.id}`);
    }
  };

  // Filter products based on selected filters
  const filteredProducts = products.filter(product => {
    // Category filter
    if (selectedCategory !== 'All' && product.category !== selectedCategory) {
      return false;
    }

    // Condition filter
    if (selectedCondition !== 'All' && product.condition !== selectedCondition) {
      return false;
    }

    // Rentable filter
    if (showOnlyRentable && !product.rentPrice) {
      return false;
    }

    // Price filter
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }

    // Rating filter
    if (selectedRating > 0 && (!product.rating || product.rating < selectedRating)) {
      return false;
    }

    // Brand filter
    if (selectedBrands.size > 0 && !selectedBrands.has(product.brand)) {
      return false;
    }

    // Search query filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchesName = product.name.toLowerCase().includes(query);
      const matchesBrand = product.brand.toLowerCase().includes(query);
      const matchesSpecs = product.specs.toLowerCase().includes(query);
      const matchesDescription = product.description.toLowerCase().includes(query);

      if (!matchesName && !matchesBrand && !matchesSpecs && !matchesDescription) {
        return false;
      }
    }

    return true;
  });

  // Debug logging
  useEffect(() => {
    console.log('===== PRODUCTS BREAKDOWN =====');
    console.log('Total products:', products.length);
    console.log('Laptops (Total):', products.filter(p => p.category === 'Laptop').length);
    console.log('  - New Laptops:', products.filter(p => p.category === 'Laptop' && p.condition === 'New').length);
    console.log('  - Refurbished Laptops:', products.filter(p => p.category === 'Laptop' && p.condition === 'Refurbished').length);
    console.log('iPhones (Total):', products.filter(p => p.category === 'iPhone').length);
    console.log('  - New iPhones:', products.filter(p => p.category === 'iPhone' && p.condition === 'New').length);
    console.log('  - Refurbished iPhones:', products.filter(p => p.category === 'iPhone' && p.condition === 'Refurbished').length);
    console.log('==============================');
  }, [products]);

  if (loading) {
    return (
      <section className="w-[100%] min-h-[60vh] relative overflow-hidden flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
          <div className="text-gray-600">Loading products...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="w-full bg-gray-100 min-h-screen py-4 md:py-6">
      <div className="w-full px-3 md:px-6 lg:px-8 xl:px-12 2xl:px-16">

        {/* Section Header */}
        <div className="text-center mb-6 md:mb-12">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
            <div className="w-6 md:w-12 h-0.5 bg-[#2053db]"></div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
              Our <span className="text-[#2053db]">Products</span>
            </h2>
            <div className="w-6 md:w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-gray-600 text-xs md:text-base lg:text-lg max-w-2xl mx-auto px-4">Discover our wide range of premium laptops and iPhones</p>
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
            {(selectedCategory !== 'All' || selectedCondition !== 'All' || showOnlyRentable || selectedBrands.size > 0 || selectedRating > 0) && (
              <span className="px-2 py-0.5 bg-[#2053db] text-white rounded-full text-xs">Active</span>
            )}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 md:gap-6">

          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block lg:w-72 flex-shrink-0">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sticky top-6">

              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Category</h3>
                <div className="flex flex-wrap gap-2">
                  {(['All', 'iPhone', 'Laptop'] as const).map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        selectedCategory === category
                          ? 'bg-[#2053db] text-white border-2 border-[#2053db]'
                          : 'bg-gray-100 text-gray-700 border-2 border-transparent hover:border-gray-300'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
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
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        selectedCondition === condition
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
                      {/* Star Ratings */}
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= rating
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

          {/* Product Cards Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4 gap-3 md:gap-6">
              {(isMobile && !showAllProducts ? filteredProducts.slice(0, 4) : filteredProducts).map(product => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300 cursor-pointer"
                >

                  {/* Image with Heart Icon */}
                  <div className="relative h-56 md:h-72 bg-gray-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className={product.category === 'iPhone' ? 'object-cover' : 'object-contain p-4'}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={false}
                      unoptimized
                    />

                    {/* Heart Icon */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(product.id);
                      }}
                      className="absolute top-4 right-4 p-2 bg-white/90 rounded-full backdrop-blur-sm hover:bg-white transition-colors duration-200 shadow-lg"
                    >
                      <svg
                        className={`w-6 h-6 transition-colors duration-200 ${
                          favorites.has(product.id) ? 'text-red-500 fill-current' : 'text-gray-400 hover:text-red-500'
                        }`}
                        fill={favorites.has(product.id) ? "currentColor" : "none"}
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>

                    {/* Discount Badge */}
                    {product.discount && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        {product.discount}
                      </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-700">
                      {product.category} • {product.condition}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-2 md:p-6">
                    {/* Model Name */}
                    <h3 className="font-semibold text-gray-800 text-xs md:text-base mb-1 line-clamp-1">
                      {product.name}
                    </h3>

                    {/* Brand Name */}
                    <div className="text-[10px] md:text-xs text-gray-500 mb-1 md:mb-2">
                      {product.brand}
                    </div>

                    {/* Rating - Stars */}
                    {product.rating && (
                      <div className="flex items-center gap-1 md:gap-2 mb-1 md:mb-3">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star
                              key={star}
                              className={`w-2.5 h-2.5 md:w-3.5 md:h-3.5 ${
                                star <= (product.rating || 0)
                                  ? 'fill-[#2053db] text-[#2053db]'
                                  : 'fill-gray-300 text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[9px] md:text-xs text-gray-500">
                          ({product.reviews || 0})
                        </span>
                      </div>
                    )}

                    {/* Divider Line */}
                    <div className="h-[1px] bg-gray-200 mb-1.5 md:mb-3"></div>

                    {/* Pricing Section */}
                    <div className="flex justify-between items-start mb-1.5 md:mb-3">
                      {/* Buy Price */}
                      <div>
                        <div className="text-sm md:text-lg font-bold text-gray-800">
                          ₹{product.price.toLocaleString()}
                        </div>
                        <div className="text-[9px] md:text-xs text-gray-500">Buy Price</div>
                      </div>

                      {/* Rent Price */}
                      {product.rentPrice && (
                        <div className="text-right">
                          <div className="text-sm md:text-base font-semibold text-gray-800">
                            ₹{product.rentPrice.toLocaleString()}
                          </div>
                          <div className="text-[9px] md:text-xs text-gray-500">rent</div>
                        </div>
                      )}
                    </div>

                    {/* Stock Status */}
                    <div>
                      <span className={`inline-flex items-center px-2 md:px-2.5 py-0.5 rounded-full text-[9px] md:text-xs font-medium ${
                        true ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {true ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View More Button - Only on mobile when there are more than 4 products */}
            {!showAllProducts && filteredProducts.length > 4 && (
              <div className="flex justify-center mt-6 lg:hidden">
                <button
                  onClick={() => setShowAllProducts(true)}
                  className="px-8 py-3 bg-[#2053db] text-white rounded-full font-semibold text-sm border-2 border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150"
                >
                  View More Products ({filteredProducts.length - 4} more)
                </button>
              </div>
            )}

            {/* View Less Button - Only on mobile when showing all products */}
            {showAllProducts && filteredProducts.length > 4 && (
              <div className="flex justify-center mt-6 lg:hidden">
                <button
                  onClick={() => {
                    setShowAllProducts(false);
                    // Scroll to products section
                    const productsSection = document.getElementById('products');
                    if (productsSection) {
                      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className="px-8 py-3 bg-gray-600 text-white rounded-full font-semibold text-sm border-2 border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150"
                >
                  View Less
                </button>
              </div>
            )}

            {/* No Results */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="text-gray-500 text-xl font-medium mb-4">No products found matching your criteria</div>
                <button
                  onClick={() => {
                    setPriceRange([0, 200000]);
                    setSelectedRating(0);
                    setSelectedBrands(new Set());
                    setSelectedCategory('All');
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
              {/* Category Filter */}
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Category</h3>
                <div className="flex gap-2">
                  {(['All', 'iPhone', 'Laptop'] as const).map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        selectedCategory === category
                          ? 'bg-[#2053db] text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition Filter */}
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Condition</h3>
                <div className="flex gap-2">
                  {(['All', 'New', 'Refurbished'] as const).map(condition => (
                    <button
                      key={condition}
                      onClick={() => setSelectedCondition(condition)}
                      className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        selectedCondition === condition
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
                  min="0"
                  max="200000"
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
                      className={`flex items-center gap-3 w-full p-3 rounded-lg transition-all duration-200 ${
                        selectedRating === rating ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            className={`w-4 h-4 ${
                              star <= rating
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

              {/* Brands */}
              <div>
                <h3 className="text-sm font-semibold text-gray-800 mb-3">Brand</h3>
                <div className="grid grid-cols-2 gap-2">
                  {brands.map(brand => (
                    <label key={brand} className="flex items-center gap-2 p-3 rounded-lg bg-gray-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.has(brand)}
                        onChange={() => toggleBrand(brand)}
                        className="w-4 h-4 text-[#2053db] border-gray-300 rounded focus:ring-[#2053db]"
                      />
                      <span className="text-sm text-gray-700 font-medium">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Apply and Clear Buttons */}
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    setPriceRange([0, 200000]);
                    setSelectedRating(0);
                    setSelectedBrands(new Set());
                    setSelectedCategory('All');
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

export default ProductGrid;
