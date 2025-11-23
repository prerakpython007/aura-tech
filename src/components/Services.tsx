"use client"
import { Laptop, ShoppingCart, Wrench, Sparkles } from "lucide-react"

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Rent Laptops",
      description: "Flexible rental options for premium laptops with affordable monthly plans tailored to your needs.",
      details:
        "Perfect for businesses, students, and professionals. Get enterprise-grade laptops without the capital investment. Upgrade anytime.",
      icon: Laptop,
      image: "/service-cards/rent.png",
    },
    {
      id: 2,
      title: "Buy Laptops",
      description: "Purchase high-quality refurbished laptops at unbeatable prices with warranty included.",
      details: 
        "Save up to 60% on certified refurbished devices. Full diagnostics, performance testing, and 2-year warranty on all purchases.",
      icon: ShoppingCart,
      image: "/service-cards/buy.png",
    },
    {
      id: 3,
      title: "Repair Services",
      description: "Expert repair services to keep your devices running like new with fast turnaround times.",
      details:
        "Hardware repairs, software fixes, and data recovery. Expert technicians with 10+ years of experience. 24-hour turnaround available.",
      icon: Wrench,
      image: "/service-cards/repair.png",
    },
    {
      id: 4,
      title: "Refurbishment",
      description: "Professional refurbishment services ensuring top-tier quality standards for all devices.",
      details:
        "Complete restoration with hardware upgrades, OS installation, and quality verification. Extend device lifecycle responsibly.",
      icon: Sparkles,
      image: "/service-cards/refurbished.png",
    },
  ]

  return (
    <section className="relative w-full py-32 px-12 bg-gray-100 overflow-hidden">
      <div className="w-full relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
            <h2 className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-[#000000]">
              Our <span className="text-[#2053db]">Services</span>
            </h2>
            <div className="w-12 h-0.5 bg-[#2053db]"></div>
          </div>
          <p className="text-gray-600 text-sm md:text-base lg:text-lg max-w-2xl mx-auto">Comprehensive solutions for all your laptop needs</p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            return (
              <div
                key={service.id}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 h-[450px] cursor-pointer"
              >
                {/* Background Image */}
                <div
                  className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-500 group-hover:brightness-50"
                  style={{
                    backgroundImage: `url('${service.image}')`,
                  }}
                />

                <div className="absolute top-0 left-0 w-0 h-0 bg-blue-400 rounded-full transition-all duration-700 ease-out group-hover:w-[800px] group-hover:h-[800px]" />

                {/* Text appears only when circle spreads */}
                <div className="relative z-20 h-full w-full flex flex-col items-center justify-center px-8 text-center pointer-events-none opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <h3 className="text-3xl font-bold text-white drop-shadow-lg mb-4 flex items-center gap-3 justify-center">
                  
                    {service.title}
                   
                  </h3>
                  <p className="text-white text-sm leading-relaxed max-w-xs drop-shadow-md mb-3">
                    {service.description}
                  </p>
                  <p className="text-white text-xs leading-relaxed max-w-xs drop-shadow-md opacity-90">
                    {service.details}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
