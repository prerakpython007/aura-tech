"use client";
import React, { useState, useEffect } from "react";
import {
  ShoppingCart,
  Heart,
  Star,
  Shield,
  Truck,
  RotateCcw,
  ArrowLeft,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";

interface LaptopDetails {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  rentPrice?: number;
  description: string;
  specs: any;
  rating?: number;
  reviews?: number;
}

// Static New Laptops data
const staticNewLaptops = [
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
    condition: 'New'
  }
];

// Static Deals Laptops data (from /deals/laptops page)
const staticDealsLaptops = [
  {
    id: "1",
    name: "MacBook Pro 14\" M3",
    brand: "Apple",
    price: 169900,
    rentPrice: 8500,
    specs: "M3 chip, 16GB RAM, 512GB SSD",
    description: "Latest MacBook Pro with stunning performance",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop",
    discount: "15% OFF",
    rating: 5,
    reviews: 234,
    condition: 'New'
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
    reviews: 189,
    condition: 'New'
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
    reviews: 312,
    condition: 'New'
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
    reviews: 156,
    condition: 'New'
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
    reviews: 287,
    condition: 'New'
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
    reviews: 198,
    condition: 'New'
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
    reviews: 423,
    condition: 'New'
  },
  {
    id: "8",
    name: "MSI Prestige 14",
    brand: "MSI",
    price: 115000,
    rentPrice: 6000,
    specs: "Intel i7, 16GB RAM, 512GB SSD",
    description: "Professional laptop for content creators",
    image: "https://images.unsplash.com/photo-1561578397-9f0c7d2e9d8e?w=600&h=400&fit=crop",
    rating: 4,
    reviews: 167,
    condition: 'New'
  },
];

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5,
    date: "October 15, 2023",
    title: "Incredible performance for creative work",
    comment:
      "As a video editor, this MacBook Pro handles 4K editing like a dream. The M3 Max chip is incredibly fast and the battery life is outstanding.",
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5,
    date: "October 10, 2023",
    title: "Perfect for development",
    comment:
      "Running multiple IDEs, Docker containers, and virtual machines simultaneously with no lag. Best laptop I've ever owned.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    rating: 4,
    date: "October 8, 2023",
    title: "Great laptop, premium price",
    comment:
      "Excellent build quality and performance. The only downside is the price, but you get what you pay for with Apple.",
  },
];

const similarProducts = [
  {
    id: 2,
    name: "MacBook Air M3",
    image:
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&h=300&fit=crop",
    price: 1299.99,
    rating: 4.7,
    reviews: 189,
  },
  {
    id: 3,
    name: 'MacBook Pro 14" M3',
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop",
    price: 1999.99,
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 4,
    name: "Dell XPS 15",
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&h=300&fit=crop",
    price: 1899.99,
    rating: 4.5,
    reviews: 98,
  },
];

export default function LaptopDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const [laptop, setLaptop] = useState<LaptopDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState("specs");
  const [priceMode, setPriceMode] = useState("buy");
  const [isFavorite, setIsFavorite] = useState(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [similarProducts, setSimilarProducts] = useState<any[]>([]);

  useEffect(() => {
    const getLaptopFromStorage = () => {
      try {
        // Check all static laptop sources
        const staticLaptop = staticNewLaptops.find(l => l.id === params.id) ||
                           staticDealsLaptops.find(l => l.id === params.id);

        // Get refurbished laptops from localStorage
        const laptopsData = localStorage.getItem("laptops");
        let refurbishedLaptops: any[] = [];
        if (laptopsData) {
          refurbishedLaptops = JSON.parse(laptopsData);
        }

        if (staticLaptop) {
          // Format static laptop
          const formattedLaptop = {
            ...staticLaptop,
            specs: {
              processor: staticLaptop.specs,
              ram: 'See description',
              storage: 'See description',
              display: 'Premium display',
              graphics: 'Integrated/Dedicated GPU',
            }
          };
          setLaptop(formattedLaptop);

          // Get similar products from all sources
          const allLaptops = [
            ...staticNewLaptops.filter(l => l.id !== params.id),
            ...staticDealsLaptops.filter(l => l.id !== params.id),
            ...refurbishedLaptops
          ];
          setSimilarProducts(allLaptops.slice(0, 3));
        } else {
          // Check localStorage for refurbished laptops
          const selectedLaptop = refurbishedLaptops.find((l: any) => l.id === params.id);
          if (selectedLaptop) {
            // Transform specs into proper format
            const formattedLaptop = {
              ...selectedLaptop,
              specs: {
                processor: selectedLaptop.specs || 'Not specified',
                ram: selectedLaptop.ram || 'Not specified',
                storage: selectedLaptop.storage || 'Not specified',
                display: selectedLaptop.display || 'Not specified',
                graphics: selectedLaptop.graphics || 'Not specified',
              }
            };
            setLaptop(formattedLaptop);

            // Get similar products from all sources
            const allLaptops = [
              ...staticNewLaptops,
              ...staticDealsLaptops,
              ...refurbishedLaptops.filter((l: any) => l.id !== params.id)
            ];
            setSimilarProducts(allLaptops.slice(0, 3));
          }
        }

        // Check if this laptop is in favorites
        const favoritesData = localStorage.getItem("favorites");
        if (favoritesData) {
          const favoriteIds = JSON.parse(favoritesData);
          setIsFavorite(favoriteIds.includes(params.id));
        }
      } catch (error) {
        console.error("Error fetching laptop:", error);
      } finally {
        setLoading(false);
      }
    };

    getLaptopFromStorage();
  }, [params.id]);

  const incrementQuantity = () => quantity < 10 && setQuantity(quantity + 1);
  const decrementQuantity = () => quantity > 1 && setQuantity(quantity - 1);

  const toggleFavorite = () => {
    try {
      const favoritesData = localStorage.getItem("favorites");
      let favoriteIds: string[] = favoritesData ? JSON.parse(favoritesData) : [];

      const isAdding = !isFavorite;

      if (isFavorite) {
        // Remove from favorites
        favoriteIds = favoriteIds.filter((id: string) => id !== params.id);
      } else {
        // Add to favorites
        favoriteIds.push(params.id as string);
      }

      localStorage.setItem("favorites", JSON.stringify(favoriteIds));
      setIsFavorite(!isFavorite);

      // Show toast notification
      setToastMessage(isAdding ? "Added to favourites" : "Removed from favourites");
      setShowToast(true);

      // Hide toast after 3 seconds
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (error) {
      console.error("Error toggling favorite:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!laptop) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Product Not Found
          </h2>
          <button
            onClick={() => router.push("/")}
            className="px-8 py-3 bg-[#2053db] text-white rounded-full"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header with Back Button */}
      <header className="sticky top-0 bg-white border-b border-neutral-200 z-40">
        <div className="max-w-7xl mx-auto px-3 md:px-4">
          <div className="flex items-center h-14 md:h-16">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-1.5 md:gap-2 text-neutral-600 hover:text-[#2053db] text-sm md:text-base"
            >
              <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 md:px-4 py-6 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 mb-8 md:mb-16">
          {/* Left Column - Image Gallery */}
          <div className="space-y-3 md:space-y-4">
            {/* Main Image */}
            <div className="aspect-[4/3] bg-neutral-50 rounded-lg overflow-hidden border border-neutral-200">
              <img
                src={laptop.image}
                alt={laptop.name}
                className="w-full h-full object-contain p-4 md:p-8"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2 md:gap-3">
              {[laptop.image, laptop.image, laptop.image, laptop.image].map((img, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`aspect-square bg-neutral-50 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? "border-[#2053db] ring-2 ring-[#2053db]/20"
                      : "border-neutral-200 hover:border-neutral-300"
                  }`}
                >
                  <img
                    src={img}
                    alt={`${laptop.name} view ${index + 1}`}
                    className="w-full h-full object-contain p-2"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-4 md:space-y-8">
            <div>
              <div className="text-xs md:text-sm text-neutral-500 mb-1 md:mb-2">
                {laptop.brand}
              </div>
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
                {laptop.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-1.5 md:gap-2 mt-2 md:mt-3">
                <div className="flex items-center gap-0.5 md:gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 md:w-4 md:h-4 ${i < Math.floor(laptop.rating || 4.5)
                          ? "fill-[#FFA800] text-[#FFA800]"
                          : "text-neutral-300"
                        }`}
                    />
                  ))}
                </div>
                <span className="font-medium text-xs md:text-sm">{laptop.rating || 4.5} out of 5</span>
                <span className="text-neutral-500 text-xs md:text-sm">
                  ({laptop.reviews || 232} reviews)
                </span>
              </div>

              {/* Price Toggle and Display */}
              <div className="mt-4 md:mt-6 space-y-3 md:space-y-4">
                <div className="flex gap-2 md:gap-4">
                  <button
                    onClick={() => setPriceMode("buy")}
                    className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition ${priceMode === "buy"
                        ? "bg-[#2053db] text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                  >
                    Buy
                  </button>
                  {laptop.rentPrice && (
                    <button
                      onClick={() => setPriceMode("rent")}
                      className={`px-3 md:px-4 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium transition ${priceMode === "rent"
                          ? "bg-[#2053db] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                      Rent
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-[#2053db]">
                      ₹{(
                        priceMode === "buy"
                          ? laptop.price
                          : (laptop.rentPrice || laptop.price)
                      ).toLocaleString()}
                    </div>
                    {priceMode === "rent" && (
                      <div className="text-xs md:text-sm text-gray-500">per month</div>
                    )}
                  </div>
                  <span className="px-2 md:px-3 py-0.5 md:py-1 bg-green-100 text-green-800 rounded-full text-xs md:text-sm font-medium">
                    In Stock
                  </span>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-2 md:gap-4">
              <span className="text-xs md:text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border-2 md:border-[3px] border-black rounded-full overflow-hidden shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000]">
                <button
                  onClick={decrementQuantity}
                  className="px-2.5 md:px-4 py-1 md:py-2 bg-white hover:bg-gray-100 transition text-gray-900 font-semibold text-sm md:text-base"
                >
                  -
                </button>
                <div className="px-3 md:px-6 py-1 md:py-2 bg-white border-x-2 md:border-x-[3px] border-black font-semibold text-gray-900 text-sm md:text-base">
                  {quantity}
                </div>
                <button
                  onClick={incrementQuantity}
                  className="px-2.5 md:px-4 py-1 md:py-2 bg-white hover:bg-gray-100 transition text-gray-900 font-semibold text-sm md:text-base"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
              <button
                onClick={() => {
                  // Prepare product data for direct checkout
                  const productData = {
                    id: laptop.id,
                    type: 'laptop',
                    name: laptop.name,
                    image: laptop.image,
                    price: priceMode === "buy" ? laptop.price : (laptop.rentPrice || laptop.price),
                    priceMode: priceMode,
                    quantity: quantity,
                    brand: laptop.brand
                  };

                  // Navigate to checkout with product data
                  const encodedProduct = encodeURIComponent(JSON.stringify(productData));
                  router.push(`/checkout?product=${encodedProduct}`);
                }}
                className="flex-1 px-4 md:px-8 py-2.5 md:py-3 bg-[#2053db] text-white rounded-full font-semibold border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150 text-sm md:text-base"
              >
                {priceMode === "buy" ? "Buy Now" : "Rent Now"}
              </button>
              <div className="flex gap-2 md:gap-4">
                <button
                  onClick={() => {
                    // Add to cart functionality
                    try {
                      const cartData = localStorage.getItem("cart");
                      let cart = cartData ? JSON.parse(cartData) : [];

                      // Check if item already exists in cart
                      const existingItemIndex = cart.findIndex((item: any) => item.id === laptop.id && item.type === 'laptop');

                      if (existingItemIndex > -1) {
                        // Update quantity
                        cart[existingItemIndex].quantity += quantity;
                      } else {
                        // Add new item
                        cart.push({
                          id: laptop.id,
                          type: 'laptop',
                          name: laptop.name,
                          image: laptop.image,
                          price: priceMode === "buy" ? laptop.price : (laptop.rentPrice || laptop.price),
                          priceMode: priceMode,
                          quantity: quantity,
                          brand: laptop.brand
                        });
                      }

                      localStorage.setItem("cart", JSON.stringify(cart));

                      // Dispatch custom event to update cart count
                      window.dispatchEvent(new Event("cartUpdated"));

                      setToastMessage(`Added ${quantity} ${laptop.name} to cart`);
                      setShowToast(true);
                      setTimeout(() => setShowToast(false), 3000);
                    } catch (error) {
                      console.error("Error adding to cart:", error);
                    }
                  }}
                  className="flex-1 sm:flex-none px-3 md:px-6 py-2.5 md:py-3 bg-white text-gray-900 rounded-full font-semibold border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150 flex items-center justify-center gap-1.5 md:gap-2 text-sm md:text-base"
                >
                  <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
                  <span className="hidden sm:inline">Add to Cart</span>
                  <span className="sm:hidden">Cart</span>
                </button>
                <button
                  onClick={toggleFavorite}
                  className="p-2.5 md:p-3 border-2 md:border-[3px] border-black rounded-full hover:bg-gray-100 transition shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000]"
                >
                  <Heart
                    className={`w-4 h-4 md:w-5 md:h-5 transition-colors ${
                      isFavorite ? "text-red-500 fill-red-500" : "text-gray-600"
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-2 md:gap-4 pt-3 md:pt-4 border-t border-neutral-200">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-1 md:gap-2 text-[10px] md:text-xs text-neutral-600 text-center md:text-left">
                <Shield className="w-3 h-3 md:w-4 md:h-4" />
                <span>2 Year Warranty</span>
              </div>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-1 md:gap-2 text-[10px] md:text-xs text-neutral-600 text-center md:text-left">
                <Truck className="w-3 h-3 md:w-4 md:h-4" />
                <span>Free Shipping</span>
              </div>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-1 md:gap-2 text-[10px] md:text-xs text-neutral-600 text-center md:text-left">
                <RotateCcw className="w-3 h-3 md:w-4 md:h-4" />
                <span>30-Day Returns</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-neutral-200">
              <div className="flex gap-4 md:gap-8 overflow-x-auto">
                <button
                  onClick={() => setSelectedTab("specs")}
                  className={`pb-2 md:pb-3 text-xs md:text-sm font-medium border-b-2 transition whitespace-nowrap ${selectedTab === "specs"
                      ? "border-neutral-800 text-neutral-800"
                      : "border-transparent text-neutral-500 hover:text-neutral-700"
                    }`}
                >
                  Specifications
                </button>
                <button
                  onClick={() => setSelectedTab("description")}
                  className={`pb-2 md:pb-3 text-xs md:text-sm font-medium border-b-2 transition whitespace-nowrap ${selectedTab === "description"
                      ? "border-neutral-800 text-neutral-800"
                      : "border-transparent text-neutral-500 hover:text-neutral-700"
                    }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setSelectedTab("reviews")}
                  className={`pb-2 md:pb-3 text-xs md:text-sm font-medium border-b-2 transition whitespace-nowrap ${selectedTab === "reviews"
                      ? "border-neutral-800 text-neutral-800"
                      : "border-transparent text-neutral-500 hover:text-neutral-700"
                    }`}
                >
                  Reviews
                </button>
              </div>
            </div>

            {selectedTab === "specs" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6">
                {Object.entries(laptop?.specs || {}).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-start gap-2 md:gap-3 p-3 md:p-4 bg-neutral-50 rounded-lg"
                  >
                    <div className="text-xs md:text-sm font-medium text-neutral-800 capitalize">
                      {key}
                    </div>
                    <div className="text-xs md:text-sm text-neutral-600">
                      {value?.toString() || 'Not specified'}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedTab === "description" && (
              <div className="prose max-w-none">
                <p className="text-neutral-700 leading-relaxed text-sm md:text-base">
                  {laptop.description}
                </p>
              </div>
            )}

            {selectedTab === "reviews" && (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="border-b border-neutral-200 pb-6 last:border-b-0"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-medium text-neutral-800">
                          {review.name}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${i < review.rating
                                    ? "fill-[#FFA800] text-[#FFA800]"
                                    : "text-neutral-300"
                                  }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-neutral-500">
                            {review.date}
                          </span>
                        </div>
                      </div>
                    </div>
                    <h4 className="font-medium text-neutral-800 mb-2">
                      {review.title}
                    </h4>
                    <p className="text-neutral-600 text-sm">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Similar Products Section */}
        {similarProducts.length > 0 && (
          <div>
            <h2 className="text-lg md:text-2xl font-semibold text-neutral-800 mb-4 md:mb-8">
              Similar Products
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
              {similarProducts.map((product) => (
                <div
                  key={product.id}
                  className="border border-neutral-200 rounded-lg hover:shadow-md transition bg-white cursor-pointer"
                  onClick={() => {
                    window.location.href = `/laptop/${product.id}`;
                  }}
                >
                  <div className="aspect-[4/3] bg-neutral-50 p-3 md:p-6">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="p-2 md:p-4">
                    <h3 className="font-medium text-neutral-800 mb-1 md:mb-2 text-xs md:text-base line-clamp-1">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1 md:gap-2 mb-1 md:mb-2">
                      <div className="flex items-center gap-0.5 md:gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-2 h-2 md:w-3 md:h-3 ${i < Math.floor(product.rating || 4)
                                ? "fill-[#FFA800] text-[#FFA800]"
                                : "text-neutral-300"
                              }`}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] md:text-xs text-neutral-500">
                        ({product.reviews || 0})
                      </span>
                    </div>
                    <div className="text-sm md:text-lg font-semibold text-neutral-800">
                      ₹{product.price?.toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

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