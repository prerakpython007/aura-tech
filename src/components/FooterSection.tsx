import { Send, Twitter, Instagram, Linkedin, Facebook, Mail, Phone, ArrowUpRight } from "lucide-react";

const FooterSection = () => (
  <footer className="w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white pt-20 pb-10 relative overflow-hidden">
    {/* Grain effects */}
    <div className="absolute inset-0 pointer-events-none">
      {/* Primary Noise Layer */}
      <div 
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' fill='white'/%3E%3C/svg%3E")`,
          backgroundSize: '120px 120px'
        }}
      ></div>
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      ></div>
    </div>

    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row justify-between items-start px-6 relative z-10 gap-12">
      {/* Left Side: Logo and Description */}
      <div className="flex flex-col items-start max-w-xs">
        {/* Logo Image */}
        <div className="mb-4">
          <img 
            src="/Final_logo.svg" 
            alt="Auratech Logo" 
            className="h-12 w-auto"
          />
        </div>
        <p className="text-gray-300 mb-6 leading-relaxed text-base">
          Empowering your digital journey with premium laptop solutions. 
          Find, rent, or buy the perfect device for your needs.
        </p>
        
        {/* Contact Info */}
        <div className="space-y-2 text-gray-400 text-sm">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span className="text-sm">info@auratechservices.in</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span className="text-sm">+91 99679 17846</span>
          </div>
        </div>
      </div>

      {/* Center: Links Sections */}
      <div className="flex gap-12 mx-auto lg:mx-0">
        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-base mb-6 text-white border-l-3 border-blue-500 pl-2">Quick Links</h4>
          <ul className="space-y-4 text-gray-300 text-sm">
            <li className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400">
              <span className="group-hover:translate-x-1 transition-transform duration-300">Home</span>
              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
            </li>
            <li className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400">
              <span className="group-hover:translate-x-1 transition-transform duration-300">About Us</span>
              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
            </li>
            <li className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400">
              <span className="group-hover:translate-x-1 transition-transform duration-300">Products</span>
              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
            </li>
            <li className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400">
              <span className="group-hover:translate-x-1 transition-transform duration-300">Contact</span>
              <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
            </li>
          </ul>
        </div>

        {/* Important Links */}
        <div>
           <h4 className="font-bold text-base mb-6 text-white border-l-3 border-blue-500 pl-2">Important</h4>
  <ul className="space-y-4 text-gray-300 text-sm">
    <li>
      <a 
        href="./terms&service" 
        className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400"
      >
        <span className="group-hover:translate-x-1 transition-transform duration-300">Terms & Conditions</span>
        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
      </a>
    </li>
    <li>
      <a 
        href="/privacy-policy" 
        className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400"
      >
        <span className="group-hover:translate-x-1 transition-transform duration-300">Privacy Policy</span>
        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
      </a>
    </li>
    <li>
      <a 
        href="/returns-exchange" 
        className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400"
      >
        <span className="group-hover:translate-x-1 transition-transform duration-300">Returns & Exchange</span>
        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
      </a>
    </li>
    <li>
      <a 
        href="/shipping-policy" 
        className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400"
      >
        <span className="group-hover:translate-x-1 transition-transform duration-300">Shipping Policy</span>
        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
      </a>
    </li>
  </ul>
        </div>
      </div>

      {/* Right: Enhanced Stay in Touch Section */}
      <div className="w-full lg:max-w-sm">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="text-blue-400">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-lg text-white">Stay in Touch</h4>
              <p className="text-gray-400 text-xs">Get exclusive updates and offers</p>
            </div>
          </div>

          <p className="text-gray-300 mb-4 leading-relaxed text-sm">
            Subscribe for latest product launches, special deals, and tech insights.
          </p>

          {/* Enhanced Email Input */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex-1 relative">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
              />
            </div>
            <button className="px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg shadow-md hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm">
              <Send size={16} />
              Join
            </button>
          </div>

          {/* Enhanced Social Icons */}
          <div className="border-t border-gray-700 pt-4">
            <p className="text-gray-400 text-xs mb-3">Follow us on social media</p>
            <div className="flex gap-2">
              <a href="#" className="p-2 bg-gray-700 rounded-lg text-gray-400 hover:bg-blue-500 hover:text-white hover:scale-110 transition-all duration-300 group">
                <Facebook size={16} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a href="#" className="p-2 bg-gray-700 rounded-lg text-gray-400 hover:bg-blue-400 hover:text-white hover:scale-110 transition-all duration-300 group">
                <Twitter size={16} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a href="#" className="p-2 bg-gray-700 rounded-lg text-gray-400 hover:bg-pink-500 hover:text-white hover:scale-110 transition-all duration-300 group">
                <Instagram size={16} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
              <a href="#" className="p-2 bg-gray-700 rounded-lg text-gray-400 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all duration-300 group">
                <Linkedin size={16} className="group-hover:scale-110 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Footer Bottom */}
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6 pt-8 mt-8 border-t border-gray-700 text-gray-400 text-xs relative z-10">
      <div className="text-center md:text-left mb-3 md:mb-0">
        Auratech helps you find, rent, and buy the best laptops for every need.
      </div>
      <div className="flex justify-center">
        <span>© {new Date().getFullYear()} Auratech. All rights reserved.</span>
      </div>
    </div>
  </footer>
);

export default FooterSection;