"use client";
import Image from "next/image";

const AboutUs = () => (
  <section className="w-full bg-gradient-to-br from-slate-50 via-blue-25 to-indigo-50 py-20 relative overflow-hidden">
    {/* Trust Badges Marquee */}
    <div className="w-full bg-[#006989] py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(8)].map((_, repeatIdx) => (
          <div key={repeatIdx} className="flex items-center px-12">
            <span className="text-[#eaebed] font-semibold text-sm tracking-wide">
              PREMIUM BRANDS &nbsp;&nbsp;&nbsp;&nbsp; SAME DAY DELIVERY &nbsp;&nbsp;&nbsp;&nbsp; EXPERT SUPPORT &nbsp;&nbsp;&nbsp;&nbsp; BEST PRICE &nbsp;&nbsp;&nbsp;&nbsp; QUALITY ASSURED &nbsp;&nbsp;&nbsp;&nbsp; FLEXIBLE RENTAL
            </span>
          </div>
        ))}
      </div>
      <style jsx>{`
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>

    {/* Background Elements */}
    <div className="absolute inset-0 pointer-events-none z-0">
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-gradient-to-r from-blue-500/5 to-cyan-500/3 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-to-l from-indigo-500/5 to-purple-500/3 rounded-full blur-3xl"></div>
    </div>

    <div className="relative z-10 max-w-6xl mx-auto px-6 mt-12">
      {/* Main Heading */}
      <div className="text-center mb-16">
        <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Premium Laptops,
          <span className="block bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Your Way
          </span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Buy or rent the finest quality laptops at unbeatable prices. 
          Experience top-tier performance without breaking the bank.
        </p>
      </div>

      {/* 2x2 Image Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="space-y-8">
          {/* Image 1 */}
          <div className="bg-white p-6 shadow-lg border border-gray-200">
            <div className="relative w-full h-64 mb-4">
              <Image
                src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Modern Laptop"
                fill
                className="object-cover"
              />
            </div>
            <div className="bg-blue-50 p-4 border border-blue-200">
              <h3 className="text-xl font-bold text-gray-900 mb-2">High-Performance Machines</h3>
              <p className="text-gray-600">Latest generation processors, powerful graphics cards, and lightning-fast SSDs for seamless performance in gaming, programming, and content creation.</p>
            </div>
          </div>

          {/* Image 2 */}
          <div className="bg-white p-6 shadow-lg border border-gray-200 mt-12">
            <div className="relative w-full h-64 mb-4">
              <Image
                src="https://images.unsplash.com/photo-1587614382346-4ec70e388b28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Business Laptop"
                fill
                className="object-cover"
              />
            </div>
            <div className="bg-green-50 p-4 border border-green-200">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Professional Workstations</h3>
              <p className="text-gray-600">Enterprise-grade laptops with enhanced security features, long battery life, and reliable performance for business professionals and remote workers.</p>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Image 3 */}
          <div className="bg-white p-6 shadow-lg border border-gray-200 mt-8">
            <div className="relative w-full h-64 mb-4">
              <Image
                src="https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Ultrabook"
                fill
                className="object-cover"
              />
            </div>
            <div className="bg-purple-50 p-4 border border-purple-200">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Sleek & Portable</h3>
              <p className="text-gray-600">Lightweight ultrabooks with stunning displays, all-day battery life, and premium build quality perfect for students and mobile professionals.</p>
            </div>
          </div>

          {/* Image 4 */}
          <div className="bg-white p-6 shadow-lg border border-gray-200">
            <div className="relative w-full h-64 mb-4">
              <Image
                src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Gaming Laptop"
                fill
                className="object-cover"
              />
            </div>
            <div className="bg-orange-50 p-4 border border-orange-200">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Gaming & Creative Power</h3>
              <p className="text-gray-600">High-refresh rate displays, dedicated graphics cards, and advanced cooling systems for immersive gaming experiences and professional creative work.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Width Center Image */}
      <div className="mb-20">
        <div className="relative w-full h-96 overflow-hidden shadow-lg">
          <Image
            src="https://images.unsplash.com/photo-1525547719578-0b625528c7e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2000&q=80"
            alt="Laptop Workspace"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Text Section with Side Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Left Text */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose <span className="text-blue-600">AuraTech</span>?
          </h2>
          <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
            <p>
              At AuraTech, we're revolutionizing the way people access premium technology. We understand that everyone has different needs and budgets, which is why we offer both flexible rental plans and outright purchase options. Our mission is to make high-quality laptops accessible to students, professionals, gamers, and creatives alike.
            </p>
            <p>
              We carefully curate our collection from top brands including Dell, HP, ASUS, Lenovo, Apple, and MSI. Each device undergoes rigorous quality checks to ensure you receive only the best. Whether you need a laptop for a short-term project, want to try before you buy, or are ready to make a long-term investment, we have the perfect solution.
            </p>
            <p>
              Our commitment extends beyond just selling laptops. We provide comprehensive support, warranty services, and expert guidance to help you choose the right device. With same-day delivery in most areas and flexible payment options, we're making premium technology more accessible than ever before.
            </p>
          </div>
        </div>

        {/* Right Side Features */}
        <div className="bg-white p-8 shadow-lg border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">What We Offer</h3>
          <div className="space-y-4">
            <div>
              <div className="font-semibold text-gray-900 mb-1">Flexible Purchase & Rental</div>
              <div className="text-sm text-gray-600">Buy outright or rent with weekly/monthly plans. Upgrade anytime with our flexible terms.</div>
            </div>
            
            <div>
              <div className="font-semibold text-gray-900 mb-1">Premium Quality Assurance</div>
              <div className="text-sm text-gray-600">Every laptop is thoroughly tested and comes with warranty protection for peace of mind.</div>
            </div>
            
            <div>
              <div className="font-semibold text-gray-900 mb-1">Rapid Delivery Service</div>
              <div className="text-sm text-gray-600">Same-day delivery available in most areas. Get your laptop when you need it.</div>
            </div>
            
            <div>
              <div className="font-semibold text-gray-900 mb-1">Expert Technical Support</div>
              <div className="text-sm text-gray-600">24/7 customer service and technical support to help you with any issues.</div>
            </div>

            <div>
              <div className="font-semibold text-gray-900 mb-1">Best Price Guarantee</div>
              <div className="text-sm text-gray-600">We match any competitor's price to ensure you get the best deal available.</div>
            </div>

            <div>
              <div className="font-semibold text-gray-900 mb-1">Easy Upgrade Options</div>
              <div className="text-sm text-gray-600">Upgrade your rental device or trade in your purchased laptop for newer models.</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AboutUs;