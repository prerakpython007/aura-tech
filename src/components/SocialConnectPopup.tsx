"use client";
import React, { useState, useEffect } from "react";
import { X, Phone } from "lucide-react";
import Image from "next/image";

const SocialConnectPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  useEffect(() => {
    // Check if popup has been shown in this session
    const hasSeenPopup = sessionStorage.getItem("hasSeenSocialPopup");

    console.log("Popup check - hasSeenPopup:", hasSeenPopup);

    if (!hasSeenPopup) {
      // Show popup after a short delay
      const timer = setTimeout(() => {
        console.log("Showing popup now");
        setIsVisible(true);
      }, 500);

      return () => clearTimeout(timer);
    } else {
      console.log("Popup was already shown in this session");
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("hasSeenSocialPopup", "true");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you can add logic to save the phone number
    console.log("Phone number submitted:", phoneNumber);
    handleClose();
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fadeIn"
        onClick={handleClose}
      />

      {/* Popup Card */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50">
        <div className="relative bg-white rounded-3xl w-[90vw] max-w-md overflow-hidden shadow-xl animate-scaleIn">

          {/* Arrow Background - Positioned behind content */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 flex flex-col items-center justify-center opacity-30">
            {/* First arrow head with fade */}
            <svg className="w-[800px] h-[400px]" viewBox="0 0 200 100" fill="none">
              <defs>
                <linearGradient id="popupArrowGradient1" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
                  <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.3 }} />
                  <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.5 }} />
                </linearGradient>
              </defs>
              <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#popupArrowGradient1)" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {/* Second arrow head with fade */}
            <svg className="w-[800px] h-[400px] -mt-[330px]" viewBox="0 0 200 100" fill="none">
              <defs>
                <linearGradient id="popupArrowGradient2" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
                  <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.3 }} />
                  <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.5 }} />
                </linearGradient>
              </defs>
              <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#popupArrowGradient2)" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Close button */}
          {/* <button
            onClick={handleClose}
            className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full border-2 border-black shadow-[2px_2px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150"
          >
            <X className="w-5 h-5" />
          </button> */}

          {/* Content */}
          <div className="relative z-10 p-8 md:p-10">
            {/* Logo */}
            <div className="flex justify-center mb-6">
              <div className="relative w-24 h-24 md:w-32 md:h-32">
                <Image
                  src="/Final_logo.svg"
                  alt="Aura Tech Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Title */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Stay <span className="text-[#2053db]">Connected</span>
              </h2>
              <p className="text-sm md:text-base text-gray-600">
                Share your contact and we'll keep you updated with our latest offers
              </p>
            </div>

            {/* Phone Number Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                  <Phone className="w-5 h-5" />
                </div>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="Enter your phone number"
                  className="w-full pl-12 pr-4 py-3 md:py-4 border-[3px] border-black rounded-full text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-[#2053db] shadow-[2px_2px_0_#000] transition-all"
                  required
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full px-6 py-3 md:py-4 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150 text-sm md:text-base"
              >
                Get Updates
              </button>
            </form>

            {/* Skip button */}
            <button
              onClick={handleClose}
              className="mt-4 w-full text-sm md:text-base text-gray-600 hover:text-gray-900 transition-colors"
            >
              Skip for now
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

export default SocialConnectPopup;
