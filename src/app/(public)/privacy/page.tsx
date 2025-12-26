"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PrivacyPage() {
    const [activeSection, setActiveSection] = useState('collection');

    const sections = [
        { id: 'collection', title: '1. Data Collection' },
        { id: 'usage', title: '2. Usage of Information' },
        { id: 'sharing', title: '3. Data Sharing & Third Parties' },
        { id: 'cookies', title: '4. Cookies & Tracking' },
        { id: 'security', title: '5. Data Security' },
        { id: 'rights', title: '6. Your Rights' },
        { id: 'retention', title: '7. Data Retention' },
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
                    <span className="text-text-main dark:text-gray-200">Privacy Policy</span>
                </div>

                {/* Header */}
                <div className="mb-12 max-w-3xl">
                    <h1 className="text-4xl md:text-5xl font-black text-text-main dark:text-white mb-6 leading-tight">
                        Privacy Policy
                    </h1>
                    <p className="text-lg text-text-muted dark:text-gray-400 leading-relaxed">
                        At the Africa Climate and Environment Foundation (ACEF), we value your privacy. This policy outlines how we collect, use, and protect your personal information when you engage with our platform, donate, or volunteer.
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
                                <h4 className="font-bold text-text-main dark:text-white mb-2">Privacy Question?</h4>
                                <p className="text-sm text-text-muted dark:text-gray-400 mb-4">
                                    Our Data Protection Officer can help with any privacy concerns.
                                </p>
                                <a href="mailto:privacy@acef-ngo.org" className="text-sm font-bold text-primary hover:underline flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[18px]">mail</span>
                                    privacy@acef-ngo.org
                                </a>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Section 1: Data Collection */}
                        <section id="collection" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">01</span>
                                Data Collection
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose mb-6">
                                We collect specific information to facilitate your engagement with ACEF's mission. The types of data we collect include:
                            </p>
                            <ul className="space-y-4">
                                <li className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                                    <span className="block font-bold text-text-main dark:text-white mb-1 text-sm">Personal Information</span>
                                    <span className="text-xs text-text-muted dark:text-gray-400">
                                        Names, email addresses, and phone numbers provided when you sign up for our newsletter, volunteer, or contact us.
                                    </span>
                                </li>
                                <li className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                                    <span className="block font-bold text-text-main dark:text-white mb-1 text-sm">Donation Details</span>
                                    <span className="text-xs text-text-muted dark:text-gray-400">
                                        For donors, we process payment information via secure third-party processors. We do not store credit card details on our servers.
                                    </span>
                                </li>
                                <li className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-lg">
                                    <span className="block font-bold text-text-main dark:text-white mb-1 text-sm">Professional Data</span>
                                    <span className="text-xs text-text-muted dark:text-gray-400">
                                        Resumes, LinkedIn profiles, and areas of expertise collected from volunteer or job applicants.
                                    </span>
                                </li>
                            </ul>
                        </section>

                        {/* Section 2: Usage */}
                        <section id="usage" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">02</span>
                                Usage of Information
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose mb-4">
                                Your data is used exclusively to advance our organizational goals:
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-text-muted dark:text-gray-300 leading-relaxed text-sm">
                                <li><strong>Communication:</strong> To send you newsletters, impact reports, and updates on our climate resilience projects.</li>
                                <li><strong>Volunteer Coordination:</strong> To match your skills with appropriate programmatic needs in Kenya, Cameroon, and beyond.</li>
                                <li><strong>Donation Processing:</strong> To generate tax receipts and acknowledge your financial contributions.</li>
                                <li><strong>Analytics:</strong> To understand website traffic patterns and improve our educational content delivery.</li>
                            </ul>
                        </section>

                        {/* Section 3: Third Party Sharing */}
                        <section id="sharing" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">03</span>
                                Data Sharing & Third Parties
                            </h2>
                            <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-900/30 rounded-xl p-6 mb-6">
                                <p className="text-sm text-yellow-800 dark:text-yellow-200/90 font-medium">
                                    We do not sell, trade, or rent your personal identification information to others.
                                </p>
                            </div>
                            <p className="text-text-muted dark:text-gray-300 leading-loose text-sm">
                                We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners, trusted affiliates, and advertisers for the purposes outlined above. We use third-party service providers (like Stripe for payments, Mailchimp for emails) to help us operate our business and the site or administer activities on our behalf.
                            </p>
                        </section>

                        {/* Section 4: Cookies */}
                        <section id="cookies" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">04</span>
                                Cookies & Tracking
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose mb-4">
                                Our website uses "cookies" to enhance your experience. Your web browser places cookies on your hard drive for record-keeping purposes and sometimes to track information about them.
                            </p>
                            <div className="flex flex-col gap-3">
                                <div className="flex items-start gap-4">
                                    <span className="material-symbols-outlined text-primary mt-1">analytics</span>
                                    <div>
                                        <h4 className="font-bold text-text-main dark:text-white text-sm">Analytics Cookies</h4>
                                        <p className="text-xs text-text-muted dark:text-gray-400">Help us understand how visitors interact with our website.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <span className="material-symbols-outlined text-primary mt-1">settings</span>
                                    <div>
                                        <h4 className="font-bold text-text-main dark:text-white text-sm">Functional Cookies</h4>
                                        <p className="text-xs text-text-muted dark:text-gray-400">Remember your preferences and settings.</p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Section 5: Security */}
                        <section id="security" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">05</span>
                                Data Security
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose">
                                We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information, username, password, transaction information, and data stored on our Site.
                            </p>
                        </section>

                        {/* Section 6: Rights */}
                        <section id="rights" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">06</span>
                                Your Rights
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose mb-4">
                                Under applicable data protection laws (including the Kenya Data Protection Act, 2019), you have the right to:
                            </p>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                <li className="flex items-center gap-2 text-text-muted dark:text-gray-300">
                                    <span className="material-symbols-outlined text-green-600 text-[18px]">check_circle</span>
                                    Access your personal data
                                </li>
                                <li className="flex items-center gap-2 text-text-muted dark:text-gray-300">
                                    <span className="material-symbols-outlined text-green-600 text-[18px]">check_circle</span>
                                    Request correction of inaccurate data
                                </li>
                                <li className="flex items-center gap-2 text-text-muted dark:text-gray-300">
                                    <span className="material-symbols-outlined text-green-600 text-[18px]">check_circle</span>
                                    Request deletion of your data
                                </li>
                                <li className="flex items-center gap-2 text-text-muted dark:text-gray-300">
                                    <span className="material-symbols-outlined text-green-600 text-[18px]">check_circle</span>
                                    Withdraw consent for marketing
                                </li>
                            </ul>
                        </section>

                        {/* Section 7: Retention */}
                        <section id="retention" className="bg-white dark:bg-[#1A2C22] rounded-xl p-8 md:p-10 shadow-sm scroll-mt-32">
                            <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-primary/20 text-primary text-sm font-black">07</span>
                                Data Retention
                            </h2>
                            <p className="text-text-muted dark:text-gray-300 leading-loose">
                                We retain personal data only for as long as necessary to fulfill the purposes for which it was collected, including for the purposes of satisfying any legal, accounting, or reporting requirements.
                            </p>
                        </section>

                        {/* Section 8: Contact */}
                        <section id="contact" className="bg-primary text-black rounded-xl p-8 md:p-10 shadow-lg shadow-primary/20 scroll-mt-32">
                            <h2 className="text-2xl font-black mb-6 flex items-center gap-3">
                                <span className="flex items-center justify-center size-8 rounded-lg bg-black text-white text-sm font-black">08</span>
                                Contact Us
                            </h2>
                            <p className="font-medium leading-loose mb-8 max-w-2xl">
                                If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us.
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
                                        <p className="text-xs uppercase font-bold opacity-70">Privacy Officer</p>
                                        <p className="font-bold">privacy@acef-ngo.org</p>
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
