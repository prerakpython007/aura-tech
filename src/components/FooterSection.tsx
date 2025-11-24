"use client";
import { useState } from "react";
import { Send, Mail, Phone, ArrowUpRight, Facebook, Twitter, Instagram, Linkedin, CheckCircle, X } from "lucide-react";

const FooterSection = () => {
  const [email, setEmail] = useState("");
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setShowToast(true);
      setEmail("");
      document.body.style.overflow = 'hidden';
    }
  };

  const closeToast = () => {
    setShowToast(false);
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      {/* Toast Notification with Backdrop */}
      {showToast && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300"
            onClick={closeToast}
            style={{
              animation: 'fadeIn 0.3s ease-out'
            }}
          />

          <div
            className="fixed top-1/2 left-1/2 z-50 w-[90%] max-w-lg"
            style={{
              animation: 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="bg-gradient-to-br from-gray-100 to-white rounded-2xl md:rounded-3xl shadow-2xl p-6 md:p-8 relative overflow-hidden border border-gray-200">
              <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
                <svg className="w-full h-full" viewBox="0 0 200 100" fill="none" preserveAspectRatio="xMidYMid slice">
                  <defs>
                    <linearGradient id="arrowGradient2" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
                      <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.3 }} />
                      <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.5 }} />
                    </linearGradient>
                  </defs>
                  <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#arrowGradient2)" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-30 -mr-16 -mt-16" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#5578d8] rounded-full blur-2xl opacity-20 -ml-12 -mb-12" />

              <button
                onClick={closeToast}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-white rounded-full z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10 text-center">
                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                  Successfully Subscribed!
                </h3>

                <p className="text-sm md:text-base text-gray-600 mb-4 md:mb-6 leading-relaxed">
                  Thank you for subscribing! You'll receive our latest updates, exclusive offers, and tech insights directly to your inbox.
                </p>

                <button
                  onClick={closeToast}
                  className="px-5 md:px-6 py-2.5 md:py-3 bg-gradient-to-r from-[#5578d8] to-[#4568c8] text-white font-semibold text-sm md:text-base rounded-xl shadow-md hover:from-[#4568c8] hover:to-[#3558b8] hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Got it!
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes popIn {
          0% {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 0;
          }
          100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
        }
      `}</style>

      <footer className="w-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white pt-12 md:pt-20 pb-6 md:pb-10 relative overflow-hidden">
        {/* Grain effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.95' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' fill='white'/%3E%3C/svg%3E")`,
              backgroundSize: '120px 120px'
            }}
          ></div>

          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}
          ></div>
        </div>

        <div className="w-full mx-auto flex flex-col lg:flex-row justify-between items-start px-4 md:px-6 lg:px-12 relative z-10 gap-8 md:gap-12">
          {/* Left Side: Logo and Description - ONLY LOGO CENTERED ON MOBILE */}
          <div className="w-full flex flex-col items-center lg:items-start lg:max-w-xs">
            {/* Logo Image - Centered only on mobile */}
            <div className="mb-6 md:mb-8 flex justify-center lg:justify-start w-full">
              <img
                src="/Final_logo.svg"
                alt="Auratech Logo"
                className="h-20 md:h-28 lg:h-32 w-auto"
              />
            </div>

            {/* Description - Keep original alignment (left aligned) */}
            <p className="text-gray-300 mb-6 leading-relaxed text-base lg:text-left">
              Empowering your digital journey with premium laptop solutions.
              Find, rent, or buy the perfect device for your needs.
            </p>

            {/* Contact Info - Keep original alignment (left aligned) */}
            <div className="space-y-2 text-gray-400 text-sm w-full">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">info@auratechservices.in</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+91 83698 81746</span>
              </div>
            </div>
          </div>

          {/* Center: Stay in Touch Section - Keep original alignment */}
          <div className="w-full lg:max-w-md flex-1 lg:mx-12">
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
              Subscribe to our newsletter for the latest product launches, special deals, tech insights,
              and exclusive offers. Be the first to know about new arrivals, seasonal discounts, and expert tips
              to help you make the most of your tech investments.
            </p>

            {/* Email Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <div className="flex-1 relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-sm"
                />
              </div>
              <button type="submit" className="px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg shadow-md hover:from-blue-600 hover:to-blue-700 hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2 text-sm">
                <Send size={16} />
                Join
              </button>
            </form>
          </div>

          {/* Right: Links Sections and Social Media - Keep original alignment */}
          <div className="flex flex-col gap-8 w-full lg:w-auto">
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 md:gap-28">
              {/* Quick Links */}
              <div>
                <h4 className="font-bold text-sm md:text-base mb-4 md:mb-6 text-white border-l-3 border-blue-500 pl-2">Quick Links</h4>
                <ul className="space-y-4 text-gray-300 text-sm">
                  <li>
                    <a
                      href="/"
                      className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400"
                    >
                      <span className="group-hover:translate-x-1 transition-transform duration-300">Home</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400"
                    >
                      <span className="group-hover:translate-x-1 transition-transform duration-300">About Us</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="/laptops"
                      className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400"
                    >
                      <span className="group-hover:translate-x-1 transition-transform duration-300">Products</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact"
                      className="group flex items-center gap-1 cursor-pointer transition-all duration-300 hover:text-blue-400"
                    >
                      <span className="group-hover:translate-x-1 transition-transform duration-300">Contact</span>
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-300" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Important Links */}
              <div>
                <h4 className="font-bold text-sm md:text-base mb-4 md:mb-6 text-white border-l-3 border-blue-500 pl-2">Important</h4>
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

            {/* Social Media Icons */}
            <div className="flex justify-start">
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-500 hover:text-white hover:scale-110 transition-all duration-300"
                >
                  <Facebook size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-400 hover:text-white hover:scale-110 transition-all duration-300"
                >
                  <Twitter size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:bg-pink-500 hover:text-white hover:scale-110 transition-all duration-300"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white hover:scale-110 transition-all duration-300"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="w-full mx-auto px-4 md:px-6 lg:px-12 pt-6 md:pt-8 mt-6 md:mt-8 border-t border-gray-700 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center mb-4 md:mb-6">
            <div className="relative mb-4 md:mb-0">
              <div
                className="absolute inset-0 opacity-20 blur-sm"
                style={{
                  backgroundImage: `radial-gradient(circle, rgba(59, 130, 246, 0.5) 1px, transparent 1px)`,
                  backgroundSize: '15px 15px'
                }}
              ></div>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-xs">
            <div className="text-center md:text-left mb-3 md:mb-0">
              Auratech helps you find, rent, and buy the best laptops for every need.
            </div>
            <div className="flex justify-center">
              <span>© {new Date().getFullYear()} Auratech. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterSection;