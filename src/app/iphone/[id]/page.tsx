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

interface iPhoneDetails {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  rentPrice?: number;
  description: string;
  specs: string;
  rating?: number;
  reviews?: number;
}

// Backend API base URL
const BACKEND_API_BASE_URL = 'http://localhost:3000';

const reviews = [
  {
    id: 1,
    name: "Rajesh Kumar",
    rating: 5,
    date: "November 8, 2024",
    title: "Best iPhone I've ever owned",
    comment:
      "The camera quality is outstanding and the battery life easily lasts all day. Highly recommend for anyone looking to upgrade.",
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 5,
    date: "November 5, 2024",
    title: "Worth every rupee",
    comment:
      "The performance is blazing fast and the display is gorgeous. Love the new features and Face ID works flawlessly.",
  },
  {
    id: 3,
    name: "Amit Patel",
    rating: 4,
    date: "November 2, 2024",
    title: "Great phone, slight learning curve",
    comment:
      "Coming from Android, it took a bit to get used to iOS but now I love it. The build quality is premium and feels great in hand.",
  },
];

export default function iPhoneDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const [iPhone, setIPhone] = useState<iPhoneDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState("specs");
  const [isFavorite, setIsFavorite] = useState(false);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const [similarProducts, setSimilarProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchIPhoneData = async () => {
      try {
        setLoading(true);

        // Fetch product from backend API
        const apiUrl = `${BACKEND_API_BASE_URL}/api/products/${params.id}`;
        console.log('🔍 Fetching iPhone from:', apiUrl);
        console.log('🆔 Product ID from URL:', params.id);

        const response = await fetch(apiUrl, {
          mode: 'cors',
          credentials: 'omit',
          headers: { 'Accept': 'application/json' },
        });

        console.log('📡 API Response status:', response.status);

        if (!response.ok) {
          const errorText = await response.text();
          console.error('❌ API Error:', errorText);
          throw new Error(`Failed to fetch product: ${response.status} - ${errorText}`);
        }

        const responseData = await response.json();

        // Extract product from response (backend wraps it in a "product" field)
        const productData = responseData.product || responseData;

        // Debug: Log the full product data received
        console.log('✅ Full Response from backend:', responseData);
        console.log('✅ iPhone product data:', productData);
        console.log('📦 Product fields:', {
          hasId: !!productData.id || !!productData._id,
          hasName: !!productData.name,
          hasPrice: !!productData.price,
          hasImage: !!productData.image,
          hasBrand: !!productData.brand,
        });

        // Get the primary image or first image from the images array
        const primaryImage = productData.images?.find((img: any) => img.isPrimary) || productData.images?.[0];
        let imageUrl = primaryImage?.imageUrl || productData.image || '';

        // If image is a relative path, make it absolute with backend URL
        if (imageUrl && imageUrl.startsWith('/')) {
          imageUrl = `${BACKEND_API_BASE_URL}${imageUrl}`;
        }

        // If still no valid image URL, use placeholder
        if (!imageUrl) {
          imageUrl = 'https://via.placeholder.com/600x400?text=No+Image';
        }

        // Parse rental price
        const rentPriceValue = parseFloat(productData.rentPrice || productData.dailyRentalPrice);

        // Transform backend data to match iPhoneDetails interface
        const formattedIPhone: iPhoneDetails = {
          id: productData.id || productData._id,
          name: productData.name || 'Unknown Product',
          brand: productData.brand || 'Apple',
          image: imageUrl,
          price: parseFloat(productData.price) || 0,
          rentPrice: isNaN(rentPriceValue) ? undefined : rentPriceValue,
          description: productData.description || `Premium ${productData.category || 'Phone'} product`,
          specs: productData.specs || Object.entries(productData.specifications || {})
            .map(([key, value]) => `${value}`)
            .join(' ')
            .trim() || 'No specifications',
          rating: productData.rating || 4.5,
          reviews: productData.reviews || Math.floor(Math.random() * 500) + 100,
        };

        console.log('Formatted iPhone with safe values:', formattedIPhone);

        setIPhone(formattedIPhone);

        // Fetch similar products from backend API
        try {
          const similarResponse = await fetch(
            `${BACKEND_API_BASE_URL}/api/products?page=1&limit=4&sortBy=createdAt&sortOrder=desc`,
            {
              mode: 'cors',
              credentials: 'omit',
              headers: { 'Accept': 'application/json' },
            }
          );

          if (similarResponse.ok) {
            const similarData = await similarResponse.json();
            let products = similarData;

            // Handle different response structures
            if (similarData.data && Array.isArray(similarData.data)) {
              products = similarData.data;
            } else if (similarData.products && Array.isArray(similarData.products)) {
              products = similarData.products;
            }

            // Filter out current product and limit to 3
            const filteredProducts = Array.isArray(products)
              ? products.filter((p: any) => (p.id || p._id) !== params.id).slice(0, 3).map((product: any) => {
                  // Get the primary image or first image from the images array
                  const primaryImage = product.images?.find((img: any) => img.isPrimary) || product.images?.[0];
                  let imageUrl = primaryImage?.imageUrl || product.image || '';

                  // If image is a relative path, make it absolute with backend URL
                  if (imageUrl && imageUrl.startsWith('/')) {
                    imageUrl = `${BACKEND_API_BASE_URL}${imageUrl}`;
                  }

                  // If still no valid image URL, use placeholder
                  if (!imageUrl) {
                    imageUrl = 'https://via.placeholder.com/400x300?text=No+Image';
                  }

                  return {
                    id: product.id || product._id,
                    name: product.name,
                    image: imageUrl,
                    price: parseFloat(product.price) || 0,
                    rating: product.rating || 4.5,
                    reviews: product.reviews || 0,
                  };
                })
              : [];

            setSimilarProducts(filteredProducts);
          }
        } catch (error) {
          console.error('Error fetching similar products:', error);
          setSimilarProducts([]);
        }

        // Check if this iPhone is in favorites
        const favoritesData = localStorage.getItem("favorites");
        if (favoritesData) {
          const favoriteIds = JSON.parse(favoritesData);
          setIsFavorite(favoriteIds.includes(params.id));
        }
      } catch (error) {
        console.error("Error fetching iPhone:", error);
        setIPhone(null);
      } finally {
        setLoading(false);
      }
    };

    fetchIPhoneData();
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

  if (!iPhone) {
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
                src={iPhone.image}
                alt={iPhone.name}
                className="w-full h-full object-contain p-4 md:p-8"
              />
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2 md:gap-3">
              {[iPhone.image, iPhone.image, iPhone.image, iPhone.image].map((img, index) => (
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
                    alt={`${iPhone.name} view ${index + 1}`}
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
                {iPhone.brand}
              </div>
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900">
                {iPhone.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-1.5 md:gap-2 mt-2 md:mt-3">
                <div className="flex items-center gap-0.5 md:gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 md:w-4 md:h-4 ${i < Math.floor(iPhone.rating || 4.5)
                          ? "fill-[#FFA800] text-[#FFA800]"
                          : "text-neutral-300"
                        }`}
                    />
                  ))}
                </div>
                <span className="font-medium text-xs md:text-sm">{iPhone.rating || 4.5} out of 5</span>
                <span className="text-neutral-500 text-xs md:text-sm">
                  ({iPhone.reviews || 232} reviews)
                </span>
              </div>

              {/* Price Display */}
              <div className="mt-4 md:mt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xl md:text-2xl font-bold text-[#2053db]">
                      ₹{(iPhone.price || 0).toLocaleString()}
                    </div>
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
                    id: iPhone.id,
                    type: 'iphone',
                    name: iPhone.name,
                    image: iPhone.image,
                    price: iPhone.price,
                    priceMode: 'buy',
                    quantity: quantity,
                    brand: iPhone.brand
                  };

                  // Navigate to checkout with product data
                  const encodedProduct = encodeURIComponent(JSON.stringify(productData));
                  router.push(`/checkout?product=${encodedProduct}`);
                }}
                className="flex-1 px-4 md:px-8 py-2.5 md:py-3 bg-[#2053db] text-white rounded-full font-semibold border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150 flex items-center justify-center gap-1.5 md:gap-2 text-sm md:text-base"
              >
                <ShoppingCart className="w-4 h-4 md:w-5 md:h-5" />
                Buy Now
              </button>
              <div className="flex gap-2 md:gap-4">
                <button
                  onClick={() => {
                    // Add to cart functionality
                    try {
                      const cartData = localStorage.getItem("cart");
                      let cart = cartData ? JSON.parse(cartData) : [];

                      // Check if item already exists in cart
                      const existingItemIndex = cart.findIndex((item: any) => item.id === iPhone.id && item.type === 'iphone');

                      if (existingItemIndex > -1) {
                        // Update quantity
                        cart[existingItemIndex].quantity += quantity;
                      } else {
                        // Add new item
                        cart.push({
                          id: iPhone.id,
                          type: 'iphone',
                          name: iPhone.name,
                          image: iPhone.image,
                          price: iPhone.price,
                          priceMode: 'buy',
                          quantity: quantity,
                          brand: iPhone.brand
                        });
                      }

                      localStorage.setItem("cart", JSON.stringify(cart));

                      // Dispatch custom event to update cart count
                      window.dispatchEvent(new Event("cartUpdated"));

                      setToastMessage(`Added ${quantity} ${iPhone.name} to cart`);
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
                <span>1 Year Warranty</span>
              </div>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-1 md:gap-2 text-[10px] md:text-xs text-neutral-600 text-center md:text-left">
                <Truck className="w-3 h-3 md:w-4 md:h-4" />
                <span>Free Shipping</span>
              </div>
              <div className="flex flex-col md:flex-row items-center md:items-start gap-1 md:gap-2 text-[10px] md:text-xs text-neutral-600 text-center md:text-left">
                <RotateCcw className="w-3 h-3 md:w-4 md:h-4" />
                <span>14-Day Returns</span>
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
              <div className="space-y-3 md:space-y-4">
                <div className="p-3 md:p-4 bg-neutral-50 rounded-lg">
                  <div className="text-xs md:text-sm font-medium text-neutral-800 mb-1">
                    Chipset
                  </div>
                  <div className="text-xs md:text-sm text-neutral-600">
                    {iPhone.specs}
                  </div>
                </div>
                <div className="p-3 md:p-4 bg-neutral-50 rounded-lg">
                  <div className="text-xs md:text-sm font-medium text-neutral-800 mb-1">
                    Display
                  </div>
                  <div className="text-xs md:text-sm text-neutral-600">
                    Super Retina XDR display
                  </div>
                </div>
                <div className="p-3 md:p-4 bg-neutral-50 rounded-lg">
                  <div className="text-xs md:text-sm font-medium text-neutral-800 mb-1">
                    Camera
                  </div>
                  <div className="text-xs md:text-sm text-neutral-600">
                    Advanced camera system
                  </div>
                </div>
              </div>
            )}

            {selectedTab === "description" && (
              <div className="prose max-w-none">
                <p className="text-neutral-700 leading-relaxed text-sm md:text-base">
                  {iPhone.description}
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
                    window.location.href = `/iphone/${product.id}`;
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
                      ₹{(product.price || 0).toLocaleString()}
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
