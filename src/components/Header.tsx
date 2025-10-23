"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <header className="w-full bg-white backdrop-blur-md sticky top-0 z-50 border-b border-gray-200/20">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-2">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center h-[50px]">
          <Image 
            src="/Final_logo.svg" 
            alt="Auratech Logo" 
            width={50} 
            height={50} 
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          />
        </Link>
        
        {/* Search Box */}
        <div className="flex items-center w-full max-w-md mx-6">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent text-black rounded-none px-3 py-1 pl-8 outline-none border-0 border-b border-gray-300 focus:border-transparent transition-all duration-300 w-full placeholder-gray-500"
            />
            <span className="absolute left-2 top-1/2 transform -translate-y-1/2 text-[#25a9ff]">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="7" cy="7" r="6"/>
                <path d="M14 14l-3-3"/>
              </svg>
            </span>
            
            {/* Animated border effect */}
            <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-black transition-all duration-500 transform -translate-x-1/2 input-focus-border"></div>
          </div>
        </div>
        
        {/* Cart & User */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <button className="p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer">
            <svg width="20" height="20" fill="none" stroke="#25a9ff" strokeWidth="2">
              <path d="M6 6h15l-1.5 9h-13z"/>
              <circle cx="9" cy="20" r="1"/>
              <circle cx="18" cy="20" r="1"/>
            </svg>
          </button>
          
          {/* Profile Icon - Links to Login Page */}
          <Link
            href="/auth/login"
            className="p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer"
            aria-label="Profile"
          >
            <svg width="20" height="20" fill="none" stroke="#25a9ff" strokeWidth="2">
              <circle cx="11" cy="8" r="3"/>
              <path d="M4 20v-2a7 7 0 0 1 14 0v2"/>
            </svg>
          </Link>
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
  );
};

export default Header;