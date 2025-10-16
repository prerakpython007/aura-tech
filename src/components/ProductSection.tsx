"use client";
import Image from "next/image";

const products = [
  {
    name: "Men's Purple Graphic Printed Oversized Hoodie",
    image: "/purple-hoodie.jpg",
    price: "₹1780",
    originalPrice: "₹3399",
    desc: "Premium cotton, stylish oversized fit, perfect for winter.",
    discount: "47% OFF",
  },
  {
    name: "Smart Watch Pro",
    image: "/products/smartwatch.jpg",
    price: "₹10,499",
    originalPrice: "₹14,999",
    desc: "Track your health and stay connected with style.",
    discount: "30% OFF",
  },
  {
    name: "Wireless Earbuds",
    image: "/products/earbuds.jpg",
    price: "₹2,499",
    originalPrice: "₹3,999",
    desc: "Crystal clear sound and all-day comfort.",
    discount: "38% OFF",
  },
  {
    name: "Home Assistant",
    image: "/products/home-assistant.jpg",
    price: "₹4,999",
    originalPrice: "₹7,499",
    desc: "Control your smart home with a single device.",
    discount: "33% OFF",
  },
  {
    name: "Portable Charger",
    image: "/products/charger.jpg",
    price: "₹1,299",
    originalPrice: "₹1,999",
    desc: "Fast charging on the go for all your devices.",
    discount: "35% OFF",
  },
  {
    name: "Bluetooth Speaker",
    image: "/products/speaker.jpg",
    price: "₹3,499",
    originalPrice: "₹5,499",
    desc: "High-quality sound, portable and stylish.",
    discount: "36% OFF",
  },
  {
    name: "Gaming Mouse",
    image: "/products/mouse.jpg",
    price: "₹1,599",
    originalPrice: "₹2,499",
    desc: "Precision and comfort for gaming enthusiasts.",
    discount: "36% OFF",
  },
  {
    name: "Laptop Stand",
    image: "/products/laptop-stand.jpg",
    price: "₹999",
    originalPrice: "₹1,499",
    desc: "Ergonomic design for better posture and cooling.",
    discount: "33% OFF",
  },
];

const ProductSection = () => (
  <div className="w-full bg-gradient-to-br from-slate-50 via-blue-25 to-indigo-50 py-12 px-2 md:px-12">
    <h3 className="text-4xl font-black text-center mb-12 tracking-tight">
      <span className="bg-gradient-to-r from-[#181c24] via-[#25a9ff] to-[#667eea] bg-clip-text text-transparent">
        Featured Products
      </span>
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mx-2 md:mx-8">
      {products.map((product) => (
        <div
          key={product.name}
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
            <span className="absolute top-3 left-3 bg-[#25a9ff] text-white text-xs font-bold px-2 py-1 rounded">
              {product.discount}
            </span>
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
              {product.desc}
            </p>
            {/* Price and Discount */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg font-bold text-[#181c24]">{product.price}</span>
              <span className="text-xs text-red-500 line-through">{product.originalPrice}</span>
              <span className="text-xs text-[#25a9ff] font-bold">{product.discount}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
    <div className="flex justify-center mt-10">
      <button className="bg-gradient-to-r from-[#25a9ff] to-[#1e88e5] text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl hover:from-[#1e88e5] hover:to-[#1565c0] transition-all duration-300 text-base">
        View More
      </button>
    </div>
  </div>
);

export default ProductSection;