"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Search, ShoppingCart, User, Heart, LogIn, Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const MobileHeader = () => {
  const { user } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");

  // Lock body scroll when menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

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

  return (
    <>
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-[280px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Add top padding to prevent content from hiding behind mobile header */}
        <div className="pt-20">
          {/* Search at top */}
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onClick={handleSearchClick}
                onChange={handleSearchChange}
                className="w-full bg-gray-100 text-black rounded-lg px-4 py-3 pl-10 outline-none border-0 focus:ring-2 focus:ring-[#2053db] transition-all"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#25a9ff]">
                <Search size={18} />
              </span>
            </div>
          </div>

          {/* Sidebar Navigation Links */}
          <div className="flex flex-col p-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => {
                setActiveLink(link.name);
                setMobileMenuOpen(false);
              }}
              className={`px-4 py-3 text-black font-medium text-base rounded-lg transition-all ${
                activeLink === link.name
                  ? "bg-[#2053db] text-white"
                  : "hover:bg-gray-100"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Favorites Link */}
        <div className="p-4">
          <Link
            href="/favorites"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition"
          >
            <Heart size={20} className="text-red-500" strokeWidth={2} />
            <span className="text-sm font-medium text-gray-700">My Favorites</span>
          </Link>
        </div>

        {/* User Info in Sidebar */}
        {user && (
          <div className="p-4 border-t border-gray-200">
            <Link
              href="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition"
            >
              <User size={20} className="text-[#2053db]" />
              <span className="text-sm font-medium text-gray-700">My Profile</span>
            </Link>
          </div>
        )}

        {/* Logo at bottom left */}
        <div className="absolute bottom-6 left-6">
          <Image
            src="/Final_logo.svg"
            alt="Auratech Logo"
            width={50}
            height={50}
          />
        </div>
        </div>
      </div>

      {/* Mobile Header Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full lg:hidden bg-white shadow-md">
        <div className="flex items-center justify-between px-4 py-3">

          {/* Left: Hamburger/Cross Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <div className="relative w-6 h-6 flex items-center justify-center">
              <span className={`absolute h-0.5 w-6 bg-gray-700 transition-all duration-300 ${
                mobileMenuOpen ? 'rotate-45' : '-translate-y-2'
              }`}></span>
              <span className={`absolute h-0.5 w-6 bg-gray-700 transition-all duration-300 ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}></span>
              <span className={`absolute h-0.5 w-6 bg-gray-700 transition-all duration-300 ${
                mobileMenuOpen ? '-rotate-45' : 'translate-y-2'
              }`}></span>
            </div>
          </button>

          {/* Right: Icons */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <Link
              href="/cart"
              className="p-2 hover:bg-gray-100 rounded-lg transition cursor-pointer relative"
              aria-label="Cart"
            >
              <ShoppingCart size={20} className="text-black" strokeWidth={2} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#2053db] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {/* Profile/Login Icon */}
            <Link
              href={user ? "/profile" : "/auth/login"}
              className="p-2 hover:bg-gray-100 rounded-lg transition cursor-pointer relative"
              aria-label={user ? "Profile" : "Login"}
            >
              {user ? (
                <>
                  <User size={20} className="text-[#2053db]" strokeWidth={2} />
                  <div className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full"></div>
                </>
              ) : (
                <LogIn size={20} className="text-[#25a9ff]" strokeWidth={2} />
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-16 lg:hidden"></div>
    </>
  );
};

export default MobileHeader;
