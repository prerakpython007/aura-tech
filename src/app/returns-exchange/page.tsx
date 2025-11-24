"use client";
import React from "react";
import { RefreshCw, Package, Clock, CheckCircle, XCircle, AlertCircle, Truck, Phone, Mail, ArrowRight, Shield, Calendar } from "lucide-react";

const ReturnsExchange = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const tableOfContents = [
    { id: 'overview', title: 'Overview', icon: Package },
    { id: 'eligibility', title: 'Eligibility', icon: CheckCircle },
    { id: 'process', title: 'Return Process', icon: RefreshCw },
    { id: 'exchange', title: 'Exchange Policy', icon: Truck },
    { id: 'refunds', title: 'Refunds', icon: Shield },
    { id: 'non-returnable', title: 'Non-Returnable', icon: XCircle },
    { id: 'contact', title: 'Contact Support', icon: Phone }
  ];

  const returnReasons = [
    {
      icon: CheckCircle,
      title: "Defective Product",
      description: "Manufacturing defects or hardware issues",
      timeframe: "7 days",
      color: "green"
    },
    {
      icon: CheckCircle,
      title: "Wrong Item",
      description: "Received different product than ordered",
      timeframe: "3 days",
      color: "blue"
    },
    {
      icon: CheckCircle,
      title: "Damaged Delivery",
      description: "Product damaged during shipping",
      timeframe: "24 hours",
      color: "purple"
    }
  ];

  const nonReturnableItems = [
    {
      icon: XCircle,
      title: "Opened Software",
      description: "Software products with opened seal",
      color: "red"
    },
    {
      icon: XCircle,
      title: "Personalized Items",
      description: "Custom configured or personalized devices",
      color: "red"
    },
    {
      icon: XCircle,
      title: "Accessories (Used)",
      description: "Used cables, adapters, or peripherals",
      color: "red"
    },
    {
      icon: XCircle,
      title: "Rental Devices",
      description: "Devices from rental services",
      color: "red"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      green: "bg-blue-100 text-[#2053db] border-blue-200",
      blue: "bg-blue-100 text-[#2053db] border-blue-200",
      purple: "bg-blue-100 text-[#5688fb] border-blue-200",
      red: "bg-gray-100 text-gray-600 border-gray-200",
      orange: "bg-blue-100 text-[#2053db] border-blue-200"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const processSteps = [
    {
      step: 1,
      title: "Contact Support",
      description: "Reach out within eligible timeframe",
      icon: Phone,
      color: "blue"
    },
    {
      step: 2,
      title: "Get RMA Number",
      description: "Receive Return Authorization number",
      icon: CheckCircle,
      color: "purple"
    },
    {
      step: 3,
      title: "Package Product",
      description: "Include all original items and packaging",
      icon: Package,
      color: "green"
    },
    {
      step: 4,
      title: "Ship to Auratech",
      description: "Use provided shipping label",
      icon: Truck,
      color: "orange"
    },
    {
      step: 5,
      title: "Inspection & Processing",
      description: "Quality check and approval",
      icon: Shield,
      color: "indigo"
    },
    {
      step: 6,
      title: "Refund/Exchange",
      description: "Complete within 7 business days",
      icon: RefreshCw,
      color: "teal"
    }
  ];

  return (
    <main className="min-h-screen bg-gray-100 pt-28 pb-16 px-4">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-200/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-3 border border-gray-200/50 shadow-sm mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2053db] to-[#5688fb] rounded-xl flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <span className="text-gray-700 font-semibold">Hassle-Free Returns & Exchanges</span>
          </div>

          <div className="flex items-center justify-center gap-2 md:gap-4 mb-6">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000] leading-tight">
              Returns & <span className="text-[#2053db]">Exchange</span>
            </h1>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We stand behind our products. Our straightforward return and exchange policy ensures
            your complete satisfaction with every purchase from Auratech.
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#2053db]">7 Days</div>
              <div className="text-sm text-gray-500">Return Window</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#5688fb]">100%</div>
              <div className="text-sm text-gray-500">Refund Guarantee</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#2053db]">Free</div>
              <div className="text-sm text-gray-500">Return Shipping</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Table of Contents Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-[#2053db]" />
                Quick Navigation
              </h3>
              <nav className="space-y-2">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-3 py-2 rounded-lg text-gray-600 hover:text-[#2053db] hover:bg-blue-50 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="flex-1 text-sm">{item.title}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-200" />
                  </button>
                ))}
              </nav>

              {/* Quick Help */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="w-4 h-4 text-[#2053db]" />
                    <span className="font-semibold text-[#2053db] text-sm">Need Quick Help?</span>
                  </div>
                  <p className="text-gray-700 text-xs">
                    Contact our support team for immediate assistance with returns and exchanges.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-gray-200/50 p-8 md:p-12">
              {/* Overview */}
              <section id="overview" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2053db] to-[#5688fb] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">1</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Policy Overview</h2>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    At <strong className="text-[#2053db]">Auratech</strong>, we want you to be completely satisfied with your purchase.
                    Our return and exchange policy is designed to be fair, transparent, and customer-friendly.
                  </p>
                </div>

                {/* Key Points */}
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="text-center p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                    <Calendar className="w-8 h-8 text-[#2053db] mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">7-Day Window</h3>
                    <p className="text-gray-600 text-sm">Return eligible items within 7 days of delivery</p>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                    <Shield className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">Full Refund</h3>
                    <p className="text-gray-600 text-sm">100% refund for eligible returns</p>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                    <Truck className="w-8 h-8 text-[#5688fb] mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">Free Returns</h3>
                    <p className="text-gray-600 text-sm">Free return shipping for defective products</p>
                  </div>
                </div>
              </section>

              {/* Eligibility */}
              <section id="eligibility" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">2</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Return Eligibility</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  {returnReasons.map((reason, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className={`w-12 h-12 ${getColorClasses(reason.color)} rounded-xl flex items-center justify-center mb-4`}>
                        <reason.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">{reason.title}</h3>
                      <p className="text-gray-600 text-sm mb-3">{reason.description}</p>
                      <div className="inline-flex items-center gap-1 bg-gray-100 rounded-full px-3 py-1">
                        <Clock className="w-3 h-3 text-gray-600" />
                        <span className="text-xs font-medium text-gray-700">{reason.timeframe}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-blue-800 mb-2">Condition Requirements</h4>
                      <ul className="text-blue-700 text-sm space-y-1">
                        <li>• Product must be in original condition with all accessories</li>
                        <li>• Original packaging must be intact</li>
                        <li>• All manufacturer seals and labels must be unbroken</li>
                        <li>• Return request must be initiated within eligible timeframe</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Return Process */}
              <section id="process" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#5688fb] to-[#2053db] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">3</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Return Process</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {processSteps.map((step) => (
                    <div key={step.step} className="text-center">
                      <div className={`w-16 h-16 ${getColorClasses(step.color)} rounded-2xl flex items-center justify-center mx-auto mb-4 relative`}>
                        <step.icon className="w-6 h-6" />
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-xs font-bold text-gray-700">{step.step}</span>
                        </div>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600 text-sm">{step.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Exchange Policy */}
              <section id="exchange" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2053db] to-[#5688fb] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">4</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Exchange Policy</h2>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-4">Quick Exchanges</h3>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#2053db] mt-1 flex-shrink-0" />
                          <span>Same model exchanges processed within 24 hours</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#2053db] mt-1 flex-shrink-0" />
                          <span>Different model exchanges may require price adjustment</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#2053db] mt-1 flex-shrink-0" />
                          <span>Free exchange shipping for defective products</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-4">Exchange Timeframe</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between">
                          <span>Same Model:</span>
                          <span className="font-semibold">1-2 business days</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Different Model:</span>
                          <span className="font-semibold">3-5 business days</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Out of Stock:</span>
                          <span className="font-semibold">Refund offered</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Non-Returnable Items */}
              <section id="non-returnable" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-700 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">5</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Non-Returnable Items</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {nonReturnableItems.map((item, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-gray-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      </div>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Contact Support */}
              <section id="contact" className="scroll-mt-32">
                <div className="bg-gradient-to-r from-gray-900 to-[#2053db] text-white rounded-2xl p-8">
                  <div className="text-center mb-6">
                    <Phone className="w-12 h-12 text-blue-300 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Need Help with Returns?</h3>
                    <p className="text-blue-200">Our support team is here to assist you with any return or exchange questions.</p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div>
                      <Phone className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <div className="text-blue-400 font-semibold">+91 83698 81746</div>
                      <div className="text-blue-300 text-sm">Call for quick assistance</div>
                    </div>
                    <div>
                      <Mail className="w-6 h-6 text-[#5688fb] mx-auto mb-2" />
                      <div className="text-[#5688fb] font-semibold">support@auratechservices.in</div>
                      <div className="text-blue-300 text-sm">Email for documentation</div>
                    </div>
                    <div>
                      <Clock className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <div className="text-blue-400 font-semibold">9 AM - 8 PM</div>
                      <div className="text-blue-300 text-sm">Mon-Sat Support Hours</div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ReturnsExchange;