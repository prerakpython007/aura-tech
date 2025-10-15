import Image from "next/image";

const products = [
  {
    name: "Smart Watch Pro",
    image: "/products/smartwatch.jpg",
    price: "$129",
    desc: "Track your health and stay connected with style.",
  },
  {
    name: "Wireless Earbuds",
    image: "/products/earbuds.jpg",
    price: "$59",
    desc: "Crystal clear sound and all-day comfort.",
  },
  {
    name: "Home Assistant",
    image: "/products/home-assistant.jpg",
    price: "$89",
    desc: "Control your smart home with a single device.",
  },
  {
    name: "Portable Charger",
    image: "/products/charger.jpg",
    price: "$39",
    desc: "Fast charging on the go for all your devices.",
  },
];

const ProductSection = () => (
  <div className="max-w-6xl mx-auto py-12">
    <h3 className="text-3xl font-bold text-center text-purple-700 mb-10">
      Featured Products
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
      {products.map((product) => (
        <div
          key={product.name}
          className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={120}
            height={120}
            className="mb-4 rounded-xl"
          />
          <h4 className="text-lg font-semibold text-gray-800 mb-2">
            {product.name}
          </h4>
          <p className="text-sm text-gray-600 mb-2">{product.desc}</p>
          <span className="text-xl font-bold text-purple-600 mb-4">
            {product.price}
          </span>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition">
            Buy Now
          </button>
        </div>
      ))}
    </div>
  </div>
);

export default ProductSection;
