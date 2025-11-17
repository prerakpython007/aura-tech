"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { Eye, EyeOff, Mail, Lock, ArrowLeft, Loader2, User, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";

const SignupPage = () => {
  const router = useRouter();
  const { login, loginWithGoogle } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const passwordRequirements = [
    { met: formData.password.length >= 8, text: "At least 8 characters" },
    { met: /[A-Z]/.test(formData.password), text: "One uppercase letter" },
    { met: /[a-z]/.test(formData.password), text: "One lowercase letter" },
    { met: /[0-9]/.test(formData.password), text: "One number" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation
    if (!agreedToTerms) {
      setError("Please agree to the Terms and Conditions");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!passwordRequirements.every(req => req.met)) {
      setError("Password does not meet all requirements");
      return;
    }

    setIsLoading(true);

    try {
      // Mock signup - in real app, this would call a signup API
      await new Promise(resolve => setTimeout(resolve, 1500));

      // After successful signup, log the user in
      await login(formData.email, formData.password);

      // Redirect to home or profile
      router.push("/");
    } catch (err) {
      setError("Failed to create account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsLoading(true);
    setError("");
    try {
      await loginWithGoogle();
      router.push("/");
    } catch (err) {
      setError("Google signup failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative w-full min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-sky-100 flex items-center justify-center px-3 md:px-4 py-12 md:py-16 overflow-hidden">
      {/* Arrow Background Pattern */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none overflow-hidden w-full h-full">
        {/* First arrow head with fade */}
        <svg className="w-[800px] md:w-[1200px] lg:w-[1600px] h-[400px] md:h-[600px] lg:h-[800px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" viewBox="0 0 200 100" fill="none">
          <defs>
            <linearGradient id="arrowGradient1-signup" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.15 }} />
              <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.25 }} />
            </linearGradient>
          </defs>
          <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#arrowGradient1-signup)" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {/* Second arrow head with fade */}
        <svg className="w-[800px] md:w-[1200px] lg:w-[1600px] h-[400px] md:h-[600px] lg:h-[800px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-[325px] md:-mt-[450px] lg:-mt-[650px]" viewBox="0 0 200 100" fill="none">
          <defs>
            <linearGradient id="arrowGradient2-signup" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
              <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.15 }} />
              <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.25 }} />
            </linearGradient>
          </defs>
          <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#arrowGradient2-signup)" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <div className="relative z-10 w-full max-w-md lg:max-w-3xl mx-auto">
        {/* Form Card */}
        <div className="w-full bg-white/90 backdrop-blur-md rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 shadow-2xl border border-white/60">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-[#2053db] transition-colors mb-6 md:mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="text-sm md:text-base">Back to Home</span>
          </Link>

          {/* Logo */}
          <div className="flex justify-center mb-6 md:mb-8">
            <div className="relative w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
              <Image
                src="/Final_logo.svg"
                alt="Aura Tech Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Header */}
          <div className="mb-6 md:mb-8 text-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">
              Create Your <span className="text-[#2053db]">Account</span>
            </h1>
            <p className="text-sm md:text-base lg:text-lg text-gray-600">Join thousands of happy customers</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 md:mb-6 p-3 md:p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-xs md:text-sm">
              {error}
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            {/* Name and Email Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              {/* Name Field */}
              <div>
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-10 md:px-12 py-3 md:py-4 border-2 border-gray-200 rounded-xl focus:border-[#2053db] outline-none transition-colors text-sm md:text-base"
                    placeholder="John Doe"
                    required
                  />
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-10 md:px-12 py-3 md:py-4 border-2 border-gray-200 rounded-xl focus:border-[#2053db] outline-none transition-colors text-sm md:text-base"
                    placeholder="john@example.com"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Password and Confirm Password Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              {/* Password Field */}
              <div>
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full px-10 md:px-12 py-3 md:py-4 pr-10 md:pr-12 border-2 border-gray-200 rounded-xl focus:border-[#2053db] outline-none transition-colors text-sm md:text-base"
                    placeholder="Create a strong password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4 md:w-5 md:h-5" /> : <Eye className="w-4 h-4 md:w-5 md:h-5" />}
                  </button>
                </div>

                {/* Password Requirements */}
                {formData.password && (
                  <div className="mt-2 md:mt-3 space-y-1.5 md:space-y-2">
                    {passwordRequirements.map((req, index) => (
                      <div key={index} className="flex items-center gap-2 text-[10px] md:text-xs">
                        <CheckCircle
                          className={`w-3 h-3 md:w-4 md:h-4 ${req.met ? 'text-green-500' : 'text-gray-300'}`}
                        />
                        <span className={req.met ? 'text-green-600' : 'text-gray-500'}>
                          {req.text}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Confirm Password Field */}
              <div>
                <label className="block text-xs md:text-sm font-semibold text-gray-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-gray-400" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="w-full px-10 md:px-12 py-3 md:py-4 pr-10 md:pr-12 border-2 border-gray-200 rounded-xl focus:border-[#2053db] outline-none transition-colors text-sm md:text-base"
                    placeholder="Re-enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4 md:w-5 md:h-5" /> : <Eye className="w-4 h-4 md:w-5 md:h-5" />}
                  </button>
                </div>
                {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                  <p className="text-red-500 text-[10px] md:text-xs mt-1.5 md:mt-2">Passwords do not match</p>
                )}
              </div>
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start gap-2 md:gap-3">
              <input
                type="checkbox"
                id="terms"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="w-3.5 h-3.5 md:w-4 md:h-4 mt-0.5 md:mt-1 text-[#2053db] rounded border-gray-300"
              />
              <label htmlFor="terms" className="text-xs md:text-sm text-gray-600">
                I agree to the{" "}
                <Link href="/terms" className="text-[#2053db] hover:underline">
                  Terms and Conditions
                </Link>
                {" "}and{" "}
                <Link href="/privacy" className="text-[#2053db] hover:underline">
                  Privacy Policy
                </Link>
              </label>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              disabled={isLoading || !agreedToTerms}
              className="w-full py-3 md:py-4 bg-[#2053db] text-white rounded-full font-semibold text-base md:text-lg border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 md:w-5 md:h-5 animate-spin" />
                  Creating account...
                </span>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6 md:my-8">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-xs md:text-sm text-gray-500">OR</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Social Signup */}
          <button
            onClick={handleGoogleSignup}
            disabled={isLoading}
            className="w-full py-3 md:py-4 bg-white border-2 border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 md:gap-3 text-sm md:text-base"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Sign up with Google
          </button>

          {/* Sign In Link */}
          <p className="text-center mt-6 md:mt-8 text-sm md:text-base text-gray-600">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-[#2053db] font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
};

export default SignupPage;