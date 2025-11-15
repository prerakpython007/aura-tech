"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Package, Calendar, IndianRupee } from "lucide-react";

interface Order {
  id: string;
  productName: string;
  status: 'Delivered' | 'In Transit' | 'Processing' | 'Cancelled';
  orderNumber: string;
  date: string;
  price: number;
  image?: string;
}

const OrdersPage = () => {
  const router = useRouter();

  // Mock orders data - replace with actual data from API/database
  const [orders] = useState<Order[]>([
    {
      id: '12345',
      productName: 'MacBook Pro 2021',
      status: 'Delivered',
      orderNumber: '12345',
      date: 'Nov 10, 2024',
      price: 89999,
    },
    {
      id: '12346',
      productName: 'iPhone 13 Pro',
      status: 'In Transit',
      orderNumber: '12346',
      date: 'Nov 12, 2024',
      price: 69999,
    },
    {
      id: '12347',
      productName: 'iPad Air 2022',
      status: 'Processing',
      orderNumber: '12347',
      date: 'Nov 14, 2024',
      price: 54999,
    },
    {
      id: '12348',
      productName: 'AirPods Pro',
      status: 'Delivered',
      orderNumber: '12348',
      date: 'Nov 5, 2024',
      price: 24999,
    },
  ]);

  const handleDownloadInvoice = (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation();
    // TODO: Implement actual invoice download logic
    console.log(`Downloading invoice for order: ${orderId}`);
    alert(`Invoice for order ${orderId} will be downloaded`);
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-600';
      case 'In Transit':
        return 'bg-blue-100 text-blue-600';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-600';
      case 'Cancelled':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <main className="w-full min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#2053db] transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Profile</span>
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <Package className="w-10 h-10 text-[#2053db]" />
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              All <span className="text-[#2053db]">Orders</span>
            </h1>
          </div>
          <p className="text-gray-600">View and manage all your orders</p>
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              onClick={() => router.push(`/orders/${order.id}`)}
              className="bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Order Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">
                        {order.productName}
                      </h3>
                      <div className="flex items-center gap-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Package className="w-4 h-4" />
                          Order #{order.orderNumber}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {order.date}
                        </span>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-2xl font-bold text-[#2053db]">
                      <IndianRupee className="w-6 h-6" />
                      {order.price.toLocaleString()}
                    </div>

                    <button
                      onClick={(e) => handleDownloadInvoice(e, order.id)}
                      className="px-4 py-2 bg-[#2053db] text-white rounded-lg font-semibold border-2 border-black shadow-[3px_3px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000] transition-all duration-150 flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Invoice
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {orders.length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-16 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No orders yet</h3>
            <p className="text-gray-500 mb-6">Start shopping to see your orders here</p>
            <Link
              href="/"
              className="inline-block px-8 py-3 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </main>
  );
};

export default OrdersPage;
