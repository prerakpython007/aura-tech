"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Shield, Headphones, Zap, Award, Star, Users, CheckCircle, ChevronDown, Quote } from "lucide-react";

const AboutPage = () => {
  const [counts, setCounts] = useState({ customers: 0, devices: 0, satisfaction: 0 });
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const [timelineProgress, setTimelineProgress] = useState(0);

  // Counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCounters = () => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;

      setCounts({
        customers: Math.floor(10000 * progress),
        devices: Math.floor(5000 * progress),
        satisfaction: Math.floor(98 * progress),
      });

      if (step >= steps) {
        clearInterval(timer);
        setCounts({ customers: 10000, devices: 5000, satisfaction: 98 });
      }
    }, interval);
  };

  // Timeline scroll animation
  useEffect(() => {
    const handleScroll = () => {
      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const timelineHeight = timelineRef.current.offsetHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {
          const scrolled = windowHeight - rect.top;
          const progress = Math.min(Math.max(scrolled / (timelineHeight + windowHeight), 0), 1);
          setTimelineProgress(progress * 100);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const values = [
    {
      icon: <Shield className="w-32 h-32" />,
      title: "Quality Guaranteed",
      description: "Every device is thoroughly tested and certified to meet our high standards.",
      maskColor: "bg-blue-400/70",
    },
    {
      icon: <Headphones className="w-32 h-32" />,
      title: "24/7 Support",
      description: "Our dedicated support team is always here to help you with any questions.",
      maskColor: "bg-blue-400/70",
    },
    {
      icon: <Zap className="w-32 h-32" />,
      title: "Fast Delivery",
      description: "Get your devices delivered quickly and safely to your doorstep.",
      maskColor: "bg-blue-400/70",
    },
    {
      icon: <Award className="w-32 h-32" />,
      title: "Best Prices",
      description: "Competitive pricing on all refurbished devices without compromising quality.",
      maskColor: "bg-blue-400/70",
    },
  ];

  const timeline = [
    {
      year: "2020",
      title: "The Beginning",
      description: "Aura Tech was founded with a vision to make premium technology accessible to everyone through quality refurbished devices.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop",
    },
    {
      year: "2021",
      title: "Expansion",
      description: "We expanded our operations and established partnerships with major laptop and smartphone manufacturers.",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&h=600&fit=crop",
    },
    {
      year: "2022",
      title: "Quality First",
      description: "Implemented advanced quality control processes and certification programs for all our refurbished devices.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
    },
    {
      year: "2023",
      title: "Going Global",
      description: "Reached 10,000+ happy customers and expanded our services nationwide with same-day delivery options.",
      image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&h=600&fit=crop",
    },
  ];

  return (
    <main className="w-full bg-white pt-16 md:pt-20 lg:pt-24 pb-8 md:pb-12 lg:pb-16 overflow-hidden">
      {/* Hero About Section */}
      <section className="relative max-w-7xl mx-auto px-3 md:px-4 mb-16 md:mb-24 lg:mb-32 overflow-hidden min-h-[80vh] md:min-h-screen flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Floating Circles */}
          <div className="absolute top-10 md:top-20 left-5 md:left-10 w-40 h-40 md:w-72 md:h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-10 md:bottom-20 right-5 md:right-10 w-52 h-52 md:w-96 md:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/3 w-32 h-32 md:w-64 md:h-64 bg-cyan-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-20 items-center">
          {/* Left - Text */}
          <div className="animate-fadeInUp">
            <div className="inline-block px-3 py-1.5 md:px-4 md:py-2 bg-[#2053db]/10 rounded-full mb-4 md:mb-6">
              <span className="text-[#2053db] font-semibold text-sm md:text-base">Since 2020</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2053db] to-sky-500">Us</span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-4 md:mb-6 lg:mb-8 font-medium">
              We're on a mission to make premium technology accessible to everyone through
              high-quality refurbished laptops and iPhones at unbeatable prices.
            </p>
            <p className="text-sm md:text-base lg:text-lg text-gray-500 leading-relaxed mb-6 md:mb-8 lg:mb-10">
              Every device undergoes rigorous testing and certification by our expert technicians,
              ensuring you receive a product that looks and performs like new.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 md:gap-4">
              <Link href="/buy">
                <button className="px-6 py-3 md:px-8 md:py-4 bg-[#2053db] text-white rounded-full font-semibold text-base md:text-lg border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000]">
                  Explore Products
                </button>
              </Link>
            </div>

            {/* Mini Stats */}
            <div className="flex gap-4 md:gap-6 lg:gap-8 mt-8 md:mt-10 lg:mt-12">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-[#2053db]">10K+</div>
                <div className="text-xs md:text-sm text-gray-600">Happy Customers</div>
              </div>
              <div className="border-l-2 border-gray-200 pl-4 md:pl-6 lg:pl-8">
                <div className="text-2xl md:text-3xl font-bold text-[#2053db]">5K+</div>
                <div className="text-xs md:text-sm text-gray-600">Devices Sold</div>
              </div>
              <div className="border-l-2 border-gray-200 pl-4 md:pl-6 lg:pl-8">
                <div className="text-2xl md:text-3xl font-bold text-[#2053db]">98%</div>
                <div className="text-xs md:text-sm text-gray-600">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right - Image with Abstract Shape */}
          <div className="relative h-[300px] md:h-[400px] lg:h-[500px] xl:h-[600px] -mr-0 md:-mr-4 animate-fadeInRight">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#2053db]/20 to-sky-500/20 rounded-3xl blur-3xl"></div>

            {/* Main Image */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: "polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 30%)"
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=800&fit=crop"
                alt="Aura Tech Team"
                fill
                className="object-cover"
                unoptimized
                priority
              />
            </div>

          </div>
        </div>

        {/* Custom CSS for animations */}
        <style jsx>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeInRight {
            from {
              opacity: 0;
              transform: translateX(30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }

          @keyframes float {
            0%, 100% {
              transform: translate(-50%, -50%) translateY(0px);
            }
            50% {
              transform: translate(-50%, -50%) translateY(-20px);
            }
          }

          @keyframes bounce-slow {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-10px);
            }
          }

          .animate-fadeInUp {
            animation: fadeInUp 1s ease-out;
          }

          .animate-fadeInRight {
            animation: fadeInRight 1s ease-out 0.3s both;
          }

          .animate-float {
            animation: float 6s ease-in-out infinite;
          }

          .animate-bounce-slow {
            animation: bounce-slow 3s ease-in-out infinite;
          }
        `}</style>
      </section>

      {/* Brand Logos Ticker Section */}
      <section className="w-full bg-gray-50 py-8 md:py-12 overflow-hidden">
        <div className="max-w-6xl mx-auto px-3 md:px-4">
          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-center text-gray-800 mb-6 md:mb-8">
            Trusted Partners & Brands
          </h3>
          <div className="relative">
            <div className="absolute left-0 top-0 w-16 md:w-32 h-full bg-gradient-to-r from-gray-50 to-transparent z-10" />
            <div className="overflow-hidden">
              <div className="flex animate-marquee">
                {[...Array(2)].map((_, groupIndex) => (
                  <div key={groupIndex} className="flex gap-8 md:gap-16 mr-8 md:mr-16">
                    {[
                      { name: "Acer", logo: "/brand-logos/acer.png" },
                      { name: "Alienware", logo: "/brand-logos/alienware.png" },
                      { name: "Lenovo", logo: "/brand-logos/lenovo.png" },
                      { name: "Microsoft", logo: "/brand-logos/microsoft.png" },
                      { name: "MSI", logo: "/brand-logos/msi.png" },
                      { name: "Razer", logo: "/brand-logos/razer.png" },
                      { name: "ROG", logo: "/brand-logos/rog.png" },
                      { name: "Samsung", logo: "/brand-logos/samsung.png" },
                    ].map((brand, index) => (
                      <div
                        key={index}
                        className="flex-shrink-0 px-4 py-2 md:px-8 md:py-4 bg-white rounded-lg md:rounded-xl border-2 border-gray-200"
                      >
                        <div className="relative w-16 h-8 md:w-24 md:h-12">
                          <Image
                            src={brand.logo}
                            alt={brand.name}
                            fill
                            className="object-contain grayscale"
                            unoptimized
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute right-0 top-0 w-16 md:w-32 h-full bg-gradient-to-l from-gray-50 to-transparent z-10" />
          </div>
        </div>
        <style jsx>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            animation: marquee 30s linear infinite;
          }
        `}</style>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="bg-gray-50 py-12 md:py-16 lg:py-20 mb-16 md:mb-24 lg:mb-32">
        <div className="max-w-6xl mx-auto px-3 md:px-4 text-center">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-4 md:mb-6">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
              Our Impact in <span className="text-[#2053db]">Numbers</span>
            </h2>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-10 md:mb-12 lg:mb-16 max-w-3xl mx-auto">
            Join thousands of satisfied customers who have found their perfect device with Aura Tech
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
            <div className="bg-white p-6 md:p-8 lg:p-10 rounded-xl md:rounded-2xl">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2053db] mb-2 md:mb-3">
                {counts.customers.toLocaleString()}+
              </div>
              <div className="text-base md:text-lg lg:text-xl text-gray-600 font-medium">Happy Customers</div>
            </div>
            <div className="bg-white p-6 md:p-8 lg:p-10 rounded-xl md:rounded-2xl">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2053db] mb-2 md:mb-3">
                {counts.devices.toLocaleString()}+
              </div>
              <div className="text-base md:text-lg lg:text-xl text-gray-600 font-medium">Devices Sold</div>
            </div>
            <div className="bg-white p-6 md:p-8 lg:p-10 rounded-xl md:rounded-2xl">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2053db] mb-2 md:mb-3">
                {counts.satisfaction}%
              </div>
              <div className="text-base md:text-lg lg:text-xl text-gray-600 font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Timeline */}
      <section ref={timelineRef} className="max-w-7xl mx-auto px-3 md:px-4 mb-16 md:mb-24 lg:mb-32">
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
              Our <span className="text-[#2053db]">Story</span>
            </h2>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-base md:text-lg lg:text-xl text-gray-600">The journey that shaped Aura Tech</p>
        </div>

        <div className="relative">
          {/* Timeline Line with Gradient */}
          <div className="absolute left-6 md:left-8 lg:left-1/2 top-0 bottom-0 w-0.5 md:w-1 bg-gray-200 transform lg:-translate-x-1/2">
            <div
              className="w-full transition-all duration-300 ease-out"
              style={{
                height: `${timelineProgress}%`,
                background: 'linear-gradient(to bottom, #2053db, #5578d8, #7b93e0)'
              }}
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-16 md:space-y-20 lg:space-y-24">
            {timeline.map((item, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* Year Badge */}
                <div className="absolute left-6 md:left-8 lg:left-1/2 transform lg:-translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-[#2053db] rounded-full flex items-center justify-center border-2 md:border-3 lg:border-4 border-white shadow-lg">
                    <span className="text-white font-bold text-sm md:text-base">{item.year}</span>
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right md:pr-12 lg:pr-20" : "md:pl-12 lg:pl-20"} pl-16 md:pl-0 md:max-w-md`}>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-900 mb-2 md:mb-3">{item.title}</h3>
                  <p className="text-sm md:text-base lg:text-lg text-gray-600 leading-relaxed">{item.description}</p>
                </div>

                {/* Image */}
                <div className="flex-1 w-full max-w-sm mx-auto">
                  <div className="relative h-[200px] md:h-[250px] lg:h-[300px] rounded-xl md:rounded-2xl overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values with Mask Effect */}
      <section className="bg-gray-50 py-12 md:py-16 lg:py-20 mb-16 md:mb-24 lg:mb-32">
        <div className="max-w-7xl mx-auto px-3 md:px-4">
          <div className="text-center mb-10 md:mb-12 lg:mb-16">
            <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
              <div className="w-12 h-0.5 bg-[#2053db]"></div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
                Our <span className="text-[#2053db]">Values</span>
              </h2>
              <div className="w-12 h-0.5 bg-[#2053db]"></div>
            </div>
            <p className="text-base md:text-lg lg:text-xl text-gray-600">What makes us different</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="relative h-[250px] md:h-[280px] lg:h-[300px] rounded-xl md:rounded-2xl overflow-hidden group cursor-pointer"
              >
                {/* Base Card with Text */}
                <div className="absolute inset-0 bg-white p-4 md:p-6 lg:p-8 flex flex-col items-center justify-center text-center">
                  <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-2 md:mb-3 lg:mb-4">{value.title}</h3>
                  <p className="text-sm md:text-base text-gray-600 leading-relaxed">{value.description}</p>
                </div>

                {/* Colored Mask Overlay with Icon */}
                <div
                  className={`absolute inset-0 ${value.maskColor} flex items-center justify-center transition-opacity duration-500 group-hover:opacity-0`}
                >
                  <div className="text-white scale-75 md:scale-90 lg:scale-100">{value.icon}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section - Vertical Tickers */}
      <section className="w-full bg-white py-12 md:py-16 lg:py-20 mb-16 md:mb-24 lg:mb-32">
        <div className="max-w-7xl mx-auto px-3 md:px-4">
          <div className="text-center mb-10 md:mb-12 lg:mb-16">
            <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
              <div className="w-12 h-0.5 bg-[#2053db]"></div>
              <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
                What Our <span className="text-[#2053db]">Customers</span> Say
              </h2>
              <div className="w-12 h-0.5 bg-[#2053db]"></div>
            </div>
            <p className="text-base md:text-lg lg:text-xl text-gray-600">Real experiences from our amazing community</p>
          </div>

          {/* Three Column Vertical Tickers */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
            {/* Column 1 - Scrolls Up */}
            <div className="relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-12 md:h-20 bg-gradient-to-b from-white to-transparent z-10" />
              <div className="animate-scroll-up space-y-3 md:space-y-4">
                {[...Array(2)].map((_, setIndex) => (
                  <div key={setIndex} className="space-y-3 md:space-y-4">
                    {[
                      { name: "John Smith", role: "Business Owner", text: "Aura Tech provided me with a refurbished MacBook that looks and performs like new. The savings were incredible!", rating: 5 },
                      { name: "Sarah Johnson", role: "Student", text: "Fast delivery and excellent customer service. My refurbished iPhone works perfectly. Highly recommend!", rating: 5 },
                      { name: "Michael Chen", role: "Developer", text: "Quality products at unbeatable prices. The warranty gave me peace of mind. Will definitely buy again!", rating: 5 },
                      { name: "Emily Davis", role: "Teacher", text: "Perfect for my classroom needs! Great refurbished laptops at student-friendly prices.", rating: 5 },
                    ].map((testimonial, index) => (
                      <div key={index} className="bg-gray-50 p-4 md:p-5 lg:p-6 rounded-xl md:rounded-2xl border-2 border-gray-200">
                        <Quote className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-[#2053db]/20 mb-2 md:mb-3" />
                        <div className="flex gap-0.5 md:gap-1 mb-2 md:mb-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-sm md:text-base text-gray-700 mb-3 md:mb-4 leading-relaxed italic">"{testimonial.text}"</p>
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 bg-[#2053db] rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base">
                            {testimonial.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm md:text-base">{testimonial.name}</p>
                            <p className="text-xs md:text-sm text-gray-500">{testimonial.role}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-12 md:h-20 bg-gradient-to-t from-white to-transparent z-10" />
            </div>

            {/* Column 2 - Scrolls Down */}
            <div className="relative overflow-hidden hidden md:block">
              <div className="absolute top-0 left-0 right-0 h-12 md:h-20 bg-gradient-to-b from-white to-transparent z-10" />
              <div className="animate-scroll-down space-y-3 md:space-y-4">
                {[...Array(2)].map((_, setIndex) => (
                  <div key={setIndex} className="space-y-3 md:space-y-4">
                    {[
                      { name: "David Wilson", role: "Photographer", text: "High-performance MacBook for editing! Saved thousands compared to buying new. Excellent quality!", rating: 5 },
                      { name: "Lisa Anderson", role: "Startup Founder", text: "Equipped our entire team with refurbished devices. Professional service and great bulk discounts!", rating: 5 },
                      { name: "James Taylor", role: "Student", text: "Affordable and reliable! Perfect laptop for my college assignments. Highly satisfied!", rating: 5 },
                      { name: "Rachel Green", role: "Designer", text: "Amazing refurbished iMac! Works flawlessly for all my creative projects. Great investment!", rating: 5 },
                    ].map((testimonial, index) => (
                      <div key={index} className="bg-gray-50 p-4 md:p-5 lg:p-6 rounded-xl md:rounded-2xl border-2 border-gray-200">
                        <Quote className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-[#2053db]/20 mb-2 md:mb-3" />
                        <div className="flex gap-0.5 md:gap-1 mb-2 md:mb-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-sm md:text-base text-gray-700 mb-3 md:mb-4 leading-relaxed italic">"{testimonial.text}"</p>
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 bg-[#2053db] rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base">
                            {testimonial.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm md:text-base">{testimonial.name}</p>
                            <p className="text-xs md:text-sm text-gray-500">{testimonial.role}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-12 md:h-20 bg-gradient-to-t from-white to-transparent z-10" />
            </div>

            {/* Column 3 - Scrolls Up */}
            <div className="relative overflow-hidden hidden md:block">
              <div className="absolute top-0 left-0 right-0 h-12 md:h-20 bg-gradient-to-b from-white to-transparent z-10" />
              <div className="animate-scroll-up space-y-3 md:space-y-4">
                {[...Array(2)].map((_, setIndex) => (
                  <div key={setIndex} className="space-y-3 md:space-y-4">
                    {[
                      { name: "Mark Johnson", role: "IT Manager", text: "Bulk order for our company was seamless! Every device certified and working perfectly.", rating: 5 },
                      { name: "Anna Martinez", role: "Content Creator", text: "Perfect MacBook Pro for video editing! Can't believe the price for this quality!", rating: 5 },
                      { name: "Chris Brown", role: "Engineer", text: "Powerful refurbished workstation! Runs all my CAD software smoothly. Great deal!", rating: 5 },
                      { name: "Sophie Lee", role: "Accountant", text: "Reliable laptop for all my business needs. Fast delivery and excellent support team!", rating: 5 },
                    ].map((testimonial, index) => (
                      <div key={index} className="bg-gray-50 p-4 md:p-5 lg:p-6 rounded-xl md:rounded-2xl border-2 border-gray-200">
                        <Quote className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-[#2053db]/20 mb-2 md:mb-3" />
                        <div className="flex gap-0.5 md:gap-1 mb-2 md:mb-3">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 md:w-4 md:h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                        <p className="text-sm md:text-base text-gray-700 mb-3 md:mb-4 leading-relaxed italic">"{testimonial.text}"</p>
                        <div className="flex items-center gap-2 md:gap-3">
                          <div className="w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10 bg-[#2053db] rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base">
                            {testimonial.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm md:text-base">{testimonial.name}</p>
                            <p className="text-xs md:text-sm text-gray-500">{testimonial.role}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-12 md:h-20 bg-gradient-to-t from-white to-transparent z-10" />
            </div>
          </div>
        </div>

        {/* Testimonial Ticker Styles */}
        <style jsx>{`
          @keyframes scroll-up {
            0% {
              transform: translateY(0);
            }
            100% {
              transform: translateY(-50%);
            }
          }

          @keyframes scroll-down {
            0% {
              transform: translateY(-50%);
            }
            100% {
              transform: translateY(0);
            }
          }

          .animate-scroll-up {
            animation: scroll-up 30s linear infinite;
          }

          .animate-scroll-down {
            animation: scroll-down 30s linear infinite;
          }
        `}</style>
      </section>


      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-3 md:px-4 py-12 md:py-16 lg:py-20 mb-16 md:mb-24 lg:mb-32">
        <div className="text-center mb-10 md:mb-12 lg:mb-16">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
              Frequently Asked <span className="text-[#2053db]">Questions</span>
            </h2>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-base md:text-lg lg:text-xl text-gray-600">Everything you need to know about Aura Tech</p>
        </div>

        <div className="space-y-3 md:space-y-4">
          {[
            {
              question: "What does 'refurbished' mean?",
              answer: "Refurbished devices are pre-owned products that have been professionally restored to like-new condition. Each device undergoes thorough testing, repairs if needed, and cleaning."
            },
            {
              question: "Do refurbished devices come with warranty?",
              answer: "Yes! All our refurbished laptops and iPhones come with a comprehensive warranty that covers defects and malfunctions."
            },
            {
              question: "How fast is the delivery?",
              answer: "We offer fast nationwide delivery. Most orders are delivered within 2-3 business days, with same-day delivery available in select areas."
            },
            {
              question: "Can I return a product if I'm not satisfied?",
              answer: "Absolutely! We offer a hassle-free return policy. If you're not satisfied with your purchase, you can return it within 30 days for a full refund."
            }
          ].map((faq, index) => (
            <details key={index} className="group">
              <summary className="flex justify-between items-center cursor-pointer bg-white p-4 md:p-5 lg:p-6 rounded-xl md:rounded-2xl border-2 border-gray-200 hover:border-[#2053db] transition-colors">
                <span className="font-semibold text-sm md:text-base lg:text-lg text-gray-900">{faq.question}</span>
                <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-gray-500 group-open:rotate-180 transition-transform flex-shrink-0 ml-2" />
              </summary>
              <div className="px-4 md:px-5 lg:px-6 pb-4 md:pb-5 lg:pb-6 pt-3 md:pt-4 bg-white border-2 border-t-0 border-gray-200 rounded-b-xl md:rounded-b-2xl -mt-2">
                <p className="text-sm md:text-base text-gray-600">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Why Choose Us Grid */}
      <section className="max-w-6xl mx-auto px-3 md:px-4 py-12 md:py-16 lg:py-20 mb-16 md:mb-24 lg:mb-32">
        <div className="text-center mb-10 md:mb-12 lg:mb-16">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-3 md:mb-4">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
              Why Choose <span className="text-[#2053db]">Aura Tech</span>
            </h2>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-base md:text-lg lg:text-xl text-gray-600">The advantages that set us apart</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[
            { title: "Certified Quality", desc: "Every device tested and certified" },
            { title: "Best Prices", desc: "Up to 70% off retail prices" },
            { title: "Fast Delivery", desc: "2-3 day nationwide shipping" },
            { title: "Expert Support", desc: "24/7 customer assistance" },
            { title: "Easy Returns", desc: "30-day money-back guarantee" },
            { title: "Eco-Friendly", desc: "Reducing electronic waste" }
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-3 md:gap-4 p-4 md:p-5 lg:p-6 bg-white rounded-xl md:rounded-2xl border-2 border-gray-200 hover:border-[#2053db] transition-colors">
              <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-green-500 flex-shrink-0 mt-0.5 md:mt-1" />
              <div>
                <h3 className="font-bold text-base md:text-lg text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm md:text-base text-gray-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Us Section with Arrows Background */}
      <section className="relative max-w-7xl mx-auto px-3 md:px-4 py-20 md:py-28 lg:py-40">
        {/* Arrow Background Pattern - Same as Hero Section */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none overflow-hidden w-full h-full">
          {/* First arrow head with fade */}
          <svg className="w-[800px] md:w-[1200px] lg:w-[1600px] h-[400px] md:h-[600px] lg:h-[800px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" viewBox="0 0 200 100" fill="none">
            <defs>
              <linearGradient id="arrowGradient1-about" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
                <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.3 }} />
                <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.5 }} />
              </linearGradient>
            </defs>
            <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#arrowGradient1-about)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {/* Second arrow head with fade */}
          <svg className="w-[800px] md:w-[1200px] lg:w-[1600px] h-[400px] md:h-[600px] lg:h-[800px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -mt-[325px] md:-mt-[450px] lg:-mt-[650px]" viewBox="0 0 200 100" fill="none">
            <defs>
              <linearGradient id="arrowGradient2-about" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" style={{ stopColor: '#5578d8', stopOpacity: 0 }} />
                <stop offset="50%" style={{ stopColor: '#5578d8', stopOpacity: 0.3 }} />
                <stop offset="100%" style={{ stopColor: '#5578d8', stopOpacity: 0.5 }} />
              </linearGradient>
            </defs>
            <path d="M 40 80 L 100 20 L 160 80 Z" fill="url(#arrowGradient2-about)" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Semi-transparent Blur Card */}
        <div className="relative backdrop-blur-md bg-white/10 rounded-2xl md:rounded-3xl p-8 md:p-12 lg:p-16 text-center border border-white/20 z-10 shadow-2xl">
          <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
            <span className="text-[#2053db]">Contact</span> Us
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-6 md:mb-8 lg:mb-10 max-w-2xl mx-auto">
            Have questions about our products or services? Get in touch with our team today!
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <Link href="/contact">
              <button className="px-6 py-3 md:px-8 md:py-4 bg-white text-gray-900 rounded-full font-semibold text-base md:text-lg border-2 md:border-[3px] border-black shadow-[2px_2px_0_#000] md:shadow-[4px_4px_0_#000] hover:translate-x-[1px] hover:translate-y-[1px] md:hover:translate-x-[2px] md:hover:translate-y-[2px] hover:shadow-[1px_1px_0_#000] md:hover:shadow-[2px_2px_0_#000] transition-all duration-150">
                Contact Us
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
