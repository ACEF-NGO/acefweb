'use client';

import { useEffect, useRef } from 'react';

import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function PartnersSection() {
    const partners = [
        { name: "UNFCCC", full: "United Nations Framework Convention on Climate Change" },
        { name: "UNEP", full: "United Nations Environment Programme" },
        { name: "ECOSOC", full: "UN Economic and Social Council" },
        { name: "UNDP", full: "United Nations Development Programme" },
        { name: "Ocean Conservancy", full: "Ocean Conservancy" },
        { name: "WWF", full: "World Wildlife Fund" },
        { name: "IPBES", full: "Intergovernmental Science-Policy Platform" },
        { name: "UN Water", full: "UN Water Conference" },
        { name: "WASCAL", full: "West African Science Service Centre" },
        { name: "Youth Pawa", full: "Youth Pawa" },
        { name: "KFS", full: "Kenya Forest Service" },
        { name: "KWS", full: "Kenya Wildlife Service" }
    ];

    return (
        <section className="py-20 px-4 md:px-10 bg-white dark:bg-background-dark border-t border-slate-100 dark:border-slate-800">
            <div className="max-w-[1280px] mx-auto text-center">
                <ScrollReveal>
                    <p className="text-sm font-bold uppercase tracking-wider text-text-muted dark:text-gray-400 mb-8">Trusted by Global Partners</p>
                </ScrollReveal>
                <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-80">
                    {partners.map((partner, index) => (
                        <ScrollReveal key={index} delay={index * 0.1} width="fit-content">
                            <div className="flex flex-col items-center justify-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-white dark:hover:bg-gray-700 shadow-sm hover:shadow-md transition-all cursor-pointer min-w-[140px]">
                                <span className="text-sm font-bold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                                    {partner.name}
                                </span>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
