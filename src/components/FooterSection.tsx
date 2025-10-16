import Image from "next/image";

const FooterSection = () => (
  <footer className="w-full bg-gradient-to-br from-[#232a36] to-[#181c24] text-white pt-12 pb-4">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start px-8">
      {/* Left: Logo */}
      <div className="mb-8 md:mb-0 flex flex-col items-start">
        <span className="font-black text-4xl mb-6 block tracking-tight">
          Auratech
        </span>
        {/* Footer Links Row */}
        <div className="flex flex-col md:flex-row gap-20 flex-1 mb-10">
          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-3 text-white">Services</h4>
            <ul className="space-y-2 text-gray-300 text-base">
              <li>Laptop Rentals</li>
              <li>Buy Laptops</li>
              <li>Corporate Plans</li>
              <li>Tech Support</li>
            </ul>
          </div>
          {/* Popular */}
          <div className="md:ml-16 mt-12 md:mt-0">
            <h4 className="font-bold text-lg mb-3 text-white">Popular</h4>
            <ul className="space-y-2 text-gray-300 text-base">
              <li>Gaming Laptops</li>
              <li>MacBooks</li>
              <li>Business Series</li>
              <li>Student Deals</li>
            </ul>
          </div>
          {/* Company */}
          <div className="md:ml-16 mt-12 md:mt-0">
            <h4 className="font-bold text-lg mb-3 text-white">Company</h4>
            <ul className="space-y-2 text-gray-300 text-base">
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
        {/* Social Media Icons Row */}
        <div className="flex gap-6 mt-8">
          <a href="#" aria-label="Twitter" className="hover:text-[#25a9ff]">
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 6c-.77.35-1.6.59-2.47.7a4.13 4.13 0 0 0-7.03 3.76A11.7 11.7 0 0 1 4 5.8a4.13 4.13 0 0 0 1.28 5.51c-.7-.02-1.36-.21-1.93-.53v.05a4.13 4.13 0 0 0 3.31 4.05c-.33.09-.68.14-1.04.14-.25 0-.49-.02-.73-.07a4.13 4.13 0 0 0 3.85 2.87A8.3 8.3 0 0 1 2 19.54a11.73 11.73 0 0 0 6.29 1.84c7.55 0 11.69-6.26 11.69-11.69 0-.18-.01-.36-.02-.54A8.36 8.36 0 0 0 24 4.59a8.19 8.19 0 0 1-2.36.65z"/>
            </svg>
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-[#25a9ff]">
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="4" width="20" height="20" rx="6"/>
              <circle cx="14" cy="14" r="5"/>
              <circle cx="19" cy="9" r="1"/>
            </svg>
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-[#25a9ff]">
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="24" height="24" rx="6"/>
              <path d="M8 10v8M8 8v.01M12 10v8m0-8c0-1.1.9-2 2-2s2 .9 2 2v8"/>
            </svg>
          </a>
          <a href="#" aria-label="Facebook" className="hover:text-[#25a9ff]">
            <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="24" height="24" rx="6"/>
              <path d="M16 10h-2v-2c0-.55.45-1 1-1h1V5h-2c-1.1 0-2 .9-2 2v3H9v2h2v8h3v-8h2l1-2z"/>
            </svg>
          </a>
        </div>
      </div>
      {/* Right: Orange Container for Newsletter */}
      <div className="mt-10 md:mt-0 md:ml-12 w-full max-w-xs">
        <div className="bg-gradient-to-br from-[#ffb366] to-[#ff914d] rounded-2xl p-8 shadow-lg">
          <h4 className="font-bold text-lg mb-3 text-[#232a36]">
            Stay in the loop
          </h4>
          <p className="text-[#232a36] mb-4 text-base font-medium">
            Get weekly tech deals & updates
          </p>
          <form className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-lg bg-white text-[#232a36] border border-[#ff914d]/30 focus:border-[#25a9ff] outline-none"
            />
            <button
              type="submit"
              className="bg-[#232a36] text-white font-semibold px-6 py-2 rounded-lg shadow hover:bg-[#181c24] transition-all duration-200"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
    {/* Footer bottom */}
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-8 pt-8 mt-8 border-t border-[#232a36]/30 text-gray-400 text-sm">
      <div className="flex-1 text-center md:text-left">
        Auratech helps you find, rent, and buy the best laptops for every need.
      </div>
      <div className="flex gap-6 mt-4 md:mt-0">
        <span>© {new Date().getFullYear()} Auratech. All rights reserved.</span>
        <a href="#" className="hover:text-white">
          Impressum
        </a>
        <a href="#" className="hover:text-white">
          Privacy policy
        </a>
      </div>
    </div>
  </footer>
);

export default FooterSection;
