'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export function HeroSection() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAmvY0Guo3T_g18TkBjGjuzswM7LTIypZ28GMlqw_-2kPuVVnyktmXOfnGaIGq4DAqVp8kNFV_CPb9WK3CG0vyazvuAbwLPI6SiMPLRCGXykrrhzxgOhFGzcZFxo0ITV80ugmYogVORTITZTY8XtE254t58A-Z2wMmA1np_fwqKUjQnfdH0-clURGNt_PixzZX_d8cU5_Q2xun-SmL-I0cXSV5eGLPXuu33pMxkN9zrPHZZkVQV4IWEMWbk5VrmwnzC14_cKY8tbWEl",
            title: "Empowering Grassroots for a Sustainable Future",
            subtitle: "Driving climate resilience across Africa through community-led action and enterprise solutions."
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4_q-YoOE5LYV9HPE6Q-BjAIMbMLhGZa57UTZdjnghDvmYJUeHujojXpvfW2T4ubpm0bNtiF1H0vcpzJ6FuckE5HWOcu3opBIVN3k-TTKSfiyBOYvoqNZCPOcFj6yDxeUWJz2vpuxdyb6zIPiGpsyy062eZSI899C5alOfTZuWwlbWvo4lfHyyuFh2y6ZgCzT65_szu2zjBNCKQ5hARZ1ZvK6uVUZF38EFbLeQPDHqXiAE8_fscj4NjThXwQHDolcSkCZ048MWTkB5",
            title: "Protecting Marine Ecosystems",
            subtitle: "Community-led conservation for sea turtles and coastal biodiversity across Africa."
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFl5RB6gM62jYC8wL4FyKZtufVRN-C3m9tbXvee4Oy8cKFUQoY_6WaM3YJpZU5jd_w_dV7bMDEghm2OEbDTdyWc78I8G-8vgPP1MQfD66zUDlZN2VK3cE4db4FRQKNQr2lLn_5eCBAw3vX0Q2qkW001-rzPyxAItJEZi9qaX1q6AtV6ecptIqrHhC1tQiEsts_Jo3mVS3xw5sWpqi4bYEgm95uUSX-7A36m8WOCw8SPBupq0PvIzsAHSSOujop-HF--AkjslN6Q85W",
            title: "Combating Desertification",
            subtitle: "Restoring degraded land and planting trees to build climate resilience in the Sahel."
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARQNyY7vnIsygjlp6FeXR2y1p__0eOqXGViOmAC7AGMHLGdoZJ1Pl3jTpecSEOYWxxiaKDJO0ZEtup8jCyL2cF3nkZRk6uMP6sqZPz8X81MOFuDd_HfCkJbmj51sPLbzBgtfq5_6mmZZHS-bCxAKVG7DsfQugZ0VNmpi9Pv44gXJcWZ6s6iSpEA7y3EXov-iFWFpD4aJvjA7do_PcfqVEAXKKnoHv1fz8FaNB7eDUOiObw31lT9Nks0hI9PdTgftdx8AiweBi40T1R",
            title: "Clean Water for All",
            subtitle: "Building sustainable water access and sanitation infrastructure for rural communities."
        }
    ];

    // Auto-advance slides
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 6000);
        return () => clearInterval(timer);
    }, [slides.length]);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    return (
        <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-black">
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={currentSlide}
                    className="absolute inset-0 z-0"
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url("${slides[currentSlide].image}")` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-10 h-full max-w-[1280px] mx-auto px-4 md:px-10 flex flex-col justify-center">
                <div className="max-w-[760px] flex flex-col items-start gap-6">
                    <AnimatePresence mode="wait">
                        <motion.h1
                            key={`title-${currentSlide}`}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tight drop-shadow-xl"
                        >
                            {slides[currentSlide].title}
                        </motion.h1>

                        <motion.p
                            key={`sub-${currentSlide}`}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="text-white/90 text-xl md:text-2xl font-light leading-relaxed max-w-[600px] drop-shadow-lg"
                        >
                            {slides[currentSlide].subtitle}
                        </motion.p>

                        <motion.div
                            key={`btn-${currentSlide}`}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ delay: 0.7, duration: 0.8 }}
                            className="flex flex-wrap gap-4 mt-4"
                        >
                            <Link href="/get-involved">
                                <button className="group relative overflow-hidden rounded-full h-14 px-10 bg-primary text-[#111814] text-lg font-bold tracking-wide shadow-[0_0_20px_rgba(44,179,74,0.4)] hover:shadow-[0_0_30px_rgba(44,179,74,0.6)] transition-all duration-300">
                                    <span className="relative z-10 group-hover:text-black transition-colors">Get Involved</span>
                                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                                </button>
                            </Link>
                            <Link href="/donate">
                                <button className="group rounded-full h-14 px-10 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white text-lg font-bold tracking-wide transition-all duration-300 flex items-center gap-2">
                                    Donate Now
                                    <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </button>
                            </Link>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation Arrows */}
            <div className="absolute right-4 md:right-10 bottom-10 md:bottom-20 z-20 flex gap-4">
                <button
                    onClick={prevSlide}
                    className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/30 backdrop-blur-md rounded-full border border-white/20 transition-all group"
                    aria-label="Previous slide"
                >
                    <span className="material-symbols-outlined text-white text-2xl group-hover:-translate-x-1 transition-transform">west</span>
                </button>
                <button
                    onClick={nextSlide}
                    className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/30 backdrop-blur-md rounded-full border border-white/20 transition-all group"
                    aria-label="Next slide"
                >
                    <span className="material-symbols-outlined text-white text-2xl group-hover:translate-x-1 transition-transform">east</span>
                </button>
            </div>

            {/* Dots Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 md:left-10 md:translate-x-0 z-20 flex gap-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`h-1.5 rounded-full transition-all duration-500 ${index === currentSlide ? 'bg-primary w-8' : 'bg-white/40 w-2 hover:bg-white/80'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}

