'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const InteractiveMap = dynamic(() => import('@/components/sections/impact/InteractiveMap').then(mod => mod.InteractiveMap), {
    ssr: false
});

export function ImpactSection() {
    const [counts, setCounts] = useState({ countries: 0, members: 0, projects: 0, trees: 0 });
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    const targets = {
        countries: 14,
        members: 2000,
        projects: 50,
        trees: 10000
    };

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        const duration = 2000;
        let startTime: number | null = null;

        const animate = (currentTime: number) => {
            if (startTime === null) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            setCounts({
                countries: Math.floor(progress * targets.countries),
                members: Math.floor(progress * targets.members),
                projects: Math.floor(progress * targets.projects),
                trees: Math.floor(progress * targets.trees)
            });

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isVisible]);

    return (
        <section ref={sectionRef} className="py-16 bg-[#111814] dark:bg-gray-950 text-white" id="impact">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                    <div className="flex flex-col items-center gap-2 p-4">
                        <span className="text-4xl md:text-5xl font-black text-primary">{counts.countries}</span>
                        <span className="text-sm font-medium uppercase tracking-wider text-gray-400">Countries</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-4">
                        <span className="text-4xl md:text-5xl font-black text-primary">{counts.members.toLocaleString()}+</span>
                        <span className="text-sm font-medium uppercase tracking-wider text-gray-400">Members & Volunteers</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-4">
                        <span className="text-4xl md:text-5xl font-black text-primary">{counts.projects}+</span>
                        <span className="text-sm font-medium uppercase tracking-wider text-gray-400">Active Projects</span>
                    </div>
                    <div className="flex flex-col items-center gap-2 p-4">
                        <span className="text-4xl md:text-5xl font-black text-primary">{counts.trees.toLocaleString()}+</span>
                        <span className="text-sm font-medium uppercase tracking-wider text-gray-400">Trees Planted</span>
                    </div>
                </div>

                <div className="mt-16">
                    <InteractiveMap />
                </div>
            </div>
        </section>
    );
}
