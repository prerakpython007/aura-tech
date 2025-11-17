"use client";
import React from "react";
import { Shield, FileText, Clock, AlertCircle, CheckCircle, Laptop, Smartphone, Wrench, ArrowRight, BookOpen, Zap, Star } from "lucide-react";
import Link from "next/link";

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
    <main className="min-h-screen bg-gray-50 pt-28 pb-16">
      {/* Dotted Background */}
      <div className="fixed inset-0 bg-dotted-pattern pointer-events-none opacity-30"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-[#2053db] rounded-2xl px-6 py-3 mb-8">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-black" />
            </div>
            <span className="text-white font-bold">Legal Stuff (But Fun!)</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Terms & <span className="text-[#2053db]">Conditions</span>
          </h1>

          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
            Everything you need to know about renting, buying, and fixing your tech with Auratech.
            <span className="text-[#2053db]"> We keep it simple and honest.</span>
          </p>

          {/* Stats Bar */}
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="bg-yellow-50 rounded-xl px-6 py-3 border border-yellow-200">
              <div className="text-3xl font-bold text-yellow-600">7</div>
              <div className="text-sm text-gray-700 font-semibold">Sections</div>
            </div>
            <div className="bg-green-50 rounded-xl px-6 py-3 border border-green-200">
              <div className="text-3xl font-bold text-green-600">24/7</div>
              <div className="text-sm text-gray-700 font-semibold">Support</div>
            </div>
            <div className="bg-pink-50 rounded-xl px-6 py-3 border border-pink-200">
              <div className="text-3xl font-bold text-pink-600">100%</div>
              <div className="text-sm text-gray-700 font-semibold">Transparent</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Table of Contents Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
                <BookOpen className="w-5 h-5 text-[#2053db]" />
                Quick Jump
              </h3>
              <nav className="space-y-2">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-3 py-2 rounded-lg text-gray-700 font-medium hover:bg-[#2053db] hover:text-white transition-all duration-200 flex items-center gap-2 group"
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="flex-1 text-sm">{item.title}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-200" />
                  </button>
                ))}
              </nav>

              {/* Quick Contact */}
              <div className="mt-6 pt-6 border-t-2 border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3 text-sm">Need Help?</h4>
                <div className="space-y-3">
                  <div className="bg-yellow-100 rounded-lg p-2">
                    <div className="text-xs font-semibold text-gray-600">Email</div>
                    <div className="text-xs text-black font-medium break-all">info@auratechservices.in</div>
                  </div>
                  <div className="bg-green-100 rounded-lg p-2">
                    <div className="text-xs font-semibold text-gray-600">Call</div>
                    <div className="text-xs text-black font-medium">+91 83698 81746</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-8 md:p-12">
              {/* Introduction */}
              <section id="introduction" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#2053db] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">1</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Introduction</h2>
                </div>
                <div className="bg-[#2053db] rounded-2xl p-6">
                  <p className="text-white leading-relaxed text-lg font-medium">
                    Welcome to <strong className="text-yellow-300">Auratech</strong> - where tech meets trust!
                    We rent, sell, and repair laptops and iPhones.
                    By using our services, you're agreeing to these terms. Don't worry, we keep it simple.
                  </p>
                </div>
              </section>

              {/* Services Overview */}
              <section id="services" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center">
                    <span className="text-black font-bold text-lg">2</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">What We Do</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-yellow-50 text-black rounded-2xl p-6 border border-yellow-200">
                    <Laptop className="w-10 h-10 mb-4 text-yellow-600" />
                    <h3 className="font-bold text-lg mb-2">Laptops</h3>
                    <p className="text-gray-700 text-sm font-medium">Rent, buy, or fix any laptop. All brands, all models.</p>
                  </div>
                  <div className="bg-pink-50 text-black rounded-2xl p-6 border border-pink-200">
                    <Smartphone className="w-10 h-10 mb-4 text-pink-600" />
                    <h3 className="font-bold text-lg mb-2">iPhones</h3>
                    <p className="text-gray-700 text-sm font-medium">Complete iPhone solutions from rental to repair.</p>
                  </div>
                  <div className="bg-green-50 text-black rounded-2xl p-6 border border-green-200">
                    <Wrench className="w-10 h-10 mb-4 text-green-600" />
                    <h3 className="font-bold text-lg mb-2">Repairs</h3>
                    <p className="text-gray-700 text-sm font-medium">Expert fixes with 90-day warranty. No BS.</p>
                  </div>
                </div>
              </section>

              {/* Rental Terms */}
              <section id="rental" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-pink-400 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">3</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Rental Terms</h2>
                </div>

                <div className="space-y-6">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200">
                    <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-[#2053db]" />
                      Rental Period & Pricing
                    </h3>
                    <ul className="space-y-3 text-gray-800">
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-black" />
                        </div>
                        <span className="font-medium"><strong>Minimum rental:</strong> 7 days for laptops, 3 days for iPhones</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-black" />
                        </div>
                        <span className="font-medium"><strong>Flexible plans:</strong> Daily, weekly, and monthly options</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-green-300 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-black" />
                        </div>
                        <span className="font-medium"><strong>Late returns:</strong> Charged at 1.5x daily rate (please return on time!)</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-2xl p-6 border border-gray-200">
                    <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
                      <Shield className="w-5 h-5 text-[#2053db]" />
                      Security Deposit
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-[#2053db] rounded-xl p-4">
                        <div className="text-white font-bold text-lg">Laptops</div>
                        <div className="text-yellow-300 font-semibold">30-50% of device value</div>
                        <div className="text-white text-sm mt-1">Fully refundable</div>
                      </div>
                      <div className="bg-pink-400 rounded-xl p-4">
                        <div className="text-white font-bold text-lg">iPhones</div>
                        <div className="text-yellow-300 font-semibold">50-70% of device value</div>
                        <div className="text-white text-sm mt-1">Fully refundable</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Sales Terms */}
              <section id="sales" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-green-400 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">4</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Sales Terms</h2>
                </div>

                <div className="bg-yellow-100 rounded-2xl p-6 border border-gray-200">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <div className="inline-block bg-yellow-400 px-3 py-1 rounded-lg mb-3">
                        <h3 className="font-bold text-black text-sm">New Devices</h3>
                      </div>
                      <ul className="space-y-2 text-gray-800">
                        <li className="flex items-center gap-2 font-medium">
                          <Star className="w-4 h-4 text-yellow-600 fill-yellow-600" />
                          Manufacturer warranty included
                        </li>
                        <li className="flex items-center gap-2 font-medium">
                          <Star className="w-4 h-4 text-yellow-600 fill-yellow-600" />
                          Original packaging & accessories
                        </li>
                        <li className="flex items-center gap-2 font-medium">
                          <Star className="w-4 h-4 text-yellow-600 fill-yellow-600" />
                          Brand new, sealed box
                        </li>
                      </ul>
                    </div>
                    <div>
                      <div className="inline-block bg-green-400 px-3 py-1 rounded-lg mb-3">
                        <h3 className="font-bold text-black text-sm">Refurbished</h3>
                      </div>
                      <ul className="space-y-2 text-gray-800">
                        <li className="flex items-center gap-2 font-medium">
                          <Zap className="w-4 h-4 text-green-600 fill-green-600" />
                          6-month Auratech warranty
                        </li>
                        <li className="flex items-center gap-2 font-medium">
                          <Zap className="w-4 h-4 text-green-600 fill-green-600" />
                          Quality tested & certified
                        </li>
                        <li className="flex items-center gap-2 font-medium">
                          <Zap className="w-4 h-4 text-green-600 fill-green-600" />
                          Like-new condition guaranteed
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Repair Services */}
              <section id="repair" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-orange-400 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">5</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Repair Services</h2>
                </div>

                <div className="space-y-6">
                  <div className="bg-orange-100 border border-gray-200 rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-6 h-6 text-orange-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-orange-900 mb-2 text-lg">Back Up Your Data!</h4>
                        <p className="text-orange-800 font-medium">
                          Please backup everything before repair. We take care of your device, but we're not responsible for data loss.
                          Better safe than sorry!
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-2xl p-6 border border-gray-200">
                      <h3 className="font-bold text-gray-900 mb-4 text-lg">How It Works</h3>
                      <div className="space-y-3">
                        <div className="flex gap-3">
                          <div className="w-8 h-8 bg-[#2053db] rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-sm">1</span>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">Free Diagnostic</div>
                            <div className="text-sm text-gray-600">We check what's wrong</div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-8 h-8 bg-[#2053db] rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-sm">2</span>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">Get Quote</div>
                            <div className="text-sm text-gray-600">Transparent pricing</div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-8 h-8 bg-[#2053db] rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-sm">3</span>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">You Approve</div>
                            <div className="text-sm text-gray-600">No surprises</div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-8 h-8 bg-[#2053db] rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white font-bold text-sm">4</span>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">We Fix It</div>
                            <div className="text-sm text-gray-600">Expert repair</div>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <div className="w-8 h-8 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-4 h-4 text-black" />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">All Done!</div>
                            <div className="text-sm text-gray-600">Tested & ready</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                      <h3 className="font-bold text-gray-900 mb-4 text-lg">90-Day Warranty</h3>
                      <ul className="space-y-3 text-gray-800 font-medium">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          Same issue? We fix it free
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          Original parts only
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          Quality guaranteed
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          Fast turnaround
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Damage & Liability */}
              <section id="liability" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-red-400 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">6</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Damage & Liability</h2>
                </div>

                <div className="bg-red-50 rounded-2xl p-6 border border-gray-200">
                  <div className="space-y-4 text-gray-900 font-medium">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-red-900 mb-1">Physical Damage</h4>
                        <p>Cracked screen, water damage, or physical harm? You'll be charged repair/replacement costs.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-6 h-6 text-red-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-red-900 mb-1">Lost or Stolen</h4>
                        <p>If the device is lost or stolen, full device value will be charged. Keep it safe!</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-green-900 mb-1">Normal Wear & Tear</h4>
                        <p>Minor scratches from regular use? No worries, that's on us!</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Cancellation */}
              <section id="cancellation" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-purple-400 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">7</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Cancellation Policy</h2>
                </div>

                <div className="bg-purple-50 rounded-2xl p-6 border border-gray-200">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-purple-900 mb-2">Rentals</h4>
                      <p className="text-gray-900 font-medium">Cancel before delivery for full refund. After delivery? No refunds, but you can return early (no partial refunds).</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-purple-900 mb-2">Sales</h4>
                      <p className="text-gray-900 font-medium">7-day return policy for new devices (unopened box). Refurbished devices are final sale unless defective.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-purple-900 mb-2">Repairs</h4>
                      <p className="text-gray-900 font-medium">Cancel before we start work for full refund. After work begins, you pay for completed work.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Final Notice */}
              <div className="bg-[#2053db] text-white rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Your Trust = Our Mission</h3>
                <p className="text-white text-lg font-medium mb-6">
                  We're here to make tech easy and stress-free. Questions? Our team is always ready to help!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:info@auratechservices.in"
                    className="inline-block px-8 py-3 bg-yellow-400 text-black font-bold rounded-full border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150"
                  >
                    Email Us
                  </a>
                  <a
                    href="tel:+919967917846"
                    className="inline-block px-8 py-3 bg-white text-black font-bold rounded-full border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150"
                  >
                    Call Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-bold rounded-full border-[3px] border-black shadow-[6px_6px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_#000] transition-all duration-150"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
            Back to Home
          </Link>
        </div>
      </div>

      <style jsx>{`
        .bg-dotted-pattern {
          background-image: radial-gradient(circle, #000 1px, transparent 1px);
          background-size: 20px 20px;
        }
      `}</style>
    </main>
  );
};

export default TermsAndConditions;
