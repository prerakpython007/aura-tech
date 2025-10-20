"use client";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import Silk from "./silk";

interface Slide {
	price: string;
	rentPrice?: string;
	title: string;
	specs: string;
	desc: string;
	img: string;
	brand?: string;
	discount?: string;
	rating?: number;
	reviews?: number;
}

const HeroSection = () => {
	const [current, setCurrent] = useState(0);
	const [slides, setSlides] = useState<Slide[]>([]);
	const [loading, setLoading] = useState(true);
	const [isAnimating, setIsAnimating] = useState(false);
	const [hoveredIndicator, setHoveredIndicator] = useState<number | null>(null);
	const [direction, setDirection] = useState<'left' | 'right'>('right');

	// Fetch laptops from your API
	useEffect(() => {
		const fetchLaptops = async () => {
			try {
				setLoading(true);
				const baseUrl = process.env.NEXT_PUBLIC_API_URL;
				const response = await fetch(`${baseUrl}/api/laptops`);

				if (!response.ok) throw new Error(`API error: ${response.status}`);

				const laptops = await response.json();

				const heroSlides: Slide[] = laptops.map((laptop: any) => ({
					price: `₹${laptop.price?.toLocaleString() || '0'}`,
					rentPrice: laptop.rentPrice ? `₹${laptop.rentPrice?.toLocaleString()}/week` : undefined,
					title: laptop.name || 'Laptop',
					specs: `${laptop.processor || 'Processor'} | ${laptop.ram || 'RAM'} | ${laptop.storage || 'Storage'} | ${laptop.graphics || 'Graphics'}`,
					desc: laptop.description || `The ${laptop.brand} ${laptop.name} offers excellent performance.`,
					img: laptop.image || "/default-laptop.png",
					brand: laptop.brand,
					discount: laptop.discount,
					rating: laptop.rating,
					reviews: laptop.reviews
				}));

				setSlides(heroSlides);
			} catch (error) {
				console.error("Failed to fetch laptops:", error);
				setSlides([]);
			} finally {
				setLoading(false);
			}
		};

		fetchLaptops();
	}, []);

	// Auto-slide effect
	useEffect(() => {
		if (slides.length === 0) return;

		const timer = setTimeout(() => {
			handleNext();
		}, 5000);
		return () => clearTimeout(timer);
	}, [current, slides.length]);

	const handleNext = () => {
		if (slides.length === 0) return;
		setDirection('right');
		setIsAnimating(true);
		setTimeout(() => {
			setCurrent((prev) => (prev + 1) % slides.length);
			setIsAnimating(false);
		}, 500);
	};

	const handlePrev = () => {
		if (slides.length === 0) return;
		setDirection('left');
		setIsAnimating(true);
		setTimeout(() => {
			setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
			setIsAnimating(false);
		}, 500);
	};

	const handleIndicatorClick = (idx: number) => {
		const newDirection = idx > current ? 'right' : 'left';
		setDirection(newDirection);
		setIsAnimating(true);
		setTimeout(() => {
			setCurrent(idx);
			setIsAnimating(false);
		}, 500);
	};

	if (loading) {
		return (
			<section className="w-full min-h-[90vh] relative overflow-hidden flex items-center justify-center">
				<div className="text-center">
					<div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
					<div className="text-gray-600">Loading featured products...</div>
				</div>
			</section>
		);
	}

	if (slides.length === 0) {
		return (
			<section className="w-full min-h-[90vh] relative overflow-hidden flex items-center justify-center">
				<div className="text-center text-gray-500">
					No products available at the moment
				</div>
			</section>
		);
	}

	return (
		<section className="w-full bg-[#eaebed] relative overflow-hidden min-h-[90vh] flex items-center">

			{/* V Shade Background */}
			<div className="absolute inset-0">
				<Silk
					speed={5}
					scale={1}
					color="#B3BFFF"
					noiseIntensity={1.5}
					rotation={0}
				/>
				<div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-blue-500/5 to-transparent"></div>
				<div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-500/5 to-transparent"></div>
			</div>

			{/* Navigation Arrows */}
			<button
				onClick={handlePrev}
				className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg border border-gray-200 transition-all duration-300 hover:scale-110 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
				disabled={isAnimating}
			>
				<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
				</svg>
			</button>

			<button
				onClick={handleNext}
				className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 rounded-full p-3 shadow-lg border border-gray-200 transition-all duration-300 hover:scale-110 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
				disabled={isAnimating}
			>
				<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
				</svg>
			</button>

			<div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
					{/* Product Information - Horizontal Slide */}
					<div className="relative overflow-hidden min-h-[500px] flex items-center">
						<div 
							className={`w-full transition-all duration-500 ease-in-out ${
								isAnimating 
									? direction === 'right'
										? 'opacity-0 -translate-x-12'
										: 'opacity-0 translate-x-12'
									: 'opacity-100 translate-x-0'
							}`}
							key={`text-${current}`}
						>
							<div className="space-y-6">
								{/* Brand & Badge */}
								<div className="flex items-center gap-4 mb-2">
									<span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
										{slides[current].brand || "Premium"}
									</span>
									{slides[current].discount && (
										<span className="text-sm font-medium text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
											{slides[current].discount}
										</span>
									)}
								</div>

								{/* Product Title */}
								<h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight">
									{slides[current].title}
								</h1>

								{/* Rating */}
								{slides[current].rating && (
									<div className="flex items-center gap-3">
										<div className="flex items-center gap-1">
											{[1, 2, 3, 4, 5].map((star) => (
												<svg
													key={star}
													className={`w-5 h-5 ${star <= (slides[current].rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
													fill="currentColor"
													viewBox="0 0 20 20"
												>
													<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
												</svg>
											))}
										</div>
										<span className="text-gray-600 text-sm">
											{slides[current].rating}/5 {slides[current].reviews && `• ${slides[current].reviews} reviews`}
										</span>
									</div>
								)}

								{/* Key Specs */}
								<div className="grid grid-cols-2 gap-4 py-4">
									{slides[current].specs.split('|').map((spec, index) => (
										<div key={index} className="flex items-center gap-3">
											<div className="w-2 h-2 bg-blue-500 rounded-full"></div>
											<span className="text-white font-medium text-sm">{spec.trim()}</span>
										</div>
									))}
								</div>

								{/* Description */}
								<p className="text-white text-lg leading-relaxed">
									{slides[current].desc}
								</p>

								{/* Price Section */}
								<div className="space-y-3 pt-4">
									<div className="flex items-center gap-4">
										<span className="text-3xl font-bold text-white">{slides[current].price}</span>
										{slides[current].rentPrice && (
											<span className="text-lg text-white">or {slides[current].rentPrice}</span>
										)}
									</div>
								</div>

								{/* CTA Buttons */}
								<div className="flex flex-col sm:flex-row gap-4 pt-6">
									<button className="bg-white/90 border-4 border-[#b4d3ff] hover:border-[#ffffff] text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#bef4fb] transition-all duration-300 shadow-lg flex items-center justify-center gap-3">
										<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
										</svg>
										Buy Now
									</button>

									{slides[current].rentPrice && (
										<button className="bg-white border-4 border-[#b4d3ff] hover:border-[#ffffff] text-black px-8 py-4 font-semibold text-lg hover:bg-[#bef4fb] transition-all duration-300 hover:scale-105 flex items-center justify-center gap-3">
											<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
												<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
											</svg>
											Rent Now
										</button>
									)}
								</div>
							</div>
						</div>
					</div>

					{/* Product Image - Horizontal Slide */}
					<div className="relative overflow-hidden min-h-[500px] flex items-center justify-center">
						<div 
							className={`relative w-full h-80 lg:h-[400px] transition-all duration-500 ease-in-out ${
								isAnimating 
									? direction === 'right'
										? 'opacity-0 translate-x-12'
										: 'opacity-0 -translate-x-12'
									: 'opacity-100 translate-x-0'
							}`}
							key={`image-${current}`}
						>
							<Image
								src={slides[current].img}
								alt={slides[current].title}
								fill
								className="object-contain"
								priority
								sizes="(max-width: 768px) 100vw, 50vw"
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Enhanced Progress Indicators */}
			<div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-4 items-end">
				{slides.map((slide, idx) => (
					<button
						key={idx}
						onClick={() => handleIndicatorClick(idx)}
						onMouseEnter={() => setHoveredIndicator(idx)}
						onMouseLeave={() => setHoveredIndicator(null)}
						className="flex flex-col items-center gap-2 group transition-all duration-300"
					>
						{/* Slide preview on hover */}
						{hoveredIndicator === idx && (
							<div className="mb-2 bg-white rounded-lg shadow-lg border border-gray-300 p-2 transition-all duration-300">
								<div className="relative w-20 h-14">
									<Image
										src={slide.img}
										alt={slide.title}
										fill
										className="object-cover rounded"
										sizes="80px"
									/>
								</div>
							</div>
						)}

						{/* Horizontal line indicator - Longer and color change only */}
						<div className="relative">
							<div
								className={`h-1  transition-all duration-300 ${
									current === idx
										? 'w-16 bg-white shadow-lg'
										: hoveredIndicator === idx
											? 'w-10 bg-gray-300'
											: 'w-10 bg-gray-400/60'
								}`}
							/>
						</div>
					</button>
				))}
			</div>
		</section>
	);
};

export default HeroSection;