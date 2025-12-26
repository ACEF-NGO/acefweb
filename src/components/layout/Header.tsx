'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { GoogleTranslate } from '@/components/ui/GoogleTranslate';

export function Header() {
    const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
    const [impactDropdownOpen, setImpactDropdownOpen] = useState(false);

    return (
        <header className="fixed top-0 w-full z-50 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-primary flex-shrink-0">
                    ACEF
                </Link>

                {/* Centered Navigation */}
                <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                    <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition-colors">
                        Home
                    </Link>

                    {/* About Us Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setAboutDropdownOpen(true)}
                        onMouseLeave={() => setAboutDropdownOpen(false)}
                    >
                        <Link href="/about-us" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition-colors flex items-center gap-1">
                            About
                            <span className="material-symbols-outlined text-[18px]">expand_more</span>
                        </Link>
                        {aboutDropdownOpen && (
                            <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2">
                                <Link href="/about-us#team" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary">
                                    Our Team
                                </Link>
                                <Link href="/about-us#partners" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary">
                                    Our Partners
                                </Link>
                                <Link href="/about-us#accreditations" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary">
                                    Accreditations
                                </Link>
                            </div>
                        )}
                    </div>

                    <Link href="/programmes" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition-colors">
                        Programmes
                    </Link>
                    <Link href="/projects" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition-colors">
                        Projects
                    </Link>

                    {/* Impact Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={() => setImpactDropdownOpen(true)}
                        onMouseLeave={() => setImpactDropdownOpen(false)}
                    >
                        <Link href="/impact" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition-colors flex items-center gap-1">
                            Impact
                            <span className="material-symbols-outlined text-[18px]">expand_more</span>
                        </Link>
                        {impactDropdownOpen && (
                            <div className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2">
                                <Link href="/gallery" className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-primary">
                                    Gallery
                                </Link>
                            </div>
                        )}
                    </div>

                    <Link href="/resources" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition-colors">
                        Resources
                    </Link>
                    <Link href="/get-involved" className="text-gray-700 dark:text-gray-300 hover:text-primary dark:hover:text-primary font-medium transition-colors">
                        Get Involved
                    </Link>
                </nav>

                {/* Right Side Actions */}
                <div className="flex items-center gap-4">
                    <GoogleTranslate />
                    <ThemeToggle />

                    {/* Account Icon */}
                    <button
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        title="My Account"
                    >
                        <span className="material-symbols-outlined text-gray-700 dark:text-gray-300">
                            account_circle
                        </span>
                    </button>

                    {/* Donate Button */}
                    <Link
                        href="/donate"
                        className="px-6 py-2.5 bg-primary hover:bg-green-400 text-black rounded-full font-semibold transition-all shadow-sm hover:shadow-md"
                    >
                        Donate
                    </Link>
                </div>
            </div>
        </header>
    );
}
