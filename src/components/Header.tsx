"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Search, ShoppingCart, User, Heart, LogIn } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

const Header = () => {
  const { user } = useAuth();
  const pathname = usePathname();
  const [showExpanded, setShowExpanded] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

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

  // Set active link based on current pathname
  useEffect(() => {
    const currentLink = navLinks.find(link => link.href === pathname);
    if (currentLink) {
      setActiveLink(currentLink.name);
    } else {
      setActiveLink(null);
    }
  }, [pathname]);

  // Load cart count
  useEffect(() => {
    const updateCartCount = () => {
      try {
        const cartData = localStorage.getItem("cart");
        if (cartData) {
          const cart = JSON.parse(cartData);
          const totalItems = cart.reduce((sum: number, item: any) => sum + item.quantity, 0);
          setCartCount(totalItems);
        } else {
          setCartCount(0);
        }
      } catch (error) {
        console.error("Error loading cart count:", error);
        setCartCount(0);
      }
    };

    // Initial load
    updateCartCount();

    // Listen for storage changes
    window.addEventListener("storage", updateCartCount);

    // Custom event for cart updates
    const handleCartUpdate = () => updateCartCount();
    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("storage", updateCartCount);
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, []);

  const navLinks = [
    { name: "Laptops", href: "/buy" },
    { name: "Iphones", href: "/rent" },
    { name: "About Us", href: "/about" },
    { name: "Contact Us", href: "/contact" },
  ];

  // Handle search field click - scroll to products
  const handleSearchClick = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handle search input change - filter products
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    // Dispatch custom event to filter products
    window.dispatchEvent(new CustomEvent('searchProducts', {
      detail: { query }
    }));
  };

  const handleLinkClick = (linkName: string) => {
    setActiveLink(linkName);
  };

  return (
    <>
      {/* Spacer to prevent content from hiding behind fixed navbar */}

      <header
        className="fixed top-2 md:top-4 left-1/2 -translate-x-1/2 z-50 w-full px-2 md:px-0 hidden lg:block"
      >
        <nav
          className={`bg-white border-2 border-black backdrop-blur-md rounded-full py-1 mx-auto ${
            showExpanded ? "px-3 md:px-6" : "px-2 md:px-4"
          }`}
          style={{
            width: showExpanded ? "min(95vw, 1100px)" : "min(90vw, 550px)",
            maxWidth: showExpanded ? "990px" : "550px",
            minWidth: showExpanded ? "1000px" : "700px",
            transition: "all 900ms cubic-bezier(0.65, 0, 0.35, 1)"
          }}
        >
          <div className="flex items-center justify-between w-full">

            {/* Left Section: Logo + Search (when expanded) */}
            <div className="flex items-center gap-2 md:gap-4">
              {/* Logo - Always visible */}
              <Link
                href="/"
                className="flex items-center justify-center flex-shrink-0"
                onClick={() => setActiveLink(null)}
              >
                <Image
                  src="/Final_logo.svg"
                  alt="Auratech Logo"
                  width={40}
                  height={40}
                  className="cursor-pointer hover:scale-105 transition-transform duration-200 md:w-[50px] md:h-[50px]"
                />
              </Link>

              {/* Search Box - Only visible when expanded, beside logo, hidden on mobile */}
              <div
                className="relative overflow-hidden flex-shrink-0 hidden md:block"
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
                    value={searchQuery}
                    onClick={handleSearchClick}
                    onChange={handleSearchChange}
                    className="bg-transparent text-black rounded-none px-3 py-1 pl-8 outline-none border-0 border-b border-gray-300 focus:border-[#2053db] transition-all duration-300 w-full placeholder-gray-400"
                  />
                  <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-[#25a9ff]">
                    <Search size={16} />
                  </span>
                </div>
              </div>
            </div>

            {/* Right Section: Nav Links + Cart & User */}
            <div className="flex items-center gap-2 md:gap-6">
              {/* Nav Links - Hidden on mobile */}
              <div className="hidden lg:flex items-center gap-2">
                {navLinks.map((link, index) => (
                  <React.Fragment key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => handleLinkClick(link.name)}
                      className={`px-3 py-1.5 text-black font-medium text-sm rounded-full transition-all duration-300 ${
                        activeLink === link.name 
                          ? "border-2 border-black bg-gray-100 shadow-sm" 
                          : "border-2 border-transparent hover:border-gray-300 hover:bg-black  hover:text-white"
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
              <div className="flex items-center rounded-full bg-gray-100 px-1 md:px-2 gap-1 md:gap-4">
                {/* Favorites */}
                <Link
                  href="/favorites"
                  className="p-1.5 md:p-2 rounded-full hover:bg-gray-200 transition-all duration-300 cursor-pointer group relative"
                  aria-label="Favorites"
                >
                  <Heart 
                    size={18} 
                    className="text-red-500 md:w-5 md:h-5 group-hover:scale-110 transition-transform duration-300" 
                    strokeWidth={2} 
                  />
                </Link>

                {/* Cart */}
                <Link
                  href="/cart"
                  className="p-1.5 md:p-2 rounded-full hover:bg-gray-200 transition-all duration-300 cursor-pointer relative group"
                  aria-label="Cart"
                >
                  <ShoppingCart 
                    size={18} 
                    className="text-black md:w-5 md:h-5 group-hover:scale-110 transition-transform duration-300" 
                    strokeWidth={2} 
                  />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-[#2053db] text-white text-xs font-bold rounded-full w-4 h-4 md:w-5 md:h-5 flex items-center justify-center border-2 border-white group-hover:scale-110 transition-transform duration-300">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </Link>

                {/* Profile/Login Icon - Dynamic based on auth */}
                <Link
                  href={user ? "/profile" : "/auth/login"}
                  className="p-1.5 md:p-2 rounded-full hover:bg-gray-200 transition-all duration-300 cursor-pointer relative group"
                  aria-label={user ? "Profile" : "Login"}
                >
                  {user ? (
                    <>
                      <User 
                        size={18} 
                        className="text-[#2053db] md:w-5 md:h-5 group-hover:scale-110 transition-transform duration-300" 
                        strokeWidth={2} 
                      />
                      <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full group-hover:scale-110 transition-transform duration-300"></div>
                    </>
                  ) : (
                    <LogIn 
                      size={18} 
                      className="text-[#25a9ff] md:w-5 md:h-5 group-hover:scale-110 transition-transform duration-300" 
                      strokeWidth={2} 
                    />
                  )}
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
        `}</style>
      </header>
    </>
  );
};

export default Header;