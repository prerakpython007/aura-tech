"use client";
import React from "react";
import { Truck, Package, Clock, MapPin, CheckCircle, AlertCircle, Phone, Mail, ArrowRight, Shield, Calendar, CreditCard, Home } from "lucide-react";

const ShippingPolicy = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const tableOfContents = [
    { id: 'overview', title: 'Overview', icon: Truck },
    { id: 'delivery-areas', title: 'Delivery Areas', icon: MapPin },
    { id: 'shipping-options', title: 'Shipping Options', icon: Package },
    { id: 'delivery-timeline', title: 'Delivery Timeline', icon: Clock },
    { id: 'shipping-costs', title: 'Shipping Costs', icon: CreditCard },
    { id: 'order-tracking', title: 'Order Tracking', icon: Shield },
    { id: 'international', title: 'International Shipping', icon: Globe },
    { id: 'contact', title: 'Contact Support', icon: Phone }
  ];

  const shippingOptions = [
    {
      icon: Truck,
      title: "Standard Delivery",
      duration: "3-5 business days",
      cost: "₹99 or Free*",
      features: ["Trackable shipping", "Signature required", "Insurance included"],
      color: "blue"
    },
    {
      icon: Clock,
      title: "Express Delivery",
      duration: "1-2 business days",
      cost: "₹199",
      features: ["Priority handling", "Real-time tracking", "Guanteed delivery"],
      color: "green"
    },
    {
      icon: Home,
      title: "Same Day Delivery",
      duration: "Within 24 hours",
      cost: "₹299",
      features: ["Mumbai only", "4-hour slots", "Direct handover"],
      color: "purple"
    }
  ];

  const deliveryAreas = [
    {
      zone: "Zone A - Mumbai",
      cities: ["Mumbai", "Thane", "Navi Mumbai", "Panvel"],
      delivery: "1-2 days",
      cost: "Free above ₹5000"
    },
    {
      zone: "Zone B - Metro Cities",
      cities: ["Delhi", "Bangalore", "Chennai", "Hyderabad", "Pune"],
      delivery: "2-4 days",
      cost: "₹149"
    },
    {
      zone: "Zone C - Tier 2 Cities",
      cities: ["Ahmedabad", "Kolkata", "Lucknow", "Jaipur", "Chandigarh"],
      delivery: "3-5 days",
      cost: "₹199"
    },
    {
      zone: "Zone D - Rest of India",
      cities: ["All other cities & towns"],
      delivery: "5-7 days",
      cost: "₹249"
    }
  ];

  const timelineSteps = [
    {
      time: "Within 24 hours",
      title: "Order Processing",
      description: "Order verification and payment confirmation",
      status: "completed"
    },
    {
      time: "1-2 days",
      title: "Quality Check & Packaging",
      description: "Device testing and secure packaging",
      status: "completed"
    },
    {
      time: "Same day",
      title: "Dispatch & Tracking",
      description: "Shipment dispatch with tracking details",
      status: "current"
    },
    {
      time: "As per shipping",
      title: "In Transit",
      description: "Your order is on the way to you",
      status: "pending"
    },
    {
      time: "Delivery day",
      title: "Delivery & Inspection",
      description: "Safe delivery with inspection opportunity",
      status: "pending"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-[#2053db] border-blue-200",
      green: "bg-blue-100 text-[#2053db] border-blue-200",
      purple: "bg-blue-100 text-[#5688fb] border-blue-200",
      red: "bg-gray-100 text-gray-600 border-gray-200",
      orange: "bg-blue-100 text-[#2053db] border-blue-200"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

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
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Truck className="w-5 h-5 text-white" />
            </div>
            <span className="text-gray-700 font-semibold">Fast & Reliable Shipping</span>
          </div>

          <div className="flex items-center justify-center gap-2 md:gap-4 mb-6">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000] leading-tight">
              Shipping <span className="text-[#2053db]">Policy</span>
            </h1>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We deliver laptops and iPhones across India with care and precision.
            Your devices are handled with the utmost security and delivered right to your doorstep.
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap justify-center gap-8 mt-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#2053db]">Pan India</div>
              <div className="text-sm text-gray-500">Delivery Coverage</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#5688fb]">1-7 Days</div>
              <div className="text-sm text-gray-500">Delivery Timeline</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#2053db]">Free*</div>
              <div className="text-sm text-gray-500">Above ₹5000</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Table of Contents Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Package className="w-5 h-5 text-blue-500" />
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

              {/* Shipping Alert */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Truck className="w-4 h-4 text-[#2053db]" />
                    <span className="font-semibold text-[#2053db] text-sm">Live Tracking</span>
                  </div>
                  <p className="text-gray-700 text-xs">
                    All shipments include real-time tracking and delivery updates.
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
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">1</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Shipping Overview</h2>
                </div>
                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    At <strong className="text-blue-600">Auratech</strong>, we understand that timely and secure delivery is crucial when it comes to
                    laptops and iPhones. Our shipping policy is designed to ensure your devices reach you
                    safely and on time, every time.
                  </p>
                </div>

                {/* Key Features */}
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                  <div className="text-center p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                    <Shield className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">Secure Packaging</h3>
                    <p className="text-gray-600 text-sm">Anti-static and shock-absorbent materials</p>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                    <CheckCircle className="w-8 h-8 text-[#2053db] mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">Quality Checked</h3>
                    <p className="text-gray-600 text-sm">Every device tested before dispatch</p>
                  </div>
                  <div className="text-center p-6 bg-white rounded-2xl border border-gray-200 shadow-sm">
                    <Phone className="w-8 h-8 text-[#5688fb] mx-auto mb-3" />
                    <h3 className="font-semibold text-gray-900 mb-2">SMS Updates</h3>
                    <p className="text-gray-600 text-sm">Real-time delivery notifications</p>
                  </div>
                </div>
              </section>

              {/* Delivery Areas */}
              <section id="delivery-areas" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2053db] to-[#5688fb] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">2</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Delivery Areas & Zones</h2>
                </div>

                <div className="grid gap-6">
                  {deliveryAreas.map((area, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg mb-2">{area.zone}</h3>
                          <p className="text-gray-600 text-sm mb-2">{area.cities.join(", ")}</p>
                        </div>
                        <div className="flex gap-6 text-sm">
                          <div className="text-center">
                            <div className="font-semibold text-gray-900">{area.delivery}</div>
                            <div className="text-gray-500">Delivery</div>
                          </div>
                          <div className="text-center">
                            <div className="font-semibold text-blue-600">{area.cost}</div>
                            <div className="text-gray-500">Shipping Cost</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mt-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-yellow-800 mb-2">Remote Area Delivery</h4>
                      <p className="text-yellow-700 text-sm">
                        For delivery to remote or hard-to-reach areas, additional delivery time of 2-3 days may be required.
                        Our customer support team will contact you if your location falls under this category.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Shipping Options */}
              <section id="shipping-options" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#5688fb] to-[#2053db] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">3</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Shipping Options</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {shippingOptions.map((option, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300">
                      <div className={`w-12 h-12 ${getColorClasses(option.color)} rounded-xl flex items-center justify-center mb-4`}>
                        <option.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-semibold text-gray-900 text-lg mb-2">{option.title}</h3>
                      <div className="flex items-center gap-2 mb-3">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span className="text-sm font-medium text-gray-700">{option.duration}</span>
                      </div>
                      <div className="text-xl font-bold text-blue-600 mb-4">{option.cost}</div>
                      <ul className="space-y-2">
                        {option.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center gap-2 text-sm text-gray-600">
                            <CheckCircle className="w-4 h-4 text-[#2053db]" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Delivery Timeline */}
              <section id="delivery-timeline" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2053db] to-[#5688fb] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">4</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Delivery Timeline</h2>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <div className="space-y-6">
                    {timelineSteps.map((step, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${step.status === 'completed' ? 'bg-blue-100 text-[#2053db]' :
                          step.status === 'current' ? 'bg-blue-100 text-[#5688fb]' :
                            'bg-gray-100 text-gray-400'
                          }`}>
                          {step.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <span className="font-semibold">{index + 1}</span>
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                            <h4 className="font-semibold text-gray-900">{step.title}</h4>
                            <span className="text-sm text-blue-600 font-medium">{step.time}</span>
                          </div>
                          <p className="text-gray-600 text-sm">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Shipping Costs */}
              <section id="shipping-costs" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#5688fb] to-[#2053db] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">5</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Shipping Costs</h2>
                </div>

                <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-4">Free Shipping Eligibility</h3>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#2053db] mt-1 flex-shrink-0" />
                          <span>All orders above ₹5000</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#2053db] mt-1 flex-shrink-0" />
                          <span>Corporate bulk orders</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-[#2053db] mt-1 flex-shrink-0" />
                          <span>Repeat customers (3+ orders)</span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-4">Additional Charges</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex justify-between">
                          <span>Cash on Delivery:</span>
                          <span className="font-semibold">+ ₹50</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sunday/Holiday Delivery:</span>
                          <span className="font-semibold">+ ₹100</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Specific Time Slot:</span>
                          <span className="font-semibold">+ ₹150</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Contact Support */}
              <section id="contact" className="scroll-mt-32">
                <div className="bg-gradient-to-r from-gray-900 to-[#2053db] text-white rounded-2xl p-8">
                  <div className="text-center mb-6">
                    <Truck className="w-12 h-12 text-blue-300 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Shipping Questions?</h3>
                    <p className="text-blue-200">Our logistics team is here to ensure smooth delivery of your order.</p>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div>
                      <Phone className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <div className="text-blue-400 font-semibold">+91 83698 81746</div>
                      <div className="text-blue-300 text-sm">Call for delivery updates</div>
                    </div>
                    <div>
                      <Mail className="w-6 h-6 text-[#5688fb] mx-auto mb-2" />
                      <div className="text-[#5688fb] font-semibold">support@auratechservices.in</div>
                      <div className="text-blue-300 text-sm">Email for tracking issues</div>
                    </div>
                    <div>
                      <Clock className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <div className="text-blue-400 font-semibold">8 AM - 8 PM</div>
                      <div className="text-blue-300 text-sm">Delivery support hours</div>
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

// Add the missing Globe icon component
const Globe = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default ShippingPolicy;