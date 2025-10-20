"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";

interface Product {
  _id: string;
  name: string;
  image: string;
  price: number;
  rentPrice?: number;
  description: string;
  discount?: string;
  brand?: string;
  processor?: string;
  ram?: string;
  storage?: string;
  graphics?: string;
}

const ProductSection = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch products from your API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const baseUrl = process.env.NEXT_PUBLIC_API_URL;
        const response = await fetch(`${baseUrl}/api/laptops`);
        
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        
        const laptops = await response.json();
        
        // Transform API data to product format
        const productData: Product[] = laptops.map((laptop: any) => ({
          _id: laptop._id,
          name: laptop.name || 'Laptop',
          image: laptop.image || "/default-laptop.png",
          price: laptop.price || 0,
          rentPrice: laptop.rentPrice,
          description: laptop.description || `The ${laptop.brand} ${laptop.name} offers excellent performance.`,
          discount: laptop.discount,
          brand: laptop.brand,
          processor: laptop.processor,
          ram: laptop.ram,
          storage: laptop.storage,
          graphics: laptop.graphics
        }));
        
        setProducts(productData);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setError("Failed to load products");
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const formatPrice = (price: number) => {
    return `₹${price?.toLocaleString() || '0'}`;
  };

  const calculateDiscount = (price: number, originalPrice?: number) => {
    if (!originalPrice || originalPrice <= price) return null;
    const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);
    return `${discountPercent}% OFF`;
  };

  if (loading) {
    return (
      <div className="w-full bg-gradient-to-br from-slate-50 via-blue-25 to-indigo-50 py-12 px-2 md:px-12">
        <h3 className="text-4xl font-black text-center mb-12 tracking-tight">
          <span className="bg-gradient-to-r from-[#181c24] via-[#25a9ff] to-[#667eea] bg-clip-text text-transparent">
            Featured Products
          </span>
        </h3>
        <div className="flex justify-center">
          <div className="text-gray-600">Loading products...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full bg-gradient-to-br from-slate-50 via-blue-25 to-indigo-50 py-12 px-2 md:px-12">
        <h3 className="text-4xl font-black text-center mb-12 tracking-tight">
          <span className="bg-gradient-to-r from-[#181c24] via-[#25a9ff] to-[#667eea] bg-clip-text text-transparent">
            Featured Products
          </span>
        </h3>
        <div className="flex justify-center">
          <div className="text-red-600">{error}</div>
        </div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="w-full bg-gradient-to-br from-slate-50 via-blue-25 to-indigo-50 py-12 px-2 md:px-12">
        <h3 className="text-4xl font-black text-center mb-12 tracking-tight">
          <span className="bg-gradient-to-r from-[#181c24] via-[#25a9ff] to-[#667eea] bg-clip-text text-transparent">
            Featured Products
          </span>
        </h3>
        <div className="flex justify-center">
          <div className="text-gray-600">No products available</div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gradient-to-br from-slate-50 via-blue-25 to-indigo-50 py-12 px-2 md:px-12">
      <h3 className="text-4xl font-black text-center mb-12 tracking-tight">
        <span className="bg-gradient-to-r from-[#181c24] via-[#25a9ff] to-[#667eea] bg-clip-text text-transparent">
          Featured Products
        </span>
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mx-2 md:mx-8">
        {products.map((product) => {
          const discount = calculateDiscount(product.price, product.price * 1.3); // Assuming 30% higher original price for demo
          
          return (
            <div
              key={product._id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col group border border-gray-100 w-full max-w-[270px] mx-auto"
            >
              {/* Product Image Card */}
              <div className="relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={270}
                  height={320}
                  className="w-full h-[220px] object-cover"
                  priority
                />
                {/* Discount Badge */}
                {discount && (
                  <span className="absolute top-3 left-3 bg-[#25a9ff] text-white text-xs font-bold px-2 py-1 rounded">
                    {discount}
                  </span>
                )}
                {/* Wishlist Icon */}
                <span className="absolute top-3 right-3">
                  <svg width="22" height="22" fill="none" stroke="#232a36" strokeWidth="2">
                    <path d="M16.5 3.5a4.5 4.5 0 0 0-6.36 0L11 4.36l.86-.86a4.5 4.5 0 0 0-6.36 6.36l.86.86L11 17.14l7.64-7.64.86-.86a4.5 4.5 0 0 0-6.36-6.36z"/>
                  </svg>
                </span>
              </div>
              {/* Product Details */}
              <div className="p-4 flex flex-col flex-1">
                <h4 className="text-base font-bold text-[#181c24] mb-1 leading-tight">
                  {product.name}
                </h4>
                <p className="text-xs text-[#232a36] mb-2 line-clamp-1">
                  {product.description}
                </p>
                {/* Price and Discount */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg font-bold text-[#181c24]">{formatPrice(product.price)}</span>
                  {discount && (
                    <>
                      <span className="text-xs text-red-500 line-through">{formatPrice(product.price * 1.3)}</span>
                      <span className="text-xs text-[#25a9ff] font-bold">{discount}</span>
                    </>
                  )}
                </div>
                {/* Rent Price if available */}
                {product.rentPrice && (
                  <div className="text-xs text-gray-600">
                    or {formatPrice(product.rentPrice)}/week
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-center mt-10">
        <button className="bg-gradient-to-r from-[#25a9ff] to-[#1e88e5] text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl hover:from-[#1e88e5] hover:to-[#1565c0] transition-all duration-300 text-base">
          View More
        </button>
      </div>
    </div>
  );
};

export default ProductSection;