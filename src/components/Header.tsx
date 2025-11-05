"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Search, ShoppingCart, User } from "lucide-react";

const Header = () => {
  const [showExpanded, setShowExpanded] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeLink, setActiveLink] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show expanded navbar when scrolling up, hide when scrolling down
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowExpanded(false);
      } else {
        setShowExpanded(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { name: "Buy Laptops", href: "/buy" },
    { name: "Rent Laptops", href: "/rent" },
    { name: "About Us", href: "/about" },
  ];

  return (
    <>
      {/* Spacer to prevent content from hiding behind fixed navbar */}
    

      <header
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
      >
        <nav
          className={`bg-white/95 backdrop-blur-md shadow-lg rounded-3xl py-3 ${
            showExpanded ? "px-6" : "px-4"
          }`}
          style={{
            width: showExpanded ? "min(85vw, 1100px)" : "550px",
            maxWidth: showExpanded ? "850px" : "550px",
            minWidth: showExpanded ? "800px" : "600px",
            transition: "all 900ms cubic-bezier(0.65, 0, 0.35, 1)"
          }}
        >
          <div className="flex items-center justify-between w-full">

            {/* Left Section: Logo + Search (when expanded) */}
            <div className="flex items-center gap-4">
              {/* Logo - Always visible */}
              <Link
                href="/"
                className="flex items-center justify-center flex-shrink-0"
              >
                <Image
                  src="/Final_logo.svg"
                  alt="Auratech Logo"
                  width={50}
                  height={50}
                  className="cursor-pointer hover:scale-105 transition-transform duration-200"
                />
              </Link>

              {/* Search Box - Only visible when expanded, beside logo */}
              <div
                className="relative overflow-hidden flex-shrink-0"
                style={{
                  width: showExpanded ? "240px" : "0px",
                  transition: "width 900ms cubic-bezier(0.65, 0, 0.35, 1)"
                }}
              >
                <div
                  className="relative w-60"
                  style={{
                    opacity: showExpanded ? 1 : 0,
                    transition: "opacity 900ms cubic-bezier(0.65, 0, 0.35, 1)"
                  }}
                >
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="bg-transparent text-black rounded-none px-3 py-1 pl-8 outline-none border-0 border-b border-gray-300 focus:border-transparent transition-all duration-300 w-full placeholder-gray-500"
                  />
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-[#25a9ff]">
                    <Search size={16} />
                  </span>

                  {/* Animated border effect */}
                  <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-black transition-all duration-500 transform -translate-x-1/2 input-focus-border"></div>
                </div>
              </div>
            </div>

            {/* Right Section: Nav Links + Cart & User */}
            <div className="flex items-center gap-6">
              {/* Nav Links */}
              <div className="flex items-center gap-2">
                {navLinks.map((link, index) => (
                  <React.Fragment key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => setActiveLink(link.name)}
                      className={`px-3 py-1.5 text-gray-700 font-medium text-sm rounded-full ${
                        activeLink === link.name ? "border-2 border-black" : "border-2 border-transparent"
                      }`}
                    >
                      {link.name}
                    </Link>
                    {index < navLinks.length - 1 && (
                      <div className="h-4 w-px bg-gray-300"></div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Icons */}
              <div className="flex items-center gap-4">
                {/* Cart */}
                <button className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer">
                  <ShoppingCart size={20} className="text-[#25a9ff]" strokeWidth={2} />
                </button>

                {/* Profile Icon - Links to Login Page */}
                <Link
                  href="/auth/login"
                  className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer"
                  aria-label="Profile"
                >
                  <User size={20} className="text-[#25a9ff]" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </nav>

        <style jsx>{`
          .relative:focus-within .input-focus-border {
            width: 100%;
            height: 1px;
          }
          input:focus {
            background: transparent;
            border-bottom-color: transparent !important;
          }
        `}</style>
      </header>
    </>
  );
};

export default Header;