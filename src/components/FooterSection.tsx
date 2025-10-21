import { Send, Twitter, Instagram, Linkedin, Facebook } from "lucide-react";

const FooterSection = () => (
  <footer className="w-full bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#2563eb] text-white pt-24 pb-12 relative overflow-hidden min-h-[500px]">
    {/* Grain effects */}
    <div className="absolute inset-0 pointer-events-none">
      {/* Primary Noise Layer */}
      <div 
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' fill='white'/%3E%3C/svg%3E")`,
          backgroundSize: '120px 120px'
        }}
      ></div>
      
      {/* Secondary Noise Layer */}
      <div 
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 300 300' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.6' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)' fill='white'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px'
        }}
      ></div>
    </div>

    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start px-8 relative z-10">
      {/* Left Side: Logo and Description */}
      <div className="mb-12 md:mb-0 flex flex-col items-start max-w-sm">
        <span className="font-black text-4xl mb-4 block tracking-tight bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
          Auratech
        </span>
        <p className="text-blue-100 mb-8 leading-10">
          Empowering your digital journey with premium laptop solutions. 
          Find, rent, or buy the perfect device for your needs.
        </p>
      </div>

      {/* Center: Quick Links */}
      <div className="md:mx-auto ">
        <h4 className="font-bold text-lg mb-8 text-white">Quick Links</h4>
        <ul className="space-y-10 text-blue-100 text-base">
          <li className="hover:text-white transition-colors duration-200 cursor-pointer">Home</li>
          <li className="hover:text-white transition-colors duration-200 cursor-pointer">About Us</li>
          <li className="hover:text-white transition-colors duration-200 cursor-pointer">Products</li>
          <li className="hover:text-white transition-colors duration-200 cursor-pointer">Contact</li>
          <li className="hover:text-white transition-colors duration-200 cursor-pointer">Blog</li>
        </ul>
      </div>

      {/* Right: Stay in Touch Section */}
      <div className="md:max-w-xs w-full">
        <h4 className="font-bold text-xl mb-2 text-white">Stay in Touch</h4>
        <p className="text-blue-100 mb-28">
          Subscribe to our newsletter for the latest updates and exclusive offers.
        </p>

        {/* Email Input with Bottom Border */}
        <div className="flex items-center gap-2 border-b border-blue-300/50 pb-2 mb-8 group focus-within:border-white transition-all duration-300">
          <input
            type="email"
            placeholder="Enter your email"
            className="bg-transparent w-full text-white placeholder:text-blue-200/70 focus:outline-none"
          />
          <button className="p-2 bg-white rounded-full text-[#1e3a8a] hover:bg-blue-100 transition-colors duration-300">
            <Send size={16} />
          </button>
        </div>

        {/* Social Icons Row */}
        <div className="flex gap-2">
          <a href="#" className="p-2.5 bg-white rounded-full text-[#1e3a8a] hover:bg-blue-100 transition-colors duration-300">
            <Facebook size={18} />
          </a>
          <a href="#" className="p-2.5 bg-white rounded-full text-[#1e3a8a] hover:bg-blue-100 transition-colors duration-300">
            <Twitter size={18} />
          </a>
          <a href="#" className="p-2.5 bg-white rounded-full text-[#1e3a8a] hover:bg-blue-100 transition-colors duration-300">
            <Instagram size={18} />
          </a>
          <a href="#" className="p-2.5 bg-white rounded-full text-[#1e3a8a] hover:bg-blue-100 transition-colors duration-300">
            <Linkedin size={18} />
          </a>
        </div>
      </div>
    </div>

    {/* Footer Bottom */}
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-8 pt-12 mt-12 border-t border-blue-400/30 text-blue-100 text-sm relative z-10">
      <div className="flex-1 text-center md:text-left mb-4 md:mb-0">
        Auratech helps you find, rent, and buy the best laptops for every need.
      </div>
      <div className="flex flex-wrap gap-6 justify-center">
        <span>© {new Date().getFullYear()} Auratech. All rights reserved.</span>
        <a href="#" className="hover:text-white transition-colors duration-200">
          Impressum
        </a>
        <a href="#" className="hover:text-white transition-colors duration-200">
          Privacy policy
        </a>
        <a href="#" className="hover:text-white transition-colors duration-200">
          Terms of service
        </a>
      </div>
    </div>
  </footer>
);

export default FooterSection;