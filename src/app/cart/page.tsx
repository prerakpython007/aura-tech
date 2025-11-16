"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, Trash2, Plus, Minus } from "lucide-react";

interface CartItem {
  id: string;
  type: 'laptop' | 'iphone';
  name: string;
  image: string;
  price: number;
  priceMode: 'buy' | 'rent';
  quantity: number;
  brand: string;
}

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string>("");
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    try {
      const cartData = localStorage.getItem("cart");
      if (cartData) {
        const cart = JSON.parse(cartData);
        setCartItems(cart);
      }
    } catch (error) {
      console.error("Error loading cart:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = (index: number, newQuantity: number) => {
    if (newQuantity < 1) return;

    const updatedCart = [...cartItems];
    updatedCart[index].quantity = newQuantity;
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // Dispatch custom event to update cart count
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const removeItem = (index: number) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // Dispatch custom event to update cart count
    window.dispatchEvent(new Event("cartUpdated"));

    setToastMessage("Item removed from cart");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
          <div className="text-gray-600">Loading cart...</div>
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
              className="flex items-center gap-1.5 md:gap-2 text-gray-600 hover:text-[#2053db] transition text-sm md:text-base"
            >
              <ArrowLeft className="w-4 h-4 md:w-5 md:h-5" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-3 md:px-4 py-6 md:py-12">
        {/* Page Title */}
        <div className="text-center mb-6 md:mb-12">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-2 md:mb-4">
            <div className="w-6 md:w-12 h-0.5 bg-[#2053db]"></div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
              Shopping <span className="text-[#2053db]">Cart</span>
            </h1>
            <div className="w-6 md:w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-gray-600 text-sm md:text-base lg:text-lg">
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        {/* Cart Content */}
        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-3 md:space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-200 p-3 md:p-6"
                >
                  <div className="flex gap-3 md:gap-6">
                    {/* Product Image */}
                    <div className="relative w-20 h-20 md:w-32 md:h-32 bg-gray-100 rounded-xl md:rounded-2xl overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 80px, 128px"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <h3 className="font-semibold text-gray-800 text-sm md:text-lg mb-0.5 md:mb-1 line-clamp-1">
                          {item.name}
                        </h3>
                        <div className="text-xs md:text-sm text-gray-500 mb-1 md:mb-2">{item.brand}</div>
                        <div className="text-xs md:text-sm text-gray-600 mb-2 md:mb-3">
                          {item.priceMode === "buy" ? "Purchase" : "Rental"}
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1.5 md:gap-2">
                          <span className="text-xs md:text-sm font-medium text-gray-700 mr-1 md:mr-2">Qty:</span>
                          <div className="flex items-center border-[2px] border-black rounded-full overflow-hidden shadow-[2px_2px_0_#000]">
                            <button
                              onClick={() => updateQuantity(index, item.quantity - 1)}
                              className="px-2 md:px-3 py-0.5 md:py-1 bg-white hover:bg-gray-100 transition text-gray-900 font-semibold"
                            >
                              <Minus className="w-3 h-3 md:w-4 md:h-4" />
                            </button>
                            <div className="px-3 md:px-4 py-0.5 md:py-1 bg-white border-x-[2px] border-black font-semibold text-gray-900 text-sm md:text-base">
                              {item.quantity}
                            </div>
                            <button
                              onClick={() => updateQuantity(index, item.quantity + 1)}
                              className="px-2 md:px-3 py-0.5 md:py-1 bg-white hover:bg-gray-100 transition text-gray-900 font-semibold"
                            >
                              <Plus className="w-3 h-3 md:w-4 md:h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="text-left sm:text-right">
                          <div className="text-base md:text-lg font-bold text-gray-800">
                            ₹{(item.price * item.quantity).toLocaleString()}
                          </div>
                          <div className="text-[10px] md:text-xs text-gray-500">
                            ₹{item.price.toLocaleString()} × {item.quantity}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(index)}
                      className="p-1.5 md:p-2 hover:bg-red-50 rounded-full transition h-fit"
                    >
                      <Trash2 className="w-4 h-4 md:w-5 md:h-5 text-red-500" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-200 p-4 md:p-6 lg:sticky lg:top-24">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Order Summary</h2>

                <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
                  <div className="flex justify-between text-gray-600 text-sm md:text-base">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{calculateSubtotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 text-sm md:text-base">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600">Free</span>
                  </div>
                  <div className="h-[1px] bg-gray-200"></div>
                  <div className="flex justify-between text-base md:text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>₹{calculateSubtotal().toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    router.push("/checkout");
                  }}
                  className="w-full px-4 md:px-8 py-2.5 md:py-3 bg-[#2053db] text-white rounded-full font-semibold border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150 text-sm md:text-base"
                >
                  Proceed to Checkout
                </button>

                <button
                  onClick={() => router.push("/")}
                  className="w-full mt-3 md:mt-4 px-4 md:px-8 py-2.5 md:py-3 bg-white text-gray-900 rounded-full font-semibold border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150 text-sm md:text-base"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-12 md:py-16">
            <div className="w-16 h-16 md:w-24 md:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
              <svg className="w-8 h-8 md:w-12 md:h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6 md:mb-8 text-sm md:text-base">
              Add some products to get started
            </p>
            <button
              onClick={() => router.push("/")}
              className="px-6 md:px-8 py-2.5 md:py-3 bg-[#2053db] text-white rounded-full font-semibold border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#000] transition-all duration-150 text-sm md:text-base"
            >
              Browse Products
            </button>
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
