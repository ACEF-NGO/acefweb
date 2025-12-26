'use client';

import { useEffect, useRef, useState } from 'react';

interface CounterProps {
    end: number;
    duration?: number;
    label: string;
    suffix?: string;
    icon?: string;
}

export function AnimatedCounter({ end, duration = 2000, label, suffix = '', icon }: CounterProps) {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const counterRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (counterRef.current) {
            observer.observe(counterRef.current);
        }

        return () => {
            if (counterRef.current) {
                observer.unobserve(counterRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime: number | null = null;
        const animate = (currentTime: number) => {
            if (startTime === null) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            setCount(Math.floor(progress * end));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isVisible, end, duration]);

    return (
        <div ref={counterRef} className="flex flex-col items-center text-center p-6">
            {icon && (
                <span className="material-symbols-outlined text-primary text-[48px] mb-4">
                    {icon}
                </span>
            )}
            <div className="text-5xl md:text-6xl font-black text-text-main dark:text-white mb-2">
                {count.toLocaleString()}{suffix}
            </div>
            <div className="text-lg font-medium text-text-muted dark:text-gray-400 uppercase tracking-wide">
                {label}
            </div>
        </div>
    );
}

export function ImpactCounters() {
    return (
        <section className="w-full py-16 px-4 bg-background-light dark:bg-gray-900">
            <div className="max-w-[1280px] mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-text-main dark:text-white mb-4">
                        Our Reach Across Africa
                    </h2>
                    <p className="text-lg text-text-muted dark:text-gray-400">
                        Measurable impact through youth-led action
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    <AnimatedCounter
                        end={14}
                        label="Countries"
                        icon="public"
                    />
                    <AnimatedCounter
                        end={2000}
                        label="Members & Volunteers"
                        suffix="+"
                        icon="groups"
                    />
                    <AnimatedCounter
                        end={50}
                        label="Active Projects"
                        suffix="+"
                        icon="nature"
                    />
                    <AnimatedCounter
                        end={10000}
                        label="Trees Planted"
                        suffix="+"
                        icon="forest"
                    />
                </div>
            </div>
        </section>
    );
}
