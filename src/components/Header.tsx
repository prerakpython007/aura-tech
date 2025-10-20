"use client";
import Image from "next/image";
import React, { useState } from "react";
import { createPortal } from "react-dom";

const Header = () => {
  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({ email: "", password: "" });

  // Prevent body scroll when modal is open
  React.useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showModal]);

  // Google login handler (stub, replace with your logic)
  const handleGoogleLogin = () => {
    alert("Google login clicked");
  };

  // Modal component
  const Modal = () => {
    if (typeof document === "undefined") return null;
    
    return createPortal(
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl flex flex-col md:flex-row overflow-hidden mx-4">
          {/* Left: Info & Illustration */}
          <div className="bg-[#181c24] flex-1 flex flex-col justify-center items-center p-8 min-w-[260px]">
            <h2 className="text-2xl font-bold mb-2 text-center">
              <span className="text-[#25a9ff]">Login to Aura</span>
              <span className="text-white">tech</span>
            </h2>
            <p className="text-white text-base mb-8 text-center">
              {mode === "login"
                ? "Get access to your Orders, Wishlist and Recommendations"
                : "Sign up with your email to get started"}
            </p>
            <div className="mt-auto mb-4">
              <Image
                src={mode === "login" ? "/2.png" : "/2.png"}
                alt={mode === "login" ? "Login" : "Signup"}
                width={220}
                height={140}
                className="rounded-xl"
              />
            </div>
          </div>
          {/* Right: Form */}
          <div className="flex-1 bg-white p-8 flex flex-col justify-center relative">
            <button
              className="absolute top-4 right-4 text-[#25a9ff] hover:text-[#232a36] text-2xl cursor-pointer"
              onClick={() => setShowModal(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <form
              className="flex flex-col gap-6"
              onSubmit={e => {
                e.preventDefault();
                alert(`${mode === "login" ? "Login" : "Signup"}: ${form.email}`);
              }}
            >
              {/* Email Field with Focus Effect */}
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="bg-transparent text-gray-700 rounded-none px-1 py-3 outline-none border-0 border-b border-gray-300 focus:border-transparent transition-all duration-300 w-full placeholder-gray-500"
                  required
                />
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-black transition-all duration-500 transform -translate-x-1/2 email-focus-border"></div>
              </div>
              
              {/* Password Field with Focus Effect */}
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="bg-transparent text-gray-700 rounded-none px-1 py-3 outline-none border-0 border-b border-gray-300 focus:border-transparent transition-all duration-300 w-full placeholder-gray-500"
                  required
                />
                <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-black transition-all duration-500 transform -translate-x-1/2 password-focus-border"></div>
              </div>
              
              <button
                type="submit"
                className="w-full py-3 bg-[#25a9ff] text-white font-bold rounded-md mt-2 hover:bg-[#2196f3] transition cursor-pointer"
              >
                {mode === "login" ? "Login" : "Sign Up"}
              </button>
            </form>
            <div className="mt-6 flex flex-col items-center gap-2">
              <span className="text-gray-500 text-sm">or</span>
              <button
                onClick={handleGoogleLogin}
                className="w-full py-3 bg-[#232a36] text-[#25a9ff] font-semibold rounded-md hover:bg-[#181c24] transition flex items-center justify-center gap-2 border border-[#25a9ff] cursor-pointer"
              >
                <svg width="20" height="20" viewBox="0 0 48 48"><g><path fill="#FFC107" d="M43.6 20.5h-1.9V20H24v8h11.2c-1.6 4.3-5.7 7-11.2 7-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l6-6C35.4 5.5 30.1 3 24 3 12.9 3 4 11.9 4 23s8.9 20 20 20c11 0 19.9-8.9 19.9-20 0-1.3-.1-2.7-.3-4z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16.1 18.9 13 24 13c3.1 0 5.9 1.2 8 3l6-6C35.4 5.5 30.1 3 24 3 15.6 3 8.1 8.6 6.3 14.7z"/><path fill="#4CAF50" d="M24 43c6.1 0 11.4-2.3 15.3-6.1l-7.1-5.8C29.7 32.7 27 34 24 34c-5.5 0-9.6-3.7-11.2-7.1l-6.6 5.1C8.1 39.4 15.6 43 24 43z"/><path fill="#1976D2" d="M43.6 20.5h-1.9V20H24v8h11.2c-0.7 1.8-2 3.4-3.6 4.6l7.1 5.8c2.1-1.9 3.7-4.5 4.6-7.4z"/></g></svg>
                Continue with Google
              </button>
            </div>
            <div className="mt-8 text-center">
              {mode === "login" ? (
                <span className="text-[#25a9ff] text-sm cursor-pointer hover:underline" onClick={() => setMode("signup")}>
                  New to Auratech? Create an account
                </span>
              ) : (
                <span className="text-[#25a9ff] text-sm cursor-pointer hover:underline" onClick={() => setMode("login")}>
                  Existing User? Log in
                </span>
              )}
            </div>
            <div className="mt-4 text-xs text-gray-500 text-center">
              By continuing, you agree to Auratech's <a href="#" className="text-[#25a9ff] underline cursor-pointer">Terms of Use</a> and <a href="#" className="text-[#25a9ff] underline cursor-pointer">Privacy Policy</a>.
            </div>
          </div>
        </div>
      </div>,
      document.body
    );
  };

  return (
    <header className="w-full bg-transparent backdrop-blur-md sticky top-0 z-50 border-b border-gray-200/20">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-3">
        {/* Logo */}
        <div className="flex items-center justify-center h-[66px]">
          <Image 
            src="/Final_logo.svg" 
            alt="Auratech Logo" 
            width={66} 
            height={66} 
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          />
        </div>
        
        {/* Search Box - Updated with improved styling */}
        <div className="flex items-center w-full max-w-md mx-8">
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
        <div className="flex items-center gap-6">
          {/* Cart */}
          <button className="p-2 rounded-full hover:bg-white/10 transition cursor-pointer">
            <svg width="22" height="22" fill="none" stroke="#25a9ff" strokeWidth="2">
              <path d="M6 6h15l-1.5 9h-13z"/>
              <circle cx="9" cy="20" r="1"/>
              <circle cx="18" cy="20" r="1"/>
            </svg>
          </button>
          
          {/* Profile Icon */}
          <button
            className="p-2 rounded-full hover:bg-white/10 transition cursor-pointer"
            onClick={() => setShowModal(true)}
            aria-label="Profile"
          >
            <svg width="22" height="22" fill="none" stroke="#25a9ff" strokeWidth="2">
              <circle cx="11" cy="8" r="4"/>
              <path d="M4 20v-2a7 7 0 0 1 14 0v2"/>
            </svg>
          </button>
        </div>
      </nav>

      {/* Render modal using portal */}
      {showModal && <Modal />}

      <style jsx>{`
        .relative:focus-within .input-focus-border {
          width: 100%;
          height: 1px;
        }
        input:focus {
          background: transparent;
          border-bottom-color: transparent !important;
        }
        /* Focus effects for email and password fields */
        .relative:focus-within .email-focus-border,
        .relative:focus-within .password-focus-border {
          width: 100%;
          height: 1px;
        }
      `}</style>
    </header>
  );
};

export default Header;