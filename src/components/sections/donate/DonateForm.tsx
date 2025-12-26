'use client';

import { useState } from 'react';

const COUNTRY_URLS: Record<string, string> = {
    us: 'https://www.gofundme.com/f/acef-usa',
    uk: 'https://www.gofundme.com/f/acef-uk',
    ca: 'https://www.gofundme.com/f/acef-canada',
    ng: 'https://www.gofundme.com/f/acef-nigeria',
    ke: 'https://www.gofundme.com/f/acef-kenya',
    za: 'https://www.gofundme.com/f/acef-south-africa',
    other: 'https://www.gofundme.com/f/acef-global'
};

export function DonateForm() {
    const [selectedCountry, setSelectedCountry] = useState('');

    const handleDonate = () => {
        if (!selectedCountry) return;
        const url = COUNTRY_URLS[selectedCountry];
        if (url) {
            window.open(url, '_blank');
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-xl border border-[#e5e9e7] p-6 md:p-8 flex flex-col gap-6 sticky top-24">
            <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-primary">volunteer_activism</span>
                <h3 className="text-text-main text-xl font-bold">Make a Contribution</h3>
            </div>

            {/* Country Selector */}
            <label className="flex flex-col gap-2 w-full">
                <span className="text-text-main text-sm font-bold">I am donating from...</span>
                <div className="relative">
                    <select
                        value={selectedCountry}
                        onChange={(e) => setSelectedCountry(e.target.value)}
                        className="form-input w-full appearance-none rounded-lg border border-[#dbe6e0] bg-white text-text-main h-12 px-4 pr-10 text-base focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    >
                        <option value="" disabled>Select your country</option>
                        <option value="us">United States</option>
                        <option value="uk">United Kingdom</option>
                        <option value="ca">Canada</option>
                        <option value="ng">Nigeria</option>
                        <option value="ke">Kenya</option>
                        <option value="za">South Africa</option>
                        <option value="other">Other International</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">
                        <span className="material-symbols-outlined">expand_more</span>
                    </div>
                </div>
                <span className="text-xs text-text-muted">Select a region to see specific projects.</span>
            </label>

            {/* Amount Presets */}
            <div className="flex flex-col gap-2">
                <span className="text-text-main text-sm font-bold">Select Amount</span>
                <div className="grid grid-cols-4 gap-2">
                    <button className="flex h-10 items-center justify-center rounded-lg bg-[#f0f4f2] hover:bg-primary/20 hover:text-primary border border-transparent hover:border-primary transition-all group">
                        <p className="text-text-main text-sm font-medium group-hover:text-primary">$25</p>
                    </button>
                    <button className="flex h-10 items-center justify-center rounded-lg bg-primary text-text-main border border-primary shadow-sm">
                        <p className="text-text-main text-sm font-bold">$50</p>
                    </button>
                    <button className="flex h-10 items-center justify-center rounded-lg bg-[#f0f4f2] hover:bg-primary/20 hover:text-primary border border-transparent hover:border-primary transition-all group">
                        <p className="text-text-main text-sm font-medium group-hover:text-primary">$100</p>
                    </button>
                    <button className="flex h-10 items-center justify-center rounded-lg bg-[#f0f4f2] hover:bg-primary/20 hover:text-primary border border-transparent hover:border-primary transition-all group">
                        <p className="text-text-main text-sm font-medium group-hover:text-primary">Other</p>
                    </button>
                </div>
            </div>

            {/* Custom Amount Input (Hidden by default logic in provided HTML, but good to have) */}
            <div className="relative hidden">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-main font-medium">$</span>
                <input className="w-full pl-8 h-12 rounded-lg border border-[#dbe6e0] bg-white text-text-main" placeholder="Enter amount" type="number" />
            </div>

            {/* Dynamic CTA */}
            <div className="pt-2">
                <button
                    onClick={handleDonate}
                    disabled={!selectedCountry}
                    className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 bg-primary hover:bg-[#0fd660] text-text-main shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined font-bold">lock</span>
                        <span className="text-base font-bold tracking-wide">
                            {selectedCountry ? 'Donate via GoFundMe' : 'Select Country to Donate'}
                        </span>
                    </div>
                </button>
                <div className="flex justify-center gap-4 mt-4 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                    <div className="h-6 w-auto flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">security</span>
                        <span className="text-xs font-semibold text-text-main">Secure SSL</span>
                    </div>
                    <div className="h-6 w-auto flex items-center gap-1">
                        <span className="material-symbols-outlined text-sm">verified</span>
                        <span className="text-xs font-semibold text-text-main">Verified NGO</span>
                    </div>
                </div>
            </div>

            {/* Recent Donations Ticker Placeholder */}
            <div className="mt-6 bg-white rounded-lg p-4 shadow-sm border border-[#e5e9e7] flex items-center gap-3 animate-pulse">
                <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-sm">favorite</span>
                </div>
                <div className="flex-1">
                    <p className="text-xs text-text-muted">Someone from <span className="font-bold text-text-main">Kenya</span> just donated <span className="font-bold text-primary">$25</span></p>
                </div>
                <span className="text-[10px] text-text-muted opacity-70">2m ago</span>
            </div>
        </div>
    );
}
