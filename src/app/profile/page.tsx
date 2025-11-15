"use client";
import React, { useState, useEffect } from "react";
import { State , City } from "country-state-city";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Camera,
  Edit2,
  Save,
  LogOut,
  ArrowLeft,
  Shield,
  Package,
  Heart,
  Download
} from "lucide-react";

const ProfilePage = () => {
  const { user, updateProfile, logout, isLoading } = useAuth();
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
  });

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login");
    }

    if (user) {
      setProfileData({
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        pincode: user.pincode || "",
      });
    }
  }, [user, isLoading, router]);

  const [States , setStates] = useState(State.getStatesOfCountry("IN"));
  const [Cities , setCities] = useState<any[]>([]);

  const [selectedState , setSelectedState] = useState("");
  const [selectedCity , setSelectedCity] = useState("");

  const handleSave = () => {
    updateProfile(profileData);
    setIsEditing(false);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const handleDownloadInvoice = (e: React.MouseEvent, orderId: string) => {
    e.stopPropagation();
    // TODO: Implement actual invoice download logic
    console.log(`Downloading invoice for order: ${orderId}`);
    // Placeholder: Generate and download invoice
    alert(`Invoice for order ${orderId} will be downloaded`);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#2053db] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <main className="w-full min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#2053db] transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            My <span className="text-[#2053db]">Profile</span>
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-200 p-8 sticky top-28">
              {/* Profile Picture */}
              <div className="relative w-32 h-32 mx-auto mb-6">
                <div className="w-full h-full bg-gradient-to-br from-[#2053db] to-sky-500 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                  {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
                  <Camera className="w-5 h-5 text-gray-600" />
                </button>
              </div>

              {/* User Info */}
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-1">{user.name}</h2>
                <p className="text-gray-500">{user.email}</p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 py-6 border-t border-gray-200">
                <div className="text-center">
                  <Package className="w-6 h-6 text-[#2053db] mx-auto mb-2" />
                  <div className="text-xl font-bold text-gray-900">12</div>
                  <div className="text-xs text-gray-500">Orders</div>
                </div>
                <div className="text-center">
                  <Heart className="w-6 h-6 text-red-500 mx-auto mb-2" />
                  <div className="text-xl font-bold text-gray-900">5</div>
                  <div className="text-xs text-gray-500">Favorites</div>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 text-green-500 mx-auto mb-2" />
                  <div className="text-xl font-bold text-gray-900">100%</div>
                  <div className="text-xs text-gray-500">Verified</div>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-semibold hover:bg-red-100 transition-colors flex items-center justify-center gap-2 mt-6"
              >
                <LogOut className="w-5 h-5" />
                Sign Out
              </button>
            </div>
          </div>

          {/* Right Column - Profile Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Personal Information */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Personal Information</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-2 bg-[#2053db] text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150 flex items-center gap-2"
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit Profile
                  </button>
                ) : (
                  <button
                    onClick={handleSave}
                    className="px-6 py-2 bg-green-600 text-white rounded-full font-semibold border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150 flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Name Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                      disabled={!isEditing}
                      className={`w-full px-12 py-4 border-2 border-gray-200 rounded-xl outline-none transition-colors ${
                        isEditing ? "focus:border-[#2053db] bg-white" : "bg-gray-50 cursor-not-allowed"
                      }`}
                    />
                  </div>
                </div>

                {/* Email Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                      disabled={!isEditing}
                      className={`w-full px-12 py-4 border-2 border-gray-200 rounded-xl outline-none transition-colors ${
                        isEditing ? "focus:border-[#2053db] bg-white" : "bg-gray-50 cursor-not-allowed"
                      }`}
                    />
                  </div>
                </div>

                {/* Phone Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                      disabled={!isEditing}
                      placeholder="Enter your phone number"
                      className={`w-full px-12 py-4 border-2 border-gray-200 rounded-xl outline-none transition-colors ${
                        isEditing ? "focus:border-[#2053db] bg-white" : "bg-gray-50 cursor-not-allowed"
                      }`}
                    />
                  </div>
                </div>

                {/* Address Field - Full Width */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Street Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={profileData.address}
                      onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                      disabled={!isEditing}
                      placeholder="Enter your street address"
                      className={`w-full px-12 py-4 border-2 border-gray-200 rounded-xl outline-none transition-colors ${
                        isEditing ? "focus:border-[#2053db] bg-white" : "bg-gray-50 cursor-not-allowed"
                      }`}
                    />
                  </div>
                </div>
                <div className="container">
                  {/* state city */}
                      <div className="row">
                      <div className="col">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                    State
                  </label>
                      <select
                      className={`w-full px-4 py-4 border-2 border-gray-200 rounded-xl outline-none transition-colors ${
                        isEditing ? "focus:border-[#2053db] bg-white" : "bg-gray-50 cursor-not-allowed"
                      }`}
                      value={selectedState}
                      onChange={(e) => {
                        setSelectedState(e.target.value);
                        const cities = City.getCitiesOfState("IN", e.target.value);
                        setCities(cities);
                        setSelectedCity("");
                      }}
                      disabled={!isEditing}
                    >
                      <option value="" disabled>
                        Select State
                      </option>
                      {States.map((state) => (
                        <option key={state.isoCode} value={state.isoCode}>
                          {state.name}
                        </option>
                      ))}
                    </select>
                      </div>
                      <div className="col">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                    City
                  </label>
                      <select
                      className={`w-full px-4 py-4 border-2 border-gray-200 rounded-xl outline-none transition-colors ${
                        isEditing ? "focus:border-[#2053db] bg-white" : "bg-gray-50 cursor-not-allowed"
                      }`}
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      disabled={!isEditing || !selectedState}
                    >
                      <option value="" disabled>
                        Select City
                      </option>
                      {Cities.map((city) => (
                        <option key={city.name} value={city.name}>
                          {city.name}
                        </option>
                      ))}
                    </select>
                      </div>
                      
                      </div>
                </div>

                {/* Pincode Field */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pincode
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={profileData.pincode}
                      onChange={(e) => setProfileData({ ...profileData, pincode: e.target.value })}
                      disabled={!isEditing}
                      placeholder="Enter your pincode"
                      maxLength={6}
                      className={`w-full px-12 py-4 border-2 border-gray-200 rounded-xl outline-none transition-colors ${
                        isEditing ? "focus:border-[#2053db] bg-white" : "bg-gray-50 cursor-not-allowed"
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Orders</h2>

              <div className="space-y-4">
                <div
                  onClick={() => router.push('/orders/12345')}
                  className="p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">MacBook Pro 2021</h3>
                    <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium">Delivered</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">Order #12345 • Nov 10, 2024</p>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-lg font-bold text-[#2053db]">₹89,999</p>
                    <button
                      onClick={(e) => handleDownloadInvoice(e, '12345')}
                      className="px-4 py-2 bg-[#2053db] text-white rounded-lg font-semibold border-2 border-black shadow-[3px_3px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000] transition-all duration-150 flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Invoice
                    </button>
                  </div>
                </div>

                <div
                  onClick={() => router.push('/orders/12346')}
                  className="p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">iPhone 13 Pro</h3>
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">In Transit</span>
                  </div>
                  <p className="text-sm text-gray-500 mb-1">Order #12346 • Nov 12, 2024</p>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-lg font-bold text-[#2053db]">₹69,999</p>
                    <button
                      onClick={(e) => handleDownloadInvoice(e, '12346')}
                      className="px-4 py-2 bg-[#2053db] text-white rounded-lg font-semibold border-2 border-black shadow-[3px_3px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0_#000] transition-all duration-150 flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Invoice
                    </button>
                  </div>
                </div>
              </div>

              <Link
                href="/orders"
                className="inline-flex items-center gap-2 text-[#2053db] font-semibold hover:underline mt-4"
              >
                View all orders →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProfilePage;