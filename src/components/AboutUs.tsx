import Image from "next/image";

const AboutUs = () => (
  <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center bg-white rounded-2xl shadow p-8">
    <div className="flex-1 mb-6 md:mb-0 md:mr-8">
      <h3 className="text-2xl font-bold text-blue-700 mb-2">About AuraTech</h3>
      <p className="text-gray-700 text-base">
        AuraTech is your trusted source for innovative electronics and smart devices. Our mission is to empower your life with technology that’s reliable, stylish, and affordable. We believe in quality, customer satisfaction, and pushing the boundaries of what’s possible.
      </p>
    </div>
    <div className="flex-1 flex justify-center">
      <Image
        src="/about-us.jpg"
        alt="About AuraTech"
        width={220}
        height={220}
        className="rounded-xl shadow"
      />
    </div>
  </div>
);

export default AboutUs;
