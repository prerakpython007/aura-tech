import Image from "next/image";

const FooterSection = () => (
  <footer className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-8 mt-12">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-6">
      <div className="mb-4 md:mb-0">
        <span className="font-bold text-lg">AuraTech</span>
        <p className="text-sm">
          © {new Date().getFullYear()} AuraTech. All rights reserved.
        </p>
      </div>
      <div className="flex gap-6">
        <a
          href="mailto:info@auratech.com"
          className="hover:underline"
        >
          Contact
        </a>
        <a
          href="https://twitter.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Twitter
        </a>
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Instagram
        </a>
        <a
          href="https://facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:underline"
        >
          Facebook
        </a>
      </div>
    </div>
  </footer>
);

export default FooterSection;
