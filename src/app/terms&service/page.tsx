"use client";
import React from "react";
import { Shield, FileText, Clock, AlertCircle, CheckCircle, Laptop, Smartphone, Wrench, ArrowRight, BookOpen } from "lucide-react";

const TermsAndConditions = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const tableOfContents = [
    { id: 'introduction', title: 'Introduction', icon: BookOpen },
    { id: 'services', title: 'Services Overview', icon: Laptop },
    { id: 'rental', title: 'Rental Terms', icon: Clock },
    { id: 'sales', title: 'Sales Terms', icon: Smartphone },
    { id: 'repair', title: 'Repair Services', icon: Wrench },
    { id: 'liability', title: 'Damage & Liability', icon: AlertCircle },
    { id: 'cancellation', title: 'Cancellation', icon: Shield }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-100 pt-28 pb-16 px-4">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-3 border border-gray-200/50 shadow-sm mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <span className="text-gray-700 font-semibold">Legal Documentation</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Terms & <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Conditions</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive guidelines for using Auratech's laptop & iPhone rental, sales, and repair services. 
            Your trust and satisfaction are our top priorities.
          </p>

          {/* Stats Bar */}
          <div className="flex flex-wrap justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">7</div>
              <div className="text-sm text-gray-500">Main Sections</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">24/7</div>
              <div className="text-sm text-gray-500">Support</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">100%</div>
              <div className="text-sm text-gray-500">Transparent</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Table of Contents Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-500" />
                Quick Navigation
              </h3>
              <nav className="space-y-2">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-3 py-2 rounded-lg text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="flex-1">{item.title}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-200" />
                  </button>
                ))}
              </nav>

              {/* Quick Contact */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-semibold text-gray-900 mb-3 text-sm">Need Help?</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Email: info@auratechservices.in</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span>Call: +91 99679 17846</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50 p-8 md:p-12">
              {/* Introduction */}
              <section id="introduction" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">1</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Introduction</h2>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    Welcome to <strong className="text-blue-600">Auratech</strong> - your trusted partner for laptop and iPhone rental, sales, and repair services. 
                    These Terms and Conditions outline the rules and guidelines for using our services. 
                    By accessing our website or using our services, you agree to comply with these terms.
                  </p>
                </div>
              </section>

              {/* Services Overview */}
              <section id="services" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">2</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Services Overview</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
                    <Laptop className="w-10 h-10 mb-4" />
                    <h3 className="font-bold text-lg mb-2">Laptop Services</h3>
                    <p className="text-blue-100 text-sm">Premium rental, sales, and repair services for all laptop brands</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
                    <Smartphone className="w-10 h-10 mb-4" />
                    <h3 className="font-bold text-lg mb-2">iPhone Services</h3>
                    <p className="text-purple-100 text-sm">Complete iPhone solutions including rental, sales, and repairs</p>
                  </div>
                  <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-2xl p-6 shadow-lg transform hover:scale-105 transition-all duration-300">
                    <Wrench className="w-10 h-10 mb-4" />
                    <h3 className="font-bold text-lg mb-2">Repair Services</h3>
                    <p className="text-orange-100 text-sm">Expert repair services with 90-day warranty on all repairs</p>
                  </div>
                </div>
              </section>

              {/* Rental Terms */}
              <section id="rental" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">3</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Rental Terms</h2>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <h3 className="font-semibold text-gray-900 text-lg mb-3 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-purple-500" />
                      Rental Period & Pricing
                    </h3>
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                        <span>Minimum rental: 7 days (laptops), 3 days (iPhones)</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                        <span>Flexible daily, weekly, and monthly plans available</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                        <span>Late returns charged at 1.5x daily rate</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                    <h3 className="font-semibold text-gray-900 text-lg mb-3 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-blue-500" />
                      Security Deposit
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4 text-gray-700">
                      <div className="bg-blue-50 rounded-xl p-4">
                        <div className="text-blue-600 font-semibold">Laptops</div>
                        <div className="text-sm">30-50% of device value</div>
                      </div>
                      <div className="bg-purple-50 rounded-xl p-4">
                        <div className="text-purple-600 font-semibold">iPhones</div>
                        <div className="text-sm">50-70% of device value</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Sales Terms */}
              <section id="sales" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">4</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Sales Terms</h2>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border border-green-200">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">New Devices</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          Manufacturer warranty included
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          Original packaging & accessories
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Refurbished Devices</h3>
                      <ul className="space-y-2 text-gray-700">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          6-month Auratech warranty
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          Quality tested & certified
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Repair Services */}
              <section id="repair" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">5</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Repair Services</h2>
                </div>

                <div className="space-y-6">
                  <div className="bg-orange-50 border border-orange-200 rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-6 h-6 text-orange-500 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-orange-800 mb-2">Data Backup Notice</h4>
                        <p className="text-orange-700 text-sm">
                          We strongly recommend backing up all your data before submitting devices for repair. 
                          While we take utmost care, we are not responsible for data loss during the repair process.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                      <h3 className="font-semibold text-gray-900 mb-3">Service Process</h3>
                      <ul className="space-y-2 text-gray-700 text-sm">
                        <li>1. Free diagnostic service</li>
                        <li>2. Detailed repair estimate</li>
                        <li>3. Customer approval required</li>
                        <li>4. Professional repair</li>
                        <li>5. Quality testing & delivery</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                      <h3 className="font-semibold text-gray-900 mb-3">Warranty</h3>
                      <ul className="space-y-2 text-gray-700 text-sm">
                        <li>✓ 90-day warranty on repairs</li>
                        <li>✓ Original parts used</li>
                        <li>✓ Same issue coverage</li>
                        <li>✓ Quick turnaround time</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Final Notice */}
              <div className="bg-gradient-to-r from-gray-900 to-blue-900 text-white rounded-2xl p-8 text-center">
                <Shield className="w-12 h-12 mx-auto mb-4 text-blue-300" />
                <h3 className="text-xl font-bold mb-2">Your Trust is Our Priority</h3>
                <p className="text-blue-200">
                  We are committed to providing transparent, reliable, and high-quality services. 
                  If you have any questions, our support team is always here to help.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TermsAndConditions;