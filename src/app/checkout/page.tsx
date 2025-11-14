"use client";
import React, { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  Truck,
  Calendar,
  Check,
  MapPin,
  Phone,
  Mail,
  User,
  Package,
  Shield,
  Clock,
  CheckCircle
} from "lucide-react";

const CheckoutContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [userInfo, setUserInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [errors, setErrors] = useState<any>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutMode, setCheckoutMode] = useState<"cart" | "direct">("cart");
  const [directProduct, setDirectProduct] = useState<any>(null);
  const [useProfileAddress, setUseProfileAddress] = useState(false);

  // Calculate estimated delivery date (3-5 business days)
  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5); // 5 days from now
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
  };

  useEffect(() => {
    // Check if we have direct product data from URL params
    const productData = searchParams.get("product");

    if (productData) {
      try {
        const product = JSON.parse(decodeURIComponent(productData));
        setCheckoutMode("direct");
        setDirectProduct(product);
        setCartItems([product]); // Set as single item in cart for consistency
      } catch (error) {
        console.error("Error parsing product data:", error);
        // Fallback to cart mode
        loadCartData();
      }
    } else {
      // Load cart data for normal checkout
      loadCartData();
    }

    function loadCartData() {
      try {
        const cartData = localStorage.getItem("cart");
        if (cartData) {
          const cart = JSON.parse(cartData);
          setCartItems(cart);
          setCheckoutMode("cart");
        }
      } catch (error) {
        console.error("Error loading cart data:", error);
      }
    }
  }, [searchParams]);

  // Auto-fill user information from profile
  useEffect(() => {
    if (user) {
      const nameParts = user.name?.split(' ') || [''];
      setUserInfo(prev => ({
        ...prev,
        firstName: nameParts[0] || '',
        lastName: nameParts.slice(1).join(' ') || '',
        email: user.email || '',
        phone: user.phone || '',
        // Only fill address if user chooses to use profile address
        ...(useProfileAddress && {
          address: user.address || '',
          city: user.city || '',
          state: user.state || '',
          pincode: user.pincode || '',
        })
      }));
    }
  }, [user, useProfileAddress]);

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.price || 0;
      const quantity = item.quantity || 1;
      return total + (price * quantity);
    }, 0);
  };

  const calculateTax = () => {
    return Math.round(calculateTotal() * 0.18); // 18% GST
  };

  const calculateShipping = () => {
    return calculateTotal() > 50000 ? 0 : 499; // Free shipping above ₹50,000
  };

  const calculateFinalTotal = () => {
    return calculateTotal() + calculateTax() + calculateShipping();
  };

  const validateForm = () => {
    const newErrors: any = {};

    if (!userInfo.firstName.trim()) newErrors.firstName = "First name is required";
    if (!userInfo.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!userInfo.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(userInfo.email)) newErrors.email = "Invalid email address";
    if (!userInfo.phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(userInfo.phone.replace(/\D/g, ''))) newErrors.phone = "Invalid phone number";
    if (!userInfo.address.trim()) newErrors.address = "Address is required";
    if (!userInfo.city.trim()) newErrors.city = "City is required";
    if (!userInfo.state.trim()) newErrors.state = "State is required";
    if (!userInfo.pincode.trim()) newErrors.pincode = "Pincode is required";
    else if (!/^\d{6}$/.test(userInfo.pincode)) newErrors.pincode = "Invalid pincode";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserInfo(prev => ({ ...prev, [name]: value }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev: any) => ({ ...prev, [name]: "" }));
    }
  };

  const handleProceedToPay = () => {
    if (!validateForm()) {
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      // Prepare order data
      const orderData = {
        orderNumber: `ORD-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
        items: cartItems,
        userInfo: userInfo,
        paymentMethod: selectedPayment === 'card' ? 'Credit Card' :
                      selectedPayment === 'upi' ? 'UPI Payment' :
                      selectedPayment === 'cod' ? 'Cash on Delivery' :
                      'Net Banking',
        subtotal: calculateTotal(),
        shipping: 0, // Free shipping
        tax: Math.round(calculateTotal() * 0.18),
        total: calculateFinalTotal(),
        orderDate: new Date().toISOString(),
      };

      // Store order data in localStorage as backup
      localStorage.setItem('lastOrder', JSON.stringify(orderData));

      // Clear cart after successful order
      if (checkoutMode === 'cart') {
        localStorage.removeItem('cart');
        window.dispatchEvent(new Event('cartUpdated'));
      }

      // Navigate to order confirmation page with order data
      const encodedOrder = encodeURIComponent(JSON.stringify(orderData));
      router.push(`/order-confirmation?order=${encodedOrder}`);

      setIsProcessing(false);
    }, 2000);
  };

  const paymentMethods = [
    {
      id: "card",
      name: "Credit/Debit Card",
      icon: <CreditCard className="w-5 h-5" />,
      description: "Pay securely with your card"
    },
    {
      id: "upi",
      name: "UPI",
      icon: <Smartphone className="w-5 h-5" />,
      description: "Google Pay, PhonePe, Paytm"
    },
    {
      id: "cod",
      name: "Cash on Delivery",
      icon: <Truck className="w-5 h-5" />,
      description: "Pay when you receive"
    },
  ];

  if (cartItems.length === 0) {
    return (
      <main className="w-full min-h-screen bg-white pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <Package className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">Add some items to proceed with checkout</p>
          <Link href="/buy">
            <button className="px-8 py-4 bg-[#2053db] text-white rounded-full font-semibold text-lg border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150">
              Continue Shopping
            </button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full min-h-screen bg-white pt-24 pb-16">
      <div className="w-full px-6">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => {
              if (checkoutMode === "direct" && directProduct) {
                // Go back to the product page
                const productType = directProduct.type || 'laptop';
                const productId = directProduct.id;
                router.push(`/${productType}/${productId}`);
              } else {
                // Go back to cart
                router.push("/cart");
              }
            }}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#2053db] transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {checkoutMode === "direct" ? "Product" : "Cart"}</span>
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Secure <span className="text-[#2053db]">Checkout</span>
          </h1>
        </div>

        <div className="grid xl:grid-cols-12 gap-8 max-w-[1600px] mx-auto">
          {/* Left Column - Forms */}
          <div className="xl:col-span-8 space-y-6">

            {/* User Information */}
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#2053db] rounded-full flex items-center justify-center text-white">
                  <User className="w-5 h-5" />
                </div>
                Personal Information
              </h2>

              {/* Auto-filled from profile indicator */}
              {user && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <p className="text-sm text-green-700">
                    Information auto-filled from your profile
                  </p>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    First Name*
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={userInfo.firstName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 ${errors.firstName ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:border-[#2053db] outline-none transition-colors`}
                    placeholder="John"
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Last Name*
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={userInfo.lastName}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 ${errors.lastName ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:border-[#2053db] outline-none transition-colors`}
                    placeholder="Doe"
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address*
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={userInfo.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 pl-11 border-2 ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:border-[#2053db] outline-none transition-colors`}
                      placeholder="john@example.com"
                    />
                  </div>
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number*
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      value={userInfo.phone}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 pl-11 border-2 ${errors.phone ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:border-[#2053db] outline-none transition-colors`}
                      placeholder="9876543210"
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-gray-50 rounded-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#2053db] rounded-full flex items-center justify-center text-white">
                  <MapPin className="w-5 h-5" />
                </div>
                Shipping Address
              </h2>

              {/* Use Profile Address Option */}
              {user && user.address ? (
                <div className="mb-6 p-4 bg-white rounded-xl border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setUseProfileAddress(!useProfileAddress)}
                        className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
                          useProfileAddress
                            ? 'bg-[#2053db] border-[#2053db]'
                            : 'bg-white border-gray-300'
                        }`}
                      >
                        {useProfileAddress && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </button>
                      <div>
                        <p className="font-semibold text-gray-900">Use saved address from profile</p>
                        <p className="text-sm text-gray-600">
                          {user.address}, {user.city}, {user.state} - {user.pincode}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : user && !user.address ? (
                <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <p className="text-sm text-blue-700">
                    No address saved in your profile.
                    <Link href="/profile" className="ml-1 font-semibold underline">
                      Add address to profile
                    </Link>
                    {' '}for faster checkout next time.
                  </p>
                </div>
              ) : !user ? (
                <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <p className="text-sm text-gray-700">
                    <Link href="/auth/login" className="font-semibold text-[#2053db] underline">
                      Sign in
                    </Link>
                    {' '}to use saved addresses and checkout faster
                  </p>
                </div>
              ) : null}

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Street Address*
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={userInfo.address}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 ${errors.address ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:border-[#2053db] outline-none transition-colors`}
                    placeholder="123 Main Street, Apartment 4B"
                  />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      City*
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={userInfo.city}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border-2 ${errors.city ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:border-[#2053db] outline-none transition-colors`}
                      placeholder="Mumbai"
                    />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      State*
                    </label>
                    <select
                      name="state"
                      value={userInfo.state}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 border-2 ${errors.state ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:border-[#2053db] outline-none transition-colors`}
                    >
                      <option value="">Select State</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Delhi">Delhi</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Pincode*
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      value={userInfo.pincode}
                      onChange={handleInputChange}
                      maxLength={6}
                      className={`w-full px-4 py-3 border-2 ${errors.pincode ? 'border-red-500' : 'border-gray-300'} rounded-xl focus:border-[#2053db] outline-none transition-colors`}
                      placeholder="400001"
                    />
                    {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode}</p>}
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#2053db] rounded-full flex items-center justify-center text-white">
                  <CreditCard className="w-5 h-5" />
                </div>
                Payment Method
              </h2>

              <div className="space-y-4">
                {paymentMethods.map((method) => (
                  <label
                    key={method.id}
                    className={`block p-5 border-2 rounded-xl cursor-pointer transition-all ${
                      selectedPayment === method.id
                        ? 'border-[#2053db] bg-[#2053db]/5'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={selectedPayment === method.id}
                        onChange={(e) => setSelectedPayment(e.target.value)}
                        className="w-5 h-5 text-[#2053db] border-2 border-gray-300 focus:ring-[#2053db]"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <div className={`p-2 rounded-lg ${selectedPayment === method.id ? 'bg-[#2053db] text-white' : 'bg-gray-100 text-gray-600'}`}>
                            {method.icon}
                          </div>
                          <h3 className="font-semibold text-gray-900">{method.name}</h3>
                        </div>
                        <p className="text-sm text-gray-600 ml-11">{method.description}</p>
                      </div>
                      {selectedPayment === method.id && (
                        <div className="w-8 h-8 bg-[#2053db] rounded-full flex items-center justify-center">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  </label>
                ))}
              </div>

              {/* Card Details (shown when card is selected) */}
              {selectedPayment === "card" && (
                <div className="mt-6 p-6 bg-gray-50 rounded-xl">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        placeholder="1234 5678 9012 3456"
                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#2053db] outline-none transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#2053db] outline-none transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          placeholder="123"
                          maxLength={3}
                          className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-[#2053db] outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="xl:col-span-4">
            <div className="sticky top-28 space-y-4">
              {/* Order Summary */}
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>

                {/* Products */}
                <div className="space-y-4 mb-6">
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                      <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.png"}
                          alt={item.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-[#2053db] text-white text-xs font-bold rounded-full flex items-center justify-center">
                          {item.quantity}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">{item.name}</h3>
                        <p className="text-xs text-gray-500">{item.brand}</p>
                        <p className="text-sm font-bold text-gray-900 mt-1">₹{item.price?.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 py-4 border-t border-gray-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold text-gray-900">₹{calculateTotal().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (GST 18%)</span>
                    <span className="font-semibold text-gray-900">₹{calculateTax().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-semibold text-gray-900">
                      {calculateShipping() === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        `₹${calculateShipping()}`
                      )}
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center pt-4 border-t-2 border-gray-900">
                  <span className="text-xl font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-[#2053db]">₹{calculateFinalTotal().toLocaleString()}</span>
                </div>
              </div>

              {/* Delivery Info */}
              <div className="bg-[#2053db]/10 rounded-xl p-6 border border-[#2053db]/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#2053db]/20 rounded-full flex items-center justify-center">
                    <Truck className="w-6 h-6 text-[#2053db]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">Express Delivery</h3>
                    <p className="text-sm text-gray-600">Estimated arrival</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-[#2053db]" />
                  <span className="font-semibold text-lg text-gray-900">{getDeliveryDate()}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4 text-[#2053db]" />
                  <span>Delivery in 3-5 business days</span>
                </div>
              </div>

              {/* Security Badge */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-6 h-6 text-green-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Secure Checkout</p>
                    <p className="text-xs text-gray-600">Your information is protected</p>
                  </div>
                </div>
              </div>

              {/* Proceed Button */}
              <button
                onClick={handleProceedToPay}
                disabled={isProcessing}
                className={`w-full py-5 rounded-full font-bold text-lg border-[3px] border-black shadow-[4px_4px_0_#000] transition-all duration-150 ${
                  isProcessing
                    ? 'bg-gray-400 text-gray-200 cursor-not-allowed'
                    : 'bg-[#2053db] text-white hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000]'
                }`}
              >
                {isProcessing ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Processing...
                  </span>
                ) : (
                  `Proceed to Pay ₹${calculateFinalTotal().toLocaleString()}`
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const CheckoutPage = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
          <div className="text-gray-600">Loading checkout...</div>
        </div>
      </div>
    }>
      <CheckoutContent />
    </Suspense>
  );
};

export default CheckoutPage;