"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle,
  Check,
  Package,
  Truck,
  Calendar,
  MapPin,
  ArrowRight,
  Mail,
  Phone,
  Clock,
  CreditCard,
  Home
} from "lucide-react";

const OrderConfirmationContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [orderData, setOrderData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get order data from URL params or localStorage
    const orderParam = searchParams.get("order");

    if (orderParam) {
      try {
        const order = JSON.parse(decodeURIComponent(orderParam));
        setOrderData(order);
      } catch (error) {
        console.error("Error parsing order data:", error);
        // Try to get from localStorage as backup
        const storedOrder = localStorage.getItem("lastOrder");
        if (storedOrder) {
          setOrderData(JSON.parse(storedOrder));
        }
      }
    } else {
      // Try to get from localStorage
      const storedOrder = localStorage.getItem("lastOrder");
      if (storedOrder) {
        setOrderData(JSON.parse(storedOrder));
      } else {
        // No order data found, redirect to home
        router.push("/");
      }
    }

    setLoading(false);
  }, [searchParams, router]);

  // Confetti animation effect - pop and fall with fadeout
  useEffect(() => {
    if (!orderData) return;

    const canvas = document.getElementById('confetti-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const confetti: any[] = [];
    const confettiCount = 200;
    const colors = ['#2053db', '#25a9ff', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
    const gravity = 0.5;
    const terminalVelocity = 8;
    let opacity = 1;
    let isFadingOut = false;

    // Create confetti particles that "pop" from random positions at the top
    for (let i = 0; i < confettiCount; i++) {
      confetti.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 100, // Start above screen
        vx: (Math.random() - 0.5) * 8, // Horizontal velocity (burst effect)
        vy: Math.random() * -15 - 5, // Initial upward velocity (pop effect)
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        width: Math.random() * 8 + 5,
        height: Math.random() * 4 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const startTime = Date.now();
    const animationDuration = 5000; // 5 seconds total
    const fadeOutStart = 3500; // Start fading at 3.5 seconds

    let animationId: number;
    const draw = () => {
      const elapsed = Date.now() - startTime;

      // Start fade out effect
      if (elapsed > fadeOutStart && !isFadingOut) {
        isFadingOut = true;
      }

      if (isFadingOut) {
        opacity = Math.max(0, 1 - (elapsed - fadeOutStart) / (animationDuration - fadeOutStart));
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      confetti.forEach((particle) => {
        // Apply gravity
        particle.vy += gravity;

        // Terminal velocity
        if (particle.vy > terminalVelocity) {
          particle.vy = terminalVelocity;
        }

        // Update position
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rotation += particle.rotationSpeed;

        // Air resistance on horizontal movement
        particle.vx *= 0.99;

        // Draw confetti piece with rotation
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate((particle.rotation * Math.PI) / 180);
        ctx.globalAlpha = opacity;
        ctx.fillStyle = particle.color;
        ctx.fillRect(-particle.width / 2, -particle.height / 2, particle.width, particle.height);
        ctx.restore();
      });

      // Stop animation after duration
      if (elapsed < animationDuration) {
        animationId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [orderData]);

  // Generate order number
  const generateOrderNumber = () => {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `ORD-${timestamp}${random}`;
  };

  // Calculate estimated delivery date
  const getDeliveryDate = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5); // 5 days from now
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getArrivalTime = () => {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen  bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
          <div className="text-gray-600">Loading order details...</div>
        </div>
      </div>
    );
  }

  if (!orderData) {
    return (
      <div className="min-h-screen m bg-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No Order Found</h2>
          <Link
            href="/"
            className="px-8 py-3 bg-[#2053db] text-white rounded-full font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const orderNumber = orderData.orderNumber || generateOrderNumber();

  return (
    <main className="w-full pt-10 min-h-screen bg-white">
      {/* Confetti Canvas */}
      <canvas
        id="confetti-canvas"
        className="fixed inset-0 pointer-events-none z-50"
        style={{ width: '100%', height: '100%' }}
      ></canvas>

      <div className="relative w-full px-6 py-12">
        {/* Success Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 animate-bounce-once">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Order <span className="text-green-600">Confirmed!</span>
          </h1>

          <p className="text-lg text-gray-600 mb-2">
            Thank you for your purchase! Your order has been successfully placed.
          </p>

          <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-full text-sm text-blue-700 font-medium">
            <Package className="w-4 h-4" />
            Order Number: <span className="font-bold">{orderNumber}</span>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="max-w-[1600px] mx-auto grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-1 gap-8 mb-8">
          {/* Left Column - Order Details */}
          <div className="xl:col-span-2 lg:col-span-2 md:col-span-1 space-y-6">
            {/* Delivery Timeline */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                <Truck className="w-5 h-5 text-[#2053db]" />
                Delivery Information
              </h3>

              <div className="bg-blue-50 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Estimated Delivery</span>
                  <span className="font-bold text-gray-900">{getArrivalTime()}</span>
                </div>
                <div className="text-xs text-gray-500">
                  Expected by {getDeliveryDate()}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="relative">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-xs text-gray-600 mt-1">Confirmed</span>
                  </div>

                  <div className="flex-1 h-1 bg-gray-200 mx-2"></div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <Package className="w-4 h-4 text-gray-400" />
                    </div>
                    <span className="text-xs text-gray-400 mt-1">Processing</span>
                  </div>

                  <div className="flex-1 h-1 bg-gray-200 mx-2"></div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <Truck className="w-4 h-4 text-gray-400" />
                    </div>
                    <span className="text-xs text-gray-400 mt-1">Shipped</span>
                  </div>

                  <div className="flex-1 h-1 bg-gray-200 mx-2"></div>

                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                      <Home className="w-4 h-4 text-gray-400" />
                    </div>
                    <span className="text-xs text-gray-400 mt-1">Delivered</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Order Items</h3>

              <div className="space-y-4">
                {orderData.items?.map((item: any, index: number) => (
                  <div key={index} className="flex items-center gap-4 pb-4 border-b border-gray-100 last:border-0">
                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="object-contain p-2"
                        unoptimized
                      />
                    </div>

                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{item.name}</h4>
                      <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-gray-900">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </div>
                      {item.priceMode === 'rent' && (
                        <div className="text-xs text-gray-500">per month</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
              <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#2053db]" />
                Shipping Address
              </h3>

              <div className="text-gray-600">
                <p className="font-semibold text-gray-900">
                  {orderData.userInfo?.firstName} {orderData.userInfo?.lastName}
                </p>
                <p>{orderData.userInfo?.address}</p>
                <p>
                  {orderData.userInfo?.city}, {orderData.userInfo?.state} - {orderData.userInfo?.pincode}
                </p>
                <p className="mt-2">
                  <Phone className="w-4 h-4 inline mr-1" />
                  {orderData.userInfo?.phone}
                </p>
                <p>
                  <Mail className="w-4 h-4 inline mr-1" />
                  {orderData.userInfo?.email}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Summary & Actions */}
          <div className="space-y-6">
            {/* Payment Summary */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm sticky top-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Payment Summary</h3>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">₹{orderData.subtotal?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium text-green-600">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">GST (18%)</span>
                  <span className="font-medium">₹{orderData.tax?.toLocaleString()}</span>
                </div>

                <div className="h-px bg-gray-200"></div>

                <div className="flex justify-between">
                  <span className="font-bold text-gray-900">Total Paid</span>
                  <span className="font-bold text-xl text-[#2053db]">
                    ₹{orderData.total?.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <CreditCard className="w-4 h-4 text-gray-600" />
                  <span className="text-gray-600">Payment Method:</span>
                  <span className="font-medium text-gray-900">
                    {orderData.paymentMethod || 'Credit Card'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link
                  href="/"
                  className="w-full px-6 py-3 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150 flex items-center justify-center gap-2"
                >
                  Continue Shopping
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Help Section */}
            <div className="bg-blue-50 rounded-2xl p-8">
              <h4 className="font-semibold text-gray-900 mb-3">Need Help?</h4>
              <div className="space-y-2 text-sm">
                <a href="tel:+911234567890" className="flex items-center gap-2 text-gray-700 hover:text-[#2053db]">
                  <Phone className="w-4 h-4" />
                  +91 123 456 7890
                </a>
                <a href="mailto:support@auratechservices.in" className="flex items-center gap-2 text-gray-700 hover:text-[#2053db]">
                  <Mail className="w-4 h-4" />
                  support@auratechservices.in
                </a>
                <div className="flex items-center gap-2 text-gray-700">
                  <Clock className="w-4 h-4" />
                  24/7 Customer Support
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Confirmation Message */}
        <div className="max-w-[1600px] mx-auto bg-gray-50 rounded-2xl p-8 text-center">
          <p className="text-gray-700">
            A confirmation email has been sent to <span className="font-semibold">{orderData.userInfo?.email}</span>
          </p>
          <p className="text-sm text-gray-600 mt-2">
            You can track your order status in your account dashboard.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce-once {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-bounce-once {
          animation: bounce-once 0.5s ease-out;
        }
      `}</style>
    </main>
  );
};

const OrderConfirmationPage = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
          <div className="text-gray-600">Loading order details...</div>
        </div>
      </div>
    }>
      <OrderConfirmationContent />
    </Suspense>
  );
};

export default OrderConfirmationPage;