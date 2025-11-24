"use client";
import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, CheckCircle } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });

      // Reset success message after 3 seconds
      setTimeout(() => setSubmitStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white pt-32 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
              Get in <span className="text-[#2053db]">Touch</span>
            </h1>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question or need assistance? We're here to help! Reach out to us and we'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {/* Contact Information Cards */}
          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2053db] to-[#25a9ff] rounded-lg flex items-center justify-center mb-4">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Call Us</h3>
            <p className="text-sm text-gray-500 mb-3">Mon-Sat from 9am to 8pm</p>
            <a href="tel:+919967917846" className="text-[#2053db] font-semibold hover:underline text-sm">
              +91 83698 81746
            </a>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
            <div className="w-12 h-12 bg-gradient-to-br from-[#10b981] to-[#34d399] rounded-lg flex items-center justify-center mb-4">
              <Mail className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Email Us</h3>
            <p className="text-sm text-gray-500 mb-3">We'll respond within 24 hours</p>
            <a href="mailto:info@auratechservices.in" className="text-[#2053db] font-semibold hover:underline break-all text-sm">
              info@auratechservices.in
            </a>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100">
            <div className="w-12 h-12 bg-gradient-to-br from-[#ef4444] to-[#f87171] rounded-lg flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Visit Us</h3>
            <p className="text-sm text-gray-500 mb-3">Come say hello at our office</p>
            <p className="text-gray-700 text-sm font-medium">
              Panvel, Navi Mumbai,<br />Maharashtra, India
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-[#25a9ff] to-[#2053db] rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Send us a Message</h2>
                <p className="text-sm text-gray-500">Fill out the form below</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-b-2 border-gray-300 rounded-none focus:outline-none focus:border-[#2053db] transition-all bg-transparent"
                  placeholder="John Doe"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-b-2 border-gray-300 rounded-none focus:outline-none focus:border-[#2053db] transition-all bg-transparent"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-b-2 border-gray-300 rounded-none focus:outline-none focus:border-[#2053db] transition-all bg-transparent"
                    placeholder="+91 83698 81746"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject *
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border-b-2 border-gray-300 rounded-none focus:outline-none focus:border-[#2053db] transition-all bg-transparent"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="sales">Sales & Pricing</option>
                  <option value="rental">Rental Services</option>
                  <option value="repair">Repair Services</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-b-2 border-gray-300 rounded-none focus:outline-none focus:border-[#2053db] transition-all resize-none bg-transparent"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              {submitStatus === "success" && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <p className="text-green-700 font-medium text-sm">
                    Message sent successfully! We'll get back to you soon.
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 bg-[#2053db] text-white font-bold text-lg rounded-xl border-[3px] border-black shadow-[6px_6px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_#000] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Additional Info & Map */}
          <div className="space-y-8">
            {/* Business Hours */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-[#f59e0b] rounded-full flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">Business Hours</h2>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-semibold text-gray-900">Monday - Friday</span>
                  <span className="text-gray-600">9:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-semibold text-gray-900">Saturday</span>
                  <span className="text-gray-600">10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-semibold text-gray-900">Sunday</span>
                  <span className="text-red-600 font-semibold">Closed</span>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100">
              <div className="bg-gray-100 h-[300px] flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#2053db]/10 to-[#25a9ff]/10"></div>
                <div className="relative z-10 text-center p-6">
                  <MapPin className="w-16 h-16 text-[#2053db] mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Find Us Here</h3>
                  <p className="text-gray-600 mb-4">Visit our store for personalized assistance</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-3 bg-[#2053db] text-white font-semibold rounded-full border-[3px] border-black shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all duration-150"
                  >
                    Open in Maps
                  </a>
                </div>
              </div>
            </div>

            {/* FAQ Quick Links */}
            <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="text-lg font-bold text-gray-900 mb-3">Quick Links</h3>
              <div className="space-y-2">
                <a href="#" className="block text-[#2053db] font-semibold hover:underline">
                  📖 FAQs
                </a>
                <a href="#" className="block text-[#2053db] font-semibold hover:underline">
                  📦 Shipping & Returns
                </a>
                <a href="#" className="block text-[#2053db] font-semibold hover:underline">
                  🔧 Repair Services
                </a>
                <a href="#" className="block text-[#2053db] font-semibold hover:underline">
                  💼 Bulk Orders
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;