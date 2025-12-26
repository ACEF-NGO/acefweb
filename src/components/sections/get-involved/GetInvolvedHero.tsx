"use client";

import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function GetInvolvedHero() {
    return (
        <div className="relative w-full h-[500px] lg:h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCL3bKq4O_28uL5HqE1z7yH3vj14t_B8vK8z_CgQWv3J6LgPq9r5sT8xX7Z4M2a1D6cE_V9n0uF3lI_5yG7H4kO8wP6R5j2S9mQ1T4U7V0XW3Y6a8bC9dE2f1gH5iJk4lM7nO0pQ8rS3tU6vW9xY2zB1cE4fG7hI8jK9lM0nO1pQ2rS4tU5vW8xY1zB0cE3fG6hI7jK8lM9nO0pQ1rS2tU3vW4xY5zB6cE7fG8hI9jK0lM1nO2pQ3rS4tU5vW6xY7zB")'
                }}
            >
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center text-white">
                <ScrollReveal>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                        Join the Movement
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
                        Your actions define our future. Partner with ACEF to drive climate resilience and environmental stewardship across Africa.
                    </p>
                </ScrollReveal>
            </div>

            {/* Bottom Stats Bar */}
            <div className="absolute bottom-0 left-0 w-full bg-black/60 backdrop-blur-sm border-t border-white/10 py-6">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
                        <div className="flex flex-col items-center">
                            <span className="text-primary font-bold text-2xl md:text-3xl">500+</span>
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-400">Volunteers</span>
                        </div>
                        <div className="flex flex-col items-center border-l border-white/10">
                            <span className="text-primary font-bold text-2xl md:text-3xl">45</span>
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-400">Partners</span>
                        </div>
                        <div className="flex flex-col items-center border-l border-white/10">
                            <span className="text-primary font-bold text-2xl md:text-3xl">120</span>
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-400">Projects</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
