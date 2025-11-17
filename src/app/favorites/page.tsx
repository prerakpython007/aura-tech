"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Heart, ShoppingBag, ArrowLeft } from "lucide-react";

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
  type?: 'laptop' | 'iphone'; // To distinguish between product types
}

// Static iPhone data (same as in iPhoneProducts.tsx)
const staticPhones = [
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 159900,
    rentPrice: 8000,
    specs: "A17 Pro chip, 256GB",
    description: "The ultimate iPhone with titanium design and advanced camera system",
    image: "/iphone-15-pro-max.webp",
    discount: "10% OFF",
    rating: 5,
    reviews: 342
  },
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    brand: "Apple",
    price: 134900,
    rentPrice: 7000,
    specs: "A17 Pro chip, 128GB",
    description: "Pro performance in a more compact size",
    image: "/iphone-15-pro.webp",
    rating: 5,
    reviews: 289
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    brand: "Apple",
    price: 79900,
    rentPrice: 4500,
    specs: "A16 Bionic, 128GB",
    description: "Dynamic Island and advanced dual-camera system",
    image: "/iphone-15.webp",
    rating: 4,
    reviews: 456
  },
  {
    id: "iphone-15-plus",
    name: "iPhone 15 Plus",
    brand: "Apple",
    price: 89900,
    rentPrice: 5000,
    specs: "A16 Bionic, 128GB",
    description: "Larger display with all-day battery life",
    image: "/iphone-15plus.webp",
    rating: 4,
    reviews: 234
  },
  {
    id: "iphone-14-pro",
    name: "iPhone 14 Pro",
    brand: "Apple",
    price: 109900,
    rentPrice: 6000,
    specs: "A16 Bionic, 128GB",
    description: "Previous generation Pro with exceptional performance",
    image: "/iphone-14-pro.webp",
    discount: "15% OFF",
    rating: 5,
    reviews: 567
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    brand: "Apple",
    price: 69900,
    rentPrice: 4000,
    specs: "A15 Bionic, 128GB",
    description: "Powerful performance at a great value",
    image: "/iphone-14.webp",
    rating: 4,
    reviews: 678
  },
  {
    id: "iphone-13",
    name: "iPhone 13",
    brand: "Apple",
    price: 59900,
    rentPrice: 3500,
    specs: "A15 Bionic, 128GB",
    description: "Still powerful, incredible value",
    image: "/iphone-13.webp",
    discount: "20% OFF",
    rating: 4,
    reviews: 892
  },
  {
    id: "iphone-se-2022",
    name: "iPhone SE (2022)",
    brand: "Apple",
    price: 43900,
    rentPrice: 2500,
    specs: "A15 Bionic, 64GB",
    description: "Classic design with modern power",
    image: "/iphone-se.webp",
    rating: 4,
    reviews: 445
  }
];

export default function FavoritesPage() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const loadFavorites = () => {
      try {
        const favoritesData = localStorage.getItem("favorites");
        if (favoritesData) {
          const favoriteIds = JSON.parse(favoritesData);
          const allFavorites: Product[] = [];

          // Get laptops from localStorage
          const laptopsData = localStorage.getItem("laptops");
          if (laptopsData) {
            const allLaptops = JSON.parse(laptopsData);
            const favoriteLaptops = allLaptops
              .filter((laptop: Product) => favoriteIds.includes(laptop.id))
              .map((laptop: Product) => ({ ...laptop, type: 'laptop' as const }));
            allFavorites.push(...favoriteLaptops);
          }

          // Get iPhones from static data
          const favoritePhones = staticPhones
            .filter(phone => favoriteIds.includes(phone.id))
            .map(phone => ({ ...phone, type: 'iphone' as const }));
          allFavorites.push(...favoritePhones);

          setFavorites(allFavorites);
        }
      } catch (error) {
        console.error("Error loading favorites:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFavorites();
  }, []);

  const removeFavorite = (productId: string) => {
    try {
      // Update favorites in localStorage
      const favoritesData = localStorage.getItem("favorites");
      if (favoritesData) {
        const favoriteIds = JSON.parse(favoritesData);
        const updatedIds = favoriteIds.filter((id: string) => id !== productId);
        localStorage.setItem("favorites", JSON.stringify(updatedIds));

        // Update state
        setFavorites(favorites.filter((product) => product.id !== productId));

        // Show toast notification
        setToastMessage("Removed from favourites");
        setShowToast(true);

        // Hide toast after 3 seconds
        setTimeout(() => {
          setShowToast(false);
        }, 3000);
      }
    } catch (error) {
      console.error("Error removing favorite:", error);
    }
  };

  const handleProductClick = (product: Product) => {
    // Route based on product type
    if (product.type === 'iphone') {
      router.push(`/iphone/${product.id}`);
    } else {
      router.push(`/laptop/${product.id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
          <div className="text-gray-600">Loading favorites...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-3 md:px-4 py-3 md:py-4">
          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 text-gray-600 hover:text-[#2053db] transition text-sm md:text-base"
            >
              <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 md:px-4 py-8 md:py-12">
        {/* Page Title */}
        <div className="text-center mb-8 md:mb-12">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
            <div className="w-8 md:w-12 h-0.5 bg-[#2053db]"></div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
              My <span className="text-[#2053db]">Favorites</span>
            </h1>
            <div className="w-8 md:w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-gray-600 text-sm md:text-base lg:text-lg">
            {favorites.length} {favorites.length === 1 ? "item" : "items"} in your wishlist
          </p>
        </div>

        {/* Favorites Grid */}
        {favorites.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-6">
            {favorites.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-40 md:h-56 lg:h-72 bg-gray-100 cursor-pointer" onClick={() => handleProductClick(product)}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  />

                  {/* Remove Heart Icon */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeFavorite(product.id);
                    }}
                    className="absolute top-2 right-2 md:top-4 md:right-4 p-1.5 md:p-2 bg-white/90 rounded-full backdrop-blur-sm hover:bg-white transition-colors duration-200 shadow-lg"
                  >
                    <Heart className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-red-500 fill-red-500" />
                  </button>

                  {/* Discount Badge */}
                  {product.discount && (
                    <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-red-500 text-white px-2 py-0.5 md:px-3 md:py-1 rounded-full text-[10px] md:text-sm font-semibold">
                      {product.discount}
                    </div>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-3 md:p-4 lg:p-6">
                  {/* Model Name */}
                  <h3 className="font-semibold text-gray-800 text-xs md:text-sm lg:text-base mb-0.5 md:mb-1 line-clamp-1">
                    {product.name}
                  </h3>

                  {/* Brand Name */}
                  <div className="text-[10px] md:text-xs text-gray-500 mb-1 md:mb-2">{product.brand}</div>

                  {/* Rating */}
                  {product.rating && (
                    <div className="flex items-center gap-1 md:gap-2 mb-2 md:mb-3">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <div
                            key={star}
                            className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full ${
                              star <= (product.rating || 0) ? "bg-[#2053db]" : "bg-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-[9px] md:text-xs text-gray-500">({product.reviews || 0})</span>
                    </div>
                  )}

                  {/* Divider Line */}
                  <div className="h-[1px] bg-gray-200 mb-2 md:mb-3"></div>

                  {/* Pricing Section */}
                  <div className="flex justify-between items-start mb-2 md:mb-3">
                    {/* Buy Price */}
                    <div>
                      <div className="text-sm md:text-base lg:text-lg font-bold text-gray-800">
                        ₹{product.price.toLocaleString()}
                      </div>
                      <div className="text-[9px] md:text-xs text-gray-500">Buy Price</div>
                    </div>

                    {/* Rent Price */}
                    {product.rentPrice && (
                      <div className="text-right">
                        <div className="text-xs md:text-sm lg:text-base font-semibold text-gray-800">
                          ₹{product.rentPrice.toLocaleString()}
                        </div>
                        <div className="text-[9px] md:text-xs text-gray-500">per week</div>
                      </div>
                    )}
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => handleProductClick(product)}
                    className="w-full px-3 py-2 md:px-4 md:py-2.5 lg:px-6 lg:py-2.5 bg-[#2053db] text-white rounded-full font-semibold border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] md:hover:translate-x-[2px] md:hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] active:translate-x-[2px] active:translate-y-[2px] md:active:translate-x-[3px] md:active:translate-y-[3px] active:shadow-none md:active:shadow-[1px_1px_0_#000] transition-all duration-150 flex items-center justify-center gap-1 md:gap-2 text-[10px] md:text-sm lg:text-base"
                  >
                    <ShoppingBag className="w-3 h-3 md:w-4 md:h-4" />
                    <span className="hidden sm:inline">View Details</span>
                    <span className="sm:hidden">View</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-12 md:py-16">
            <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
              <Heart className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-gray-400" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">No favorites yet</h2>
            <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8 px-4">
              Start adding laptops to your wishlist by clicking the heart icon
            </p>
            <button
              onClick={() => router.push("/")}
              className="px-6 py-2.5 md:px-8 md:py-3 bg-[#2053db] text-white rounded-full font-semibold border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] md:hover:translate-x-[2px] md:hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] active:translate-x-[2px] active:translate-y-[2px] md:active:translate-x-[3px] md:active:translate-y-[3px] active:shadow-none md:active:shadow-[1px_1px_0_#000] transition-all duration-150 text-sm md:text-base"
            >
              Browse Laptops
            </button>
          </div>
        )}
      </main>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-4 left-4 md:bottom-8 md:left-8 z-50 animate-slideInLeft">
          <div className="bg-white border-2 md:border-[3px] border-black rounded-xl md:rounded-2xl px-4 py-3 md:px-6 md:py-4 shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] flex items-center gap-2 md:gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-semibold text-gray-900 text-sm md:text-base">{toastMessage}</span>
          </div>
        </div>
      )}

      <style jsx>{`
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
