"use client";
import Image from "next/image";
import React, { useState } from "react";

const Header = () => {
  const [showModal, setShowModal] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [form, setForm] = useState({ email: "", password: "" });

  // Google login handler (stub, replace with your logic)
  const handleGoogleLogin = () => {
    alert("Google login clicked");
  };

  return (
    <header className="w-full bg-gradient-to-r from-[#181c24] to-[#232a36] sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-3">
        {/* Logo - CURSOR POINTER ADDED */}
        <div className="flex items-center justify-center h-[66px]">
          <Image 
            src="/Final_logo.svg" 
            alt="Auratech Logo" 
            width={66} 
            height={66} 
            className="cursor-pointer hover:scale-105 transition-transform duration-200"
          />
        </div>
        {/* Search Box (white inside) */}
        <div className="flex items-center w-full max-w-md mx-8">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products..."
              className="bg-white text-[#232a36] rounded-lg px-4 py-2 pl-10 outline-none border border-transparent focus:border-[#25a9ff] transition w-full"
            />
            <span className="absolute left-3 top-2.5 text-[#25a9ff]">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="8" cy="8" r="7"/>
                <path d="M16 16l-4-4"/>
              </svg>
            </span>
          </div>
        </div>
        {/* Cart & User */}
        <div className="flex items-center gap-6">
          {/* Cart - CURSOR POINTER ADDED */}
          <button className="p-2 rounded-full hover:bg-[#232a36]/60 transition cursor-pointer">
            <svg width="22" height="22" fill="none" stroke="#25a9ff" strokeWidth="2">
              <path d="M6 6h15l-1.5 9h-13z"/>
              <circle cx="9" cy="20" r="1"/>
              <circle cx="18" cy="20" r="1"/>
            </svg>
          </button>
          {/* Profile Icon - CURSOR POINTER ALREADY THERE */}
          <button
            className="p-2 rounded-full hover:bg-[#232a36]/60 transition cursor-pointer"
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
      {/* Thinnest sky blue horizontal line */}
      <div className="w-[80%] mx-auto h-[0.01px] bg-[#25a9ff]" />

      {/* Modal for Login/Signup */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col md:flex-row overflow-hidden">
            {/* Left: Info & Illustration */}
            <div className="bg-[#181c24] flex-1 flex flex-col justify-center items-center p-8 min-w-[260px]">
              <h2 className="text-[#25a9ff] text-2xl font-bold mb-2">
                {mode === "login" ? "Login to Auratech" : "Welcome to Auratech!"}
              </h2>
              <p className="text-white text-base mb-8">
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
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="border-b border-[#25a9ff] outline-none py-3 text-gray-700 text-base"
                  required
                />
                <input
                  type="password"
                  placeholder="Enter Password"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  className="border-b border-[#25a9ff] outline-none py-3 text-gray-700 text-base"
                  required
                />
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
              <div className="mt-4 text-xs text-gray-500">
                By continuing, you agree to Auratech's <a href="#" className="text-[#25a9ff] underline cursor-pointer">Terms of Use</a> and <a href="#" className="text-[#25a9ff] underline cursor-pointer">Privacy Policy</a>.
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;