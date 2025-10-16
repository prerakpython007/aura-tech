"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";

const slides = [
	{
		price: "₹99,990",
		title: "Dell XPS 13",
		specs: "Intel i7-1165G7 | 16GB | 512GB SSD |Intel Iris Xe",
		desc: "The Dell XPS 13 (White) offers powerful performance with an i7 processor, 16GB RAM, and 512GB SSD in a sleek, premium design",
		img: "/dell.png",
	},
	{
		price: "₹28,000",
		title: "Refurbished HP EliteBook 840 G8",
		specs: "Core i5 11th Gen | 8GB | 256GB SSD | Intel Iris Xe",
		desc: "Fast, reliable, and lightweight — the HP EliteBook 840 G8 handles your daily tasks with ease.",
		img: "/hp.png",
	},
	{
		price: "₹89,990",
		title: "Asus ROG Strix G15",
		specs: "Intel i7-10750H | 32GB 1TB SSD | NVIDIA RTX 2060",
		desc: "Unleash powerful gaming performance with the Asus ROG Strix G15 — featuring an Intel i7 processor, 32GB RAM, and RTX 2060 graphics for smooth, high-speed gameplay.",
		img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80",
	},
	{
		price: "₹21,500",
		title: "Refurbished Dell Latitude 7310",
		specs: "Core i5 10th Gen | 8GB | 256GB SSD | Intel UHD",
		desc: "Refurbished Dell Latitude 7310 with 10th Gen Intel Core i5, 8GB RAM, and 256GB SSD — a compact, reliable laptop built for smooth performance and productivity.",
		img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
	},
	
];

const HeroSection = () => {
	const [current, setCurrent] = useState(0);

	useEffect(() => {
		const timer = setTimeout(() => {
			setCurrent((prev) => (prev + 1) % slides.length);
		}, 5000);
		return () => clearTimeout(timer);
	}, [current]);

	return (
		<section className="w-full bg-gradient-to-r from-[#181c24] to-[#232a36] py-16 min-h-[560px] relative overflow-hidden">
			{/* Decorative background shapes - left side only */}
			<div className="absolute inset-0 pointer-events-none z-0">
				{/* Abstract polygon shape bottom left */}
				<svg
					className="absolute bottom-0 left-0 w-[420px] h-[220px] md:w-[600px] md:h-[320px]"
					viewBox="0 0 600 320"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					preserveAspectRatio="none"
				>
					<polygon
						points="600,320 0,320 0,120 200,60 400,180 600,220"
						fill="#25a9ff"
						fillOpacity="0.08"
					/>
					<polygon
						points="0,320 0,200 200,120 400,220 600,320"
						fill="#25a9ff"
						fillOpacity="0.13"
					/>
				</svg>
				{/* Floating dots */}
				<div className="absolute bottom-24 left-32 w-8 h-8 bg-[#25a9ff]/30 rounded-full blur-lg"></div>
				<div className="absolute bottom-40 left-80 w-4 h-4 bg-[#25a9ff]/20 rounded-full blur-md"></div>
				<div className="absolute bottom-16 left-24 w-6 h-6 bg-[#25a9ff]/15 rounded-full blur-md"></div>
				{/* Top left diagonal bar */}
				<div className="absolute top-0 left-0 w-32 h-2 bg-gradient-to-r from-[#25a9ff]/40 to-transparent -rotate-12"></div>
			</div>
			<div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-start justify-between px-8">
				{/* Left: Product Info */}
				<div className="flex-1 flex flex-col justify-center items-start text-left mt-2">
					<span className="text-[#25a9ff] text-2xl font-semibold mb-2">
						{slides[current].price}
					</span>
					<h1 className="text-4xl md:text-6xl font-extrabold text-white mb-2 leading-tight">
						{slides[current].title}
					</h1>
					<p className="text-[#25a9ff] text-base font-semibold mb-2">
						{slides[current].specs}
					</p>
					<p className="text-white text-lg font-medium tracking-wide mb-6">
						{slides[current].desc}
					</p>
					<div className="flex gap-4">
						<button className="bg-[#25a9ff] text-white text-lg font-semibold px-6 py-3 rounded-full shadow transition cursor-pointer hover:bg-[#2196f3] hover:scale-105">
							Buy Now
						</button>
						<button className="bg-[#25a9ff]/10 text-[#25a9ff] text-lg font-semibold px-6 py-3 rounded-full shadow border border-[#25a9ff] transition cursor-pointer hover:bg-[#25a9ff]/30 hover:scale-105">
							Rent Now
						</button>
					</div>
				</div>
				{/* Right: Product Image */}
				<div className="flex-1 flex justify-end items-start mt-2 md:mt-0">
					<div className="relative w-[400px] h-[260px] md:w-[600px] md:h-[400px] min-h-[260px] md:min-h-[400px]">
						<Image
							src={slides[current].img}
							alt={slides[current].title}
							fill
							className="object-contain"
							priority
						/>
					</div>
				</div>
			</div>
			{/* Slideshow Controls */}
			<div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
				{slides.map((_, idx) => (
					<button
						key={idx}
						className={`w-2.5 h-2.5 rounded-full border border-[#25a9ff] transition-all duration-200 ${
							current === idx ? "bg-[#25a9ff] scale-110 shadow-md" : "bg-white/30"
						}`}
						onClick={() => setCurrent(idx)}
						aria-label={`Go to slide ${idx + 1}`}
					/>
				))}
			</div>
		</section>
	);
};

export default HeroSection;
