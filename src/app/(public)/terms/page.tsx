"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function TermsPage() {
    const [activeSection, setActiveSection] = useState('acceptance');

    const sections = [
        { id: 'acceptance', title: '1. Acceptance of Terms' },
        { id: 'mission', title: '2. Mission & Usage' },
        { id: 'ip', title: '3. Intellectual Property' },
        { id: 'donations', title: '4. Donations & Stewardship' },
        { id: 'community', title: '5. Community Conduct' },
        { id: 'liability', title: '6. Limitation of Liability' },
        { id: 'governance', title: '7. Governing Law' },
        { id: 'contact', title: '8. Contact Us' }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: '-100px 0px -60% 0px',
                threshold: 0
            }
        );

        sections.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const offset = 120; // Sticky header offset
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
            setActiveSection(id);
        }
    };

    return (
        <main className="pt-24 pb-16 min-h-screen bg-[#F6F8F7] dark:bg-black transition-colors">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                {/* Breadcrumb */}
                <div className="mb-8 text-sm text-text-muted dark:text-gray-400 font-medium">
                    <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-text-main dark:text-gray-200">Terms of Service</span>
                </div>

                {/* Header */}
                <div className="mb-12 max-w-3xl">
                    <h1 className="text-4xl md:text-5xl font-black text-text-main dark:text-white mb-6 leading-tight">
                        Terms of Service
                    </h1>
                    <p className="text-lg text-text-muted dark:text-gray-400 leading-relaxed">
                        Welcome to the Africa Climate and Environment Foundation (ACEF). As a youth-led Pan-African organization, we are committed to transparency, integrity, and the ethical use of our digital platforms to drive climate action.
                    </p>
                    <div className="flex items-center gap-4 mt-6 text-sm text-text-muted dark:text-gray-500 font-bold uppercase tracking-wider">
                        <span className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[18px]">calendar_month</span>
                            Last Updated: December 26, 2025
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Sidebar Navigation */}
                    <aside className="lg:col-span-4 lg:sticky lg:top-32">
                        <div className="bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 shadow-sm">
                            <h3 className="font-bold text-xs text-text-muted dark:text-gray-400 mb-6 uppercase tracking-widest">Table of Contents</h3>
                            <nav className="space-y-1">
                                {sections.map((section) => (
                                    <a
                                        key={section.id}
                                        href={`#${section.id}`}
                                        onClick={(e) => scrollToSection(e, section.id)}
                                        className={`block text-sm font-bold py-3 px-4 rounded-lg transition-all ${activeSection === section.id
                                            ? 'bg-primary text-black shadow-lg shadow-primary/20 translate-x-2'
                                            : 'text-text-muted dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-800 hover:text-text-main dark:hover:text-white'
                                            }`}
                                    >
                                        {section.title}
                                    </a>
                                ))}
                            </nav>

                            {/* Contact Box */}
                            <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-800">
                                <h4 className="font-bold text-text-main dark:text-white mb-2">Need Clarification?</h4>
                                <p className="text-sm text-text-muted dark:text-gray-400 mb-4">
                                    Our legal team is available to answer your questions regarding these terms.
                                </p>
                                <a href="mailto:legal@acef-ngo.org" className="text-sm font-bold text-primary hover:underline flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[18px]">mail</span>
                                    legal@acef-ngo.org
                                </a>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Section 1: Acceptance */}
                        <section id="acceptance" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">01</span>
                                Acceptance of Terms
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose">
                                By accessing the ACEF website, engaging with our resources, or participating in our programmes, you agree to comply with these Terms of Service. These terms govern your use of our digital platforms, including our Knowledge Hub, advocacy tools, and donation portals. If you do not agree with any part of these terms, you may not access our services.
                            </p>
                        </section>

                        {/* Section 2: Mission-Aligned Usage */}
                        <section id="mission" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">02</span>
                                Mission-Aligned Usage
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose mb-6">
                                ACEF constitutes a platform for climate action, environmental protection, and sustainable development. Users agree to use this site only for lawful purposes that align with our mission to empower African youth and communities.
                            </p>
                            <div className="bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl p-6">
                                <h4 className="font-bold text-red-900 dark:text-red-400 mb-4 flex items-center gap-2">
                                    <span className="material-symbols-outlined">gpp_maybe</span>
                                    Prohibited Activities
                                </h4>
                                <ul className="space-y-3 text-sm text-red-800 dark:text-red-300/80">
                                    <li className="flex gap-3">
                                        <span className="shrink-0">•</span>
                                        <span>Misrepresenting affiliation with ACEF or its partners (UNFCCC, UNEP, etc.) for personal gain or fraud.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="shrink-0">•</span>
                                        <span>Distributing misinformation regarding climate science or environmental policies that contradicts our evidence-based approach.</span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span className="shrink-0">•</span>
                                        <span>Attempting to disrupt our digital advocacy campaigns or unauthorized data collection of our members.</span>
                                    </li>
                                </ul>
                            </div>
                        </section>

                        {/* Section 3: Intellectual Property */}
                        <section id="ip" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">03</span>
                                Intellectual Property & Knowledge Sovereignty
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose mb-6">
                                In line with our value of <strong>Knowledge Sovereignty</strong>, ACEF produces original research, educational curricula (e.g., Climate & Environment Literacy), and policy briefs.
                            </p>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <li className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                                    <span className="block font-bold text-text-main dark:text-white mb-2 text-sm">Educational Resources</span>
                                    <span className="text-xs text-text-muted dark:text-gray-400 leading-relaxed">
                                        You may freely download and use our educational materials for non-commercial, educational purposes, provided ACEF is credited.
                                    </span>
                                </li>
                                <li className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                                    <span className="block font-bold text-text-main dark:text-white mb-2 text-sm">Proprietary Research</span>
                                    <span className="text-xs text-text-muted dark:text-gray-400 leading-relaxed">
                                        ACEF retains full copyright over its strategic plans, position papers, and impact data. Unauthorized commercial reproduction is prohibited.
                                    </span>
                                </li>
                            </ul>
                        </section>

                        {/* Section 4: Donations */}
                        <section id="donations" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">04</span>
                                Donations & Financial Stewardship
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose mb-4">
                                ACEF commits to <strong>Integrity and Transparency</strong> in the handling of all funds. Donations made through our website are processed securely via trusted payment partners (e.g., Stripe, PayPal).
                            </p>
                            <p className="text-text-muted dark:text-gray-300 leading-loose mb-4">
                                Funds are strictly allocated to our programme pillars, including:
                            </p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                <span className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-xs font-bold rounded-full">Climate Resilience</span>
                                <span className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-xs font-bold rounded-full">Youth Empowerment</span>
                                <span className="px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 text-xs font-bold rounded-full">Conservation Projects</span>
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-500 italic">
                                *Donations are generally non-refundable. In the event of an erroneous transaction, please contact finance@acef-ngo.org within 7 days.
                            </p>
                        </section>

                        {/* Section 5: Community */}
                        <section id="community" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">05</span>
                                Community & Volunteer Conduct
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose mb-4">
                                As a member of the ACEF community (Volunteer, Partner, or Ambassador), you agree to uphold our core values of <strong>Inclusivity, Diversity, and Pan-African Unity</strong>.
                            </p>
                            <p className="text-text-muted dark:text-gray-300 leading-loose">
                                We maintain a zero-tolerance policy towards harassment, discrimination, or hate speech based on gender, region, religion, or background. We reserve the right to terminate the account or membership of any individual violating these community standards.
                            </p>
                        </section>

                        {/* Section 6: Liability */}
                        <section id="liability" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">06</span>
                                Limitation of Liability
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose">
                                While we strive to provide accurate and up-to-date information regarding climate science and policy, ACEF does not warrant the completeness of the materials on this site. We are not liable for any direct or indirect damages arising from the use of our educational resources or reliance on our advocacy positions.
                            </p>
                        </section>

                        {/* Section 7: Governance */}
                        <section id="governance" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">07</span>
                                Governing Law
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose">
                                These Terms of Service shall be governed by and construed in accordance with the laws of <strong>Kenya</strong> and <strong>Cameroon</strong>, where ACEF is officially registered. Any disputes shall be subject to the exclusive jurisdiction of the courts in these jurisdictions.
                            </p>
                        </section>

                        {/* Section 8: Contact */}
                        <section id="contact" className="bg-primary text-black rounded-xl p-8 md:p-10 shadow-lg shadow-primary/20 scroll-mt-32">
                            <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-black text-white text-sm font-black">08</span>
                                Contact Us
                            </h2>
                            <p className="font-medium leading-loose mb-8 max-w-2xl">
                                For any questions regarding these Terms of Service or to report a violation, please contact our administrative team.
                            </p>
                            <div className="flex flex-col md:flex-row gap-6">
                                <div className="flex items-center gap-3">
                                    <div className="size-10 rounded-full bg-black/10 flex items-center justify-center">
                                        <span className="material-symbols-outlined">location_on</span>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase font-bold opacity-70">Headquarters</p>
                                        <p className="font-bold">Nairobi, Kenya</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="size-10 rounded-full bg-black/10 flex items-center justify-center">
                                        <span className="material-symbols-outlined">mail</span>
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase font-bold opacity-70">Email Us</p>
                                        <p className="font-bold">info@acef-ngo.org</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}
