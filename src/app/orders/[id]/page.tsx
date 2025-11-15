"use client";
import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Download,
  Package,
  Calendar,
  IndianRupee,
  MapPin,
  Truck,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react";

interface OrderDetails {
  id: string;
  productName: string;
  status: 'Delivered' | 'In Transit' | 'Processing' | 'Cancelled';
  orderNumber: string;
  date: string;
  price: number;
  image: string;
  specs: string;
  quantity: number;
  shippingAddress: {
    name: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
  };
  paymentMethod: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

const OrderDetailPage = () => {
  const params = useParams();
  const router = useRouter();
  const orderId = params.id as string;

  // Mock order data - replace with actual API call
  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      // Mock data based on order ID
      const mockOrders: { [key: string]: OrderDetails } = {
        '12345': {
          id: '12345',
          productName: 'MacBook Pro 2021',
          status: 'Delivered',
          orderNumber: '12345',
          date: 'Nov 10, 2024',
          price: 89999,
          image: '/herolaptop2.png',
          specs: 'M1 Pro, 16GB RAM, 512GB SSD',
          quantity: 1,
          shippingAddress: {
            name: 'John Doe',
            address: '123 Tech Street, Sector 5',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            phone: '+91 98765 43210'
          },
          paymentMethod: 'Credit Card',
          trackingNumber: 'TRK123456789',
          estimatedDelivery: 'Nov 10, 2024'
        },
        '12346': {
          id: '12346',
          productName: 'iPhone 13 Pro',
          status: 'In Transit',
          orderNumber: '12346',
          date: 'Nov 12, 2024',
          price: 69999,
          image: '/heroiphone2.png',
          specs: '128GB, Pacific Blue',
          quantity: 1,
          shippingAddress: {
            name: 'John Doe',
            address: '123 Tech Street, Sector 5',
            city: 'Mumbai',
            state: 'Maharashtra',
            pincode: '400001',
            phone: '+91 98765 43210'
          },
          paymentMethod: 'UPI',
          trackingNumber: 'TRK987654321',
          estimatedDelivery: 'Nov 16, 2024'
        }
      };

      setOrder(mockOrders[orderId] || null);
      setLoading(false);
    }, 500);
  }, [orderId]);

  const handleDownloadInvoice = () => {
    // TODO: Implement actual invoice download logic
    console.log(`Downloading invoice for order: ${orderId}`);
    alert(`Invoice for order ${orderId} will be downloaded`);
  };

  const getStatusIcon = (status: OrderDetails['status']) => {
    switch (status) {
      case 'Delivered':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'In Transit':
        return <Truck className="w-6 h-6 text-blue-600" />;
      case 'Processing':
        return <Clock className="w-6 h-6 text-yellow-600" />;
      case 'Cancelled':
        return <XCircle className="w-6 h-6 text-red-600" />;
    }
  };

  const getStatusColor = (status: OrderDetails['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-600 border-green-200';
      case 'In Transit':
        return 'bg-blue-100 text-blue-600 border-blue-200';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-600 border-yellow-200';
      case 'Cancelled':
        return 'bg-red-100 text-red-600 border-red-200';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Order not found</h2>
          <p className="text-gray-500 mb-6">The order you're looking for doesn't exist</p>
          <Link
            href="/orders"
            className="inline-block px-8 py-3 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150"
          >
            View All Orders
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="w-full min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#2053db] transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Orders</span>
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                Order <span className="text-[#2053db]">#{order.orderNumber}</span>
              </h1>
              <p className="text-gray-600">Placed on {order.date}</p>
            </div>
            <button
              onClick={handleDownloadInvoice}
              className="px-6 py-3 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150 flex items-center gap-2 w-fit"
            >
              <Download className="w-5 h-5" />
              Download Invoice
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product Details */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Product Details</h2>
              <div className="flex gap-6">
                <div className="relative w-32 h-32 bg-gray-100 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={order.image}
                    alt={order.productName}
                    fill
                    className="object-contain p-2"
                    unoptimized
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{order.productName}</h3>
                  <p className="text-gray-600 mb-3">{order.specs}</p>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500">Quantity: {order.quantity}</span>
                    <div className="flex items-center gap-1 text-2xl font-bold text-[#2053db]">
                      <IndianRupee className="w-6 h-6" />
                      {order.price.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[#2053db]" />
                <h2 className="text-xl font-bold text-gray-900">Shipping Address</h2>
              </div>
              <div className="space-y-2 text-gray-700">
                <p className="font-semibold">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}</p>
                <p className="flex items-center gap-2">
                  <span className="text-gray-500">Phone:</span>
                  {order.shippingAddress.phone}
                </p>
              </div>
            </div>

            {/* Payment Details */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Payment Method</span>
                  <span className="font-semibold text-gray-900">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold text-gray-900">₹{order.price.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">Total</span>
                  <div className="flex items-center gap-1 text-2xl font-bold text-[#2053db]">
                    <IndianRupee className="w-6 h-6" />
                    {order.price.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Order Status */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-28">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Order Status</h2>

              {/* Status Badge */}
              <div className={`flex items-center gap-3 p-4 rounded-xl border-2 mb-6 ${getStatusColor(order.status)}`}>
                {getStatusIcon(order.status)}
                <div>
                  <p className="font-bold text-lg">{order.status}</p>
                  {order.estimatedDelivery && (
                    <p className="text-sm opacity-80">
                      {order.status === 'Delivered' ? 'Delivered on' : 'Expected by'} {order.estimatedDelivery}
                    </p>
                  )}
                </div>
              </div>

              {/* Tracking Info */}
              {order.trackingNumber && (
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Tracking Number</h3>
                  <p className="font-mono text-sm bg-gray-50 p-3 rounded-lg border border-gray-200">
                    {order.trackingNumber}
                  </p>
                </div>
              )}

              {/* Order Timeline */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-4">Order Timeline</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <div className="w-0.5 h-full bg-green-200 mt-1"></div>
                    </div>
                    <div className="pb-4">
                      <p className="font-semibold text-gray-900">Order Placed</p>
                      <p className="text-sm text-gray-500">{order.date}</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <CheckCircle className={`w-5 h-5 flex-shrink-0 ${order.status !== 'Processing' ? 'text-green-600' : 'text-gray-300'}`} />
                      <div className={`w-0.5 h-full mt-1 ${order.status !== 'Processing' ? 'bg-green-200' : 'bg-gray-200'}`}></div>
                    </div>
                    <div className="pb-4">
                      <p className="font-semibold text-gray-900">Processing</p>
                      <p className="text-sm text-gray-500">Order confirmed</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <Truck className={`w-5 h-5 flex-shrink-0 ${order.status === 'In Transit' || order.status === 'Delivered' ? 'text-blue-600' : 'text-gray-300'}`} />
                      <div className={`w-0.5 h-full mt-1 ${order.status === 'Delivered' ? 'bg-green-200' : 'bg-gray-200'}`}></div>
                    </div>
                    <div className="pb-4">
                      <p className="font-semibold text-gray-900">In Transit</p>
                      <p className="text-sm text-gray-500">On the way</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle className={`w-5 h-5 ${order.status === 'Delivered' ? 'text-green-600' : 'text-gray-300'}`} />
                    <div>
                      <p className="font-semibold text-gray-900">Delivered</p>
                      <p className="text-sm text-gray-500">
                        {order.status === 'Delivered' ? order.estimatedDelivery : 'Pending'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default OrderDetailPage;
