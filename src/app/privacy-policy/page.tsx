"use client";
import React from "react";
import { Shield, Lock, Eye, User, FileText, Database, Mail, Phone, ArrowRight, CheckCircle, AlertCircle, Server } from "lucide-react";

const PrivacyPolicy = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const tableOfContents = [
    { id: 'introduction', title: 'Introduction', icon: FileText },
    { id: 'information', title: 'Information We Collect', icon: Database },
    { id: 'usage', title: 'How We Use Information', icon: Eye },
    { id: 'sharing', title: 'Information Sharing', icon: User },
    { id: 'security', title: 'Data Security', icon: Lock },
    { id: 'rights', title: 'Your Rights', icon: Shield },
    { id: 'cookies', title: 'Cookies & Tracking', icon: Server },
    { id: 'contact', title: 'Contact Us', icon: Mail }
  ];

  const dataTypes = [
    {
      icon: User,
      title: "Personal Information",
      items: ["Name", "Email", "Phone", "Address"],
      color: "blue"
    },
    {
      icon: FileText,
      title: "Rental Information",
      items: ["ID Proof", "Rental History", "Payment Details"],
      color: "green"
    },
    {
      icon: Database,
      title: "Device Information",
      items: ["Device Type", "Serial Numbers", "Repair History"],
      color: "purple"
    },
    {
      icon: Server,
      title: "Technical Data",
      items: ["IP Address", "Browser Type", "Usage Analytics"],
      color: "orange"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "from-blue-500 to-blue-600",
      green: "from-green-500 to-green-600",
      purple: "from-purple-500 to-purple-600",
      orange: "from-orange-500 to-orange-600"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/20 to-purple-50/20 pt-28 pb-16 px-4">
      {/* Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-3 border border-gray-200/50 shadow-sm mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <span className="text-gray-700 font-semibold">Privacy & Data Protection</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Privacy <span className="text-transparent bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text">Policy</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Your privacy is our priority. This policy explains how Auratech collects, uses, and protects 
            your personal information when you use our rental, sales, and repair services.
          </p>

          {/* Last Updated */}
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-gray-200/50 mt-6">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Table of Contents Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/50 shadow-lg">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-purple-500" />
                Quick Navigation
              </h3>
              <nav className="space-y-2">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-3 py-2 rounded-lg text-gray-600 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200 flex items-center gap-2 group"
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="flex-1 text-sm">{item.title}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all duration-200" />
                  </button>
                ))}
              </nav>

              {/* Data Protection Badge */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="font-semibold text-green-800 text-sm">Your Data is Protected</span>
                  </div>
                  <p className="text-green-700 text-xs">
                    We use industry-standard security measures to protect your personal information.
                  </p>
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
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">1</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Introduction</h2>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100">
                  <p className="text-gray-700 leading-relaxed text-lg">
                    At <strong className="text-purple-600">Auratech</strong>, we are committed to protecting your privacy and ensuring the security of your personal information. 
                    This Privacy Policy applies to all our services including laptop and iPhone rentals, sales, and repairs.
                  </p>
                </div>
              </section>

              {/* Information We Collect */}
              <section id="information" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">2</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Information We Collect</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {dataTypes.map((type, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-300">
                      <div className={`w-12 h-12 ${getColorClasses(type.color)} rounded-xl flex items-center justify-center mb-4`}>
                        <type.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-3">{type.title}</h3>
                      <ul className="space-y-2">
                        {type.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-center gap-2 text-sm text-gray-600">
                            <div className={`w-1.5 h-1.5 rounded-full ${
                              type.color === 'blue' ? 'bg-blue-500' :
                              type.color === 'green' ? 'bg-green-500' :
                              type.color === 'purple' ? 'bg-purple-500' : 'bg-orange-500'
                            }`}></div>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-yellow-800 mb-2">Sensitive Information</h4>
                      <p className="text-yellow-700 text-sm">
                        We never store sensitive financial information like complete credit card numbers. 
                        All payments are processed through secure, PCI-compliant payment gateways.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* How We Use Information */}
              <section id="usage" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">3</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">How We Use Your Information</h2>
                </div>

                <div className="space-y-4">
                  {[
                    { title: "Service Delivery", desc: "To process rentals, sales, and repairs" },
                    { title: "Customer Support", desc: "To provide technical assistance and resolve issues" },
                    { title: "Communication", desc: "To send service updates and important notices" },
                    { title: "Improvement", desc: "To enhance our services and user experience" },
                    { title: "Security", desc: "To protect against fraud and unauthorized access" },
                    { title: "Legal Compliance", desc: "To meet regulatory requirements" }
                  ].map((use, index) => (
                    <div key={index} className="flex items-start gap-4 bg-white rounded-xl p-4 border border-gray-200">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{use.title}</h4>
                        <p className="text-gray-600 text-sm">{use.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Information Sharing */}
              <section id="sharing" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">4</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Information Sharing</h2>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-200">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3 text-green-600">When We Share</h3>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          With your explicit consent
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          With service providers (payment processors)
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          For legal compliance
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3 text-red-600">When We Don't Share</h3>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-red-500" />
                          With third-party advertisers
                        </li>
                        <li className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-red-500" />
                          For marketing without consent
                        </li>
                        <li className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-red-500" />
                          Personal data for unauthorized purposes
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Data Security */}
              <section id="security" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">5</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Data Security</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-red-50 rounded-xl p-6 border border-red-200 text-center">
                    <Lock className="w-8 h-8 text-red-500 mx-auto mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Encryption</h4>
                    <p className="text-red-700 text-sm">All data encrypted in transit and at rest</p>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-6 border border-blue-200 text-center">
                    <Shield className="w-8 h-8 text-blue-500 mx-auto mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Access Control</h4>
                    <p className="text-blue-700 text-sm">Strict access controls and authentication</p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6 border border-green-200 text-center">
                    <Database className="w-8 h-8 text-green-500 mx-auto mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-2">Regular Audits</h4>
                    <p className="text-green-700 text-sm">Regular security assessments and updates</p>
                  </div>
                </div>
              </section>

              {/* Your Rights */}
              <section id="rights" className="mb-16 scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">6</span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Your Rights</h2>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-100">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Access & Control</h3>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>✓ Access your personal data</li>
                        <li>✓ Correct inaccurate information</li>
                        <li>✓ Delete your personal data</li>
                        <li>✓ Export your data</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-3">Preferences</h3>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>✓ Opt-out of marketing</li>
                        <li>✓ Manage cookie preferences</li>
                        <li>✓ Withdraw consent</li>
                        <li>✓ File complaints</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </section>

              {/* Contact Information */}
              <section id="contact" className="scroll-mt-32">
                <div className="bg-gradient-to-r from-gray-900 to-purple-900 text-white rounded-2xl p-8">
                  <div className="text-center mb-6">
                    <Mail className="w-12 h-12 text-purple-300 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">Questions About Privacy?</h3>
                    <p className="text-purple-200">We're here to help you understand our privacy practices.</p>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6 text-center">
                    <div>
                      <Phone className="w-6 h-6 text-green-400 mx-auto mb-2" />
                      <div className="text-green-400 font-semibold">+91 83698 81746</div>
                      <div className="text-purple-300 text-sm">Call us anytime</div>
                    </div>
                    <div>
                      <Mail className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <div className="text-blue-400 font-semibold">info@auratechservices.in</div>
                      <div className="text-purple-300 text-sm">Email us 24/7</div>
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

export default PrivacyPolicy;