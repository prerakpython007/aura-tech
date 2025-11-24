"use client";
import React from "react";
import { Shield, FileText, Clock, AlertCircle, CheckCircle, Laptop, Smartphone, Wrench, ArrowRight, BookOpen } from "lucide-react";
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
    <main className="min-h-screen bg-gray-100 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-[#2053db] rounded-2xl px-6 py-3 mb-8">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#2053db]" />
            </div>
            <span className="text-white font-bold">Legal Information</span>
          </div>

          <div className="flex items-center justify-center gap-2 md:gap-4 mb-6">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000] leading-tight">
              Terms & <span className="text-[#2053db]">Conditions</span>
            </h1>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>

          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
            Everything you need to know about renting, buying, and fixing your tech with Auratech.
            <span className="text-[#2053db]"> We keep it simple and honest.</span>
          </p>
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
                  <div className="bg-blue-50 rounded-lg p-2 border border-blue-100">
                    <div className="text-xs font-semibold text-gray-600">Email</div>
                    <div className="text-xs text-[#2053db] font-medium break-all">info@auratechservices.in</div>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-2 border border-blue-100">
                    <div className="text-xs font-semibold text-gray-600">Call</div>
                    <div className="text-xs text-[#2053db] font-medium">+91 83698 81746</div>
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
                    Welcome to <strong className="text-white">Auratech</strong> - where tech meets trust!
                    We rent, sell, and repair laptops and iPhones.
                    By using our services, you're agreeing to these terms. Don't worry, we keep it simple.
                  </p>
                </div>
              </section>

              {/* Services Overview */}
              <section id="services" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-[#5688fb] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">2</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">What We Do</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 text-black rounded-2xl p-6 border border-blue-100">
                    <Laptop className="w-10 h-10 mb-4 text-[#2053db]" />
                    <h3 className="font-bold text-lg mb-2">Laptops</h3>
                    <p className="text-gray-700 text-sm font-medium">Rent, buy, or fix any laptop. All brands, all models.</p>
                  </div>
                  <div className="bg-blue-50 text-black rounded-2xl p-6 border border-blue-100">
                    <Smartphone className="w-10 h-10 mb-4 text-[#2053db]" />
                    <h3 className="font-bold text-lg mb-2">iPhones</h3>
                    <p className="text-gray-700 text-sm font-medium">Complete iPhone solutions from rental to repair.</p>
                  </div>
                  <div className="bg-blue-50 text-black rounded-2xl p-6 border border-blue-100">
                    <Wrench className="w-10 h-10 mb-4 text-[#2053db]" />
                    <h3 className="font-bold text-lg mb-2">Repairs</h3>
                    <p className="text-gray-700 text-sm font-medium">Expert fixes with 90-day warranty. No BS.</p>
                  </div>
                </div>
              </section>

              {/* Rental Terms */}
              <section id="rental" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-[#2053db] rounded-2xl flex items-center justify-center">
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
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-[#2053db]" />
                        </div>
                        <span className="font-medium"><strong>Minimum rental:</strong> 7 days for laptops, 3 days for iPhones</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-[#2053db]" />
                        </div>
                        <span className="font-medium"><strong>Flexible plans:</strong> Daily, weekly, and monthly options</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-[#2053db]" />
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
                        <div className="text-white font-semibold">30-50% of device value</div>
                        <div className="text-white text-sm mt-1 opacity-90">Fully refundable</div>
                      </div>
                      <div className="bg-[#5688fb] rounded-xl p-4">
                        <div className="text-white font-bold text-lg">iPhones</div>
                        <div className="text-white font-semibold">50-70% of device value</div>
                        <div className="text-white text-sm mt-1 opacity-90">Fully refundable</div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Sales Terms */}
              <section id="sales" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-[#5688fb] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">4</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Sales Terms</h2>
                </div>

                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <div className="inline-block bg-[#2053db] text-white px-3 py-1 rounded-lg mb-3">
                        <h3 className="font-bold text-sm">New Devices</h3>
                      </div>
                      <ul className="space-y-2 text-gray-800">
                        <li className="flex items-center gap-2 font-medium">
                          <CheckCircle className="w-4 h-4 text-[#2053db]" />
                          Manufacturer warranty included
                        </li>
                        <li className="flex items-center gap-2 font-medium">
                          <CheckCircle className="w-4 h-4 text-[#2053db]" />
                          Original packaging & accessories
                        </li>
                        <li className="flex items-center gap-2 font-medium">
                          <CheckCircle className="w-4 h-4 text-[#2053db]" />
                          Brand new, sealed box
                        </li>
                      </ul>
                    </div>
                    <div>
                      <div className="inline-block bg-[#5688fb] text-white px-3 py-1 rounded-lg mb-3">
                        <h3 className="font-bold text-sm">Refurbished</h3>
                      </div>
                      <ul className="space-y-2 text-gray-800">
                        <li className="flex items-center gap-2 font-medium">
                          <CheckCircle className="w-4 h-4 text-[#5688fb]" />
                          6-month Auratech warranty
                        </li>
                        <li className="flex items-center gap-2 font-medium">
                          <CheckCircle className="w-4 h-4 text-[#5688fb]" />
                          Quality tested & certified
                        </li>
                        <li className="flex items-center gap-2 font-medium">
                          <CheckCircle className="w-4 h-4 text-[#5688fb]" />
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
                  <div className="w-12 h-12 bg-[#2053db] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">5</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Repair Services</h2>
                </div>

                <div className="space-y-6">
                  <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-6 h-6 text-[#2053db] mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2 text-lg">Back Up Your Data!</h4>
                        <p className="text-gray-700 font-medium">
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
                        {[
                          { num: '1', title: 'Free Diagnostic', desc: 'We check what\'s wrong' },
                          { num: '2', title: 'Get Quote', desc: 'Transparent pricing' },
                          { num: '3', title: 'You Approve', desc: 'No surprises' },
                          { num: '4', title: 'We Fix It', desc: 'Expert repair' },
                        ].map((step) => (
                          <div key={step.num} className="flex gap-3">
                            <div className="w-8 h-8 bg-[#2053db] rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-white font-bold text-sm">{step.num}</span>
                            </div>
                            <div>
                              <div className="font-semibold text-gray-900">{step.title}</div>
                              <div className="text-sm text-gray-600">{step.desc}</div>
                            </div>
                          </div>
                        ))}
                        <div className="flex gap-3">
                          <div className="w-8 h-8 bg-[#5688fb] rounded-full flex items-center justify-center flex-shrink-0">
                            <CheckCircle className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900">All Done!</div>
                            <div className="text-sm text-gray-600">Tested & ready</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                      <h3 className="font-bold text-gray-900 mb-4 text-lg">90-Day Warranty</h3>
                      <ul className="space-y-3 text-gray-800 font-medium">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-[#2053db]" />
                          Same issue? We fix it free
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-[#2053db]" />
                          Original parts only
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-[#2053db]" />
                          Quality guaranteed
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-[#2053db]" />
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
                  <div className="w-12 h-12 bg-[#5688fb] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">6</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Damage & Liability</h2>
                </div>

                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                  <div className="space-y-4 text-gray-900 font-medium">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-6 h-6 text-gray-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Physical Damage</h4>
                        <p>Cracked screen, water damage, or physical harm? You'll be charged repair/replacement costs.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-6 h-6 text-gray-600 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">Lost or Stolen</h4>
                        <p>If the device is lost or stolen, full device value will be charged. Keep it safe!</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-[#2053db] mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-[#2053db] mb-1">Normal Wear & Tear</h4>
                        <p>Minor scratches from regular use? No worries, that's on us!</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Cancellation */}
              <section id="cancellation" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-[#2053db] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">7</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Cancellation Policy</h2>
                </div>

                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-bold text-[#2053db] mb-2">Rentals</h4>
                      <p className="text-gray-900 font-medium">Cancel before delivery for full refund. After delivery? No refunds, but you can return early (no partial refunds).</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2053db] mb-2">Sales</h4>
                      <p className="text-gray-900 font-medium">7-day return policy for new devices (unopened box). Refurbished devices are final sale unless defective.</p>
                    </div>
                    <div>
                      <h4 className="font-bold text-[#2053db] mb-2">Repairs</h4>
                      <p className="text-gray-900 font-medium">Cancel before we start work for full refund. After work begins, you pay for completed work.</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Final Notice */}
              <div className="bg-gradient-to-r from-gray-900 to-[#2053db] text-white rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-[#2053db]" />
                </div>
                <h3 className="text-2xl font-bold mb-3">Your Trust = Our Mission</h3>
                <p className="text-blue-200 text-lg font-medium mb-6">
                  We're here to make tech easy and stress-free. Questions? Our team is always ready to help!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="mailto:info@auratechservices.in"
                    className="inline-block px-8 py-3 bg-white text-[#2053db] font-bold rounded-full hover:bg-gray-100 transition-all duration-150"
                  >
                    Email Us
                  </a>
                  <a
                    href="tel:+918369881746"
                    className="inline-block px-8 py-3 bg-[#5688fb] text-white font-bold rounded-full hover:bg-[#4578eb] transition-all duration-150"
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
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-[#2053db] font-bold rounded-full border-2 border-[#2053db] hover:bg-[#2053db] hover:text-white transition-all duration-150"
          >
            <ArrowRight className="w-5 h-5 rotate-180" />
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
};

export default TermsAndConditions;
