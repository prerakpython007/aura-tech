"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

const SignupPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleGoogleLogin = () => {
    alert("Google signup clicked");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Signup: ${form.email}`);
    // Add your signup logic here
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl flex flex-col md:flex-row overflow-hidden mx-4">
        {/* Left: Info & Illustration */}
        <div className="bg-[#181c24] flex-1 flex flex-col justify-center items-center p-8 min-w-[260px]">
          <h2 className="text-2xl font-bold mb-2 text-center">
            <span className="text-[#25a9ff]">Join Aura</span>
            <span className="text-white">tech</span>
          </h2>
          <p className="text-white text-base mb-8 text-center">
            Sign up with your email to get started
          </p>
          <div className="mt-auto mb-4">
            <Image
              src="/2.png"
              alt="Signup"
              width={220}
              height={140}
              className="rounded-xl"
            />
          </div>
        </div>
        
        {/* Right: Form */}
        <div className="flex-1 bg-white p-8 flex flex-col justify-center relative">
          <Link
            href="/"
            className="absolute top-4 right-4 text-[#25a9ff] hover:text-[#232a36] text-2xl cursor-pointer"
            aria-label="Close"
          >
            &times;
          </Link>
          
          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            {/* Email Field */}
            <div className="relative">
              <input
                type="email"
                placeholder="Enter Email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="bg-transparent text-gray-700 rounded-none px-1 py-3 outline-none border-0 border-b border-gray-300 focus:border-gray-300 transition-all duration-300 w-full placeholder-gray-500 focus:bg-transparent"
                required
              />
              <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-black transition-all duration-500 transform -translate-x-1/2 focus-within:w-full"></div>
            </div>
            
            {/* Password Field */}
            <div className="relative">
              <input
                type="password"
                placeholder="Enter Password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className="bg-transparent text-gray-700 rounded-none px-1 py-3 outline-none border-0 border-b border-gray-300 focus:border-gray-300 transition-all duration-300 w-full placeholder-gray-500 focus:bg-transparent"
                required
              />
              <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-black transition-all duration-500 transform -translate-x-1/2 focus-within:w-full"></div>
            </div>
            
            <button
              type="submit"
              className="w-full py-3 bg-[#25a9ff] text-white font-bold rounded-md mt-2 hover:bg-[#2196f3] transition cursor-pointer"
            >
              Sign Up
            </button>
          </form>
          
          <div className="mt-6 flex flex-col items-center gap-2">
            <span className="text-gray-500 text-sm">or</span>
            <button
              onClick={handleGoogleLogin}
              className="w-full py-3 bg-[#232a36] text-[#25a9ff] font-semibold rounded-md hover:bg-[#181c24] transition flex items-center justify-center gap-2 border border-[#25a9ff] cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 48 48">
                <g>
                  <path fill="#FFC107" d="M43.6 20.5h-1.9V20H24v8h11.2c-1.6 4.3-5.7 7-11.2 7-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l6-6C35.4 5.5 30.1 3 24 3 12.9 3 4 11.9 4 23s8.9 20 20 20c11 0 19.9-8.9 19.9-20 0-1.3-.1-2.7-.3-4z"/>
                  <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16.1 18.9 13 24 13c3.1 0 5.9 1.2 8 3l6-6C35.4 5.5 30.1 3 24 3 15.6 3 8.1 8.6 6.3 14.7z"/>
                  <path fill="#4CAF50" d="M24 43c6.1 0 11.4-2.3 15.3-6.1l-7.1-5.8C29.7 32.7 27 34 24 34c-5.5 0-9.6-3.7-11.2-7.1l-6.6 5.1C8.1 39.4 15.6 43 24 43z"/>
                  <path fill="#1976D2" d="M43.6 20.5h-1.9V20H24v8h11.2c-0.7 1.8-2 3.4-3.6 4.6l7.1 5.8c2.1-1.9 3.7-4.5 4.6-7.4z"/>
                </g>
              </svg>
              Continue with Google
            </button>
          </div>
          
          <div className="mt-8 text-center">
            <Link
              href="/auth/login"
              className="text-[#25a9ff] text-sm cursor-pointer hover:underline"
            >
              Existing User? Log in
            </Link>
          </div>
          
          <div className="mt-4 text-xs text-gray-500 text-center">
            By continuing, you agree to Auratech's{" "}
            <a href="#" className="text-[#25a9ff] underline cursor-pointer">
              Terms of Use
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#25a9ff] underline cursor-pointer">
              Privacy Policy
            </a>
            .
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;