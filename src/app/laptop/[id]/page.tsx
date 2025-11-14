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

  useEffect(() => {
    const getLaptopFromStorage = () => {
      try {
        const laptopsData = localStorage.getItem("laptops");
        if (laptopsData) {
          const laptops = JSON.parse(laptopsData);
          const selectedLaptop = laptops.find((l: any) => l.id === params.id);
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
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center h-16">
            <button
              onClick={() => router.push("/")}
              className="flex items-center gap-2 text-neutral-600 hover:text-[#2053db]"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left Column - Image */}
          <div className="aspect-[4/3] bg-neutral-50 rounded-lg overflow-hidden border border-neutral-200">
            <img
              src={laptop.image}
              alt={laptop.name}
              className="w-full h-full object-contain p-8"
            />
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-8">
            <div>
              <div className="text-sm text-neutral-500 mb-2">
                {laptop.brand}
              </div>
              <h1 className="text-3xl font-bold text-gray-900">
                {laptop.name}
              </h1>

              {/* Price Toggle and Display */}
              <div className="mt-6 space-y-4">
                <div className="flex gap-4">
                  <button
                    onClick={() => setPriceMode("buy")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${priceMode === "buy"
                        ? "bg-[#2053db] text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                  >
                    Buy
                  </button>
                  {laptop.rentPrice && (
                    <button
                      onClick={() => setPriceMode("rent")}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition ${priceMode === "rent"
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
                    <div className="text-2xl font-bold text-[#2053db]">
                      ₹{(
                        priceMode === "buy"
                          ? laptop.price
                          : (laptop.rentPrice || laptop.price)
                      ).toLocaleString()}
                    </div>
                    {priceMode === "rent" && (
                      <div className="text-sm text-gray-500">per month</div>
                    )}
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    In Stock
                  </span>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border-[3px] border-black rounded-full overflow-hidden shadow-[4px_4px_0_#000]">
                <button
                  onClick={decrementQuantity}
                  className="px-4 py-2 bg-white hover:bg-gray-100 transition text-gray-900 font-semibold"
                >
                  -
                </button>
                <div className="px-6 py-2 bg-white border-x-[3px] border-black font-semibold text-gray-900">
                  {quantity}
                </div>
                <button
                  onClick={incrementQuantity}
                  className="px-4 py-2 bg-white hover:bg-gray-100 transition text-gray-900 font-semibold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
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
                className="flex-1 px-8 py-3 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150"
              >
                {priceMode === "buy" ? "Buy Now" : "Rent Now"}
              </button>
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
                className="px-6 py-3 bg-white text-gray-900 rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150 flex items-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button
                onClick={toggleFavorite}
                className="p-3 border-[3px] border-black rounded-full hover:bg-gray-100 transition shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000]"
              >
                <Heart
                  className={`w-5 h-5 transition-colors ${
                    isFavorite ? "text-red-500 fill-red-500" : "text-gray-600"
                  }`}
                />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-200">
              <div className="flex items-center gap-2 text-xs text-neutral-600">
                <Shield className="w-4 h-4" />
                <span>2 Year Warranty</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-600">
                <Truck className="w-4 h-4" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-neutral-600">
                <RotateCcw className="w-4 h-4" />
                <span>30-Day Returns</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-neutral-200">
              <div className="flex gap-8">
                <button
                  onClick={() => setSelectedTab("specs")}
                  className={`pb-3 text-sm font-medium border-b-2 transition ${selectedTab === "specs"
                      ? "border-neutral-800 text-neutral-800"
                      : "border-transparent text-neutral-500 hover:text-neutral-700"
                    }`}
                >
                  Specifications
                </button>
                <button
                  onClick={() => setSelectedTab("description")}
                  className={`pb-3 text-sm font-medium border-b-2 transition ${selectedTab === "description"
                      ? "border-neutral-800 text-neutral-800"
                      : "border-transparent text-neutral-500 hover:text-neutral-700"
                    }`}
                >
                  Description
                </button>
              </div>
            </div>

            {selectedTab === "specs" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(laptop?.specs || {}).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-start gap-3 p-4 bg-neutral-50 rounded-lg"
                  >
                    <div className="text-sm font-medium text-neutral-800 capitalize">
                      {key}
                    </div>
                    <div className="text-sm text-neutral-600">
                      {value?.toString() || 'Not specified'}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedTab === "description" && (
              <div className="prose max-w-none">
                <p className="text-neutral-700 leading-relaxed">
                  {laptop.description}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-semibold text-neutral-800">
              Customer Reviews
            </h2>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(laptop.rating || 4)
                          ? "fill-[#FFA800] text-[#FFA800]"
                          : "text-neutral-300"
                        }`}
                    />
                  ))}
                </div>
                <span className="font-medium">{laptop.rating || 4} out of 5</span>
              </div>
              <span className="text-neutral-500">
                ({laptop.reviews || reviews.length} reviews)
              </span>
            </div>
          </div>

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
        </div>

        {/* Similar Products Section */}
        <div>
          <h2 className="text-2xl font-semibold text-neutral-800 mb-8">
            Similar Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similarProducts.map((product) => (
              <div
                key={product.id}
                className="border border-neutral-200 rounded-lg hover:shadow-md transition bg-white cursor-pointer"
                onClick={() => router.push(`/laptop/${product.id}`)}
              >
                <div className="aspect-[4/3] bg-neutral-50 p-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-medium text-neutral-800 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${i < Math.floor(product.rating)
                              ? "fill-[#FFA800] text-[#FFA800]"
                              : "text-neutral-300"
                            }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-neutral-500">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="text-lg font-semibold text-neutral-800">
                    ${product.price}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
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