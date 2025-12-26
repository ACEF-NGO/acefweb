"use client";

import { useState } from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function GetInvolvedSidebar() {
    const [amount, setAmount] = useState('50');
    const [isDonating, setIsDonating] = useState(false);

    const handleDonate = async () => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            alert('Please enter a valid donation amount.');
            return;
        }

        setIsDonating(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        alert(`Thank you for your generous donation of $${amount}!`);
        setIsDonating(false);
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Donation Card */}
            <ScrollReveal delay={0.2}>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 lg:p-8">
                    <div className="flex items-start gap-4 mb-6">
                        <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <span className="material-symbols-outlined text-primary text-2xl">favorite</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-text-main dark:text-white">Support Our Mission</h3>
                            <p className="text-xs text-text-muted dark:text-gray-400 mt-1">Secure donation via Stripe</p>
                        </div>
                    </div>

                    <p className="text-sm text-text-muted dark:text-gray-400 mb-6 leading-relaxed">
                        Your contribution directly funds planting trees and educational workshops in rural communities.
                    </p>

                    <div className="flex flex-col gap-4">
                        <div className="grid grid-cols-3 gap-3">
                            {['25', '50', '100'].map((preset) => (
                                <button
                                    key={preset}
                                    onClick={() => setAmount(preset)}
                                    className={`h-12 text-sm font-bold rounded-lg border transition-all
                                        ${amount === preset
                                            ? 'bg-primary border-primary text-text-main shadow-lg shadow-primary/20'
                                            : 'bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-text-muted dark:text-gray-400 hover:border-primary hover:text-primary'
                                        }`}
                                >
                                    ${preset}
                                </button>
                            ))}
                        </div>

                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                            <input
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                className="w-full h-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg pl-8 pr-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all text-text-main dark:text-white font-medium"
                                placeholder="Custom Amount"
                                type="number"
                            />
                        </div>

                        <button
                            onClick={handleDonate}
                            disabled={isDonating}
                            className="w-full h-12 bg-[#171717] dark:bg-white text-white dark:text-black font-bold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-70 mt-2"
                        >
                            {isDonating ? 'Processing...' : 'Donate Now'}
                        </button>

                        <div className="flex justify-center gap-3 opacity-40 grayscale mt-2">
                            <img alt="Stripe" className="h-4" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf84xowax8dt3tAxXcTCtcbHIrhcl8Bv1EfjyiwzNTPDpegwpyw7wEZ82gRQ-1y5HDArMHifQH2btOuA8BoawPPNqYKhQFBi9qvX-aNXNwotzySj8c44wdZgEdsE7lkNsKjPvYne8vWUdWiCYlliMSBFBvCi-dEHULBVA3EpqS3oVouc8bN1Bk4VonV3JHohdokOw8L-w28MQ9Y9-HzSNkd6fjmFfB5m53KUJTk2nT0tJLYo1ZgLdlMtuIIO7jlHa3I54agPIZ-2sy" />
                            <img alt="Visa" className="h-3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkLi3-JuJfAAGhAUFo8iCH6lDaSxxYiicVAiFoeGa6E77l0Qy_XzwM9bF0j-3HhMtjcuM2eyfAK_faHIAPnyVLIWC7mTDpfjWNAryuMuEpk3Tgg88EhkytgRINqSmGLRXcGAhJnczFuFOKbSDmjq2dEnWT2hACfKRQ0r7JlwF8aaAA7RagW1nuz8hz_FzlmTttRFGHR5EHOQnb4dra1d7EGDBG5TRORTm2IH9A8k1IbGgSf4opdIwi3UDQL3BihZP0fHTQ-7o3V" />
                        </div>
                    </div>
                </div>
            </ScrollReveal>

            {/* Testimonial Box */}
            <ScrollReveal delay={0.4}>
                <div className="bg-[#eafbf0] dark:bg-primary/10 rounded-xl p-6 border border-primary/10">
                    <div className="flex gap-1 text-primary mb-3">
                        {[1, 2, 3, 4, 5].map(i => (
                            <span key={i} className="material-symbols-outlined text-sm fill-current">star</span>
                        ))}
                    </div>
                    <p className="text-sm italic text-text-main dark:text-gray-200 mb-6 leading-relaxed">
                        "Volunteering with ACEF changed my perspective on environmental impact. It's not just about planting trees; it's about empowering communities."
                    </p>
                    <div className="flex items-center gap-3">
                        <img
                            alt="Sarah J."
                            className="size-10 rounded-full object-cover ring-2 ring-white dark:ring-gray-800"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSZGhQyQhjpmD1TauHpbQ7OdLJ1VsMPtxK4B9Ici_dJFO4HdWvkcsyJDPA2ae9z6i5TjEoWqUOLETqR8YVi1mm6FioWNaMRrdnpcipIaOoI76dVpBKs5UhSlbtFQUkgyigG8ypJEVzx00cI0Nl7-DN8-o--DiPXeUNUybaWBnTFwr8LFxC3XTUkrFD_YEKoUXHM-VgM4RT5CtX9lMdhVmlEjZXiA1PDr6I8XymF3rJJWo88bCcr7mmUDdqIm0NB_CNlhxJ8p8kgQTu"
                        />
                        <div>
                            <p className="font-bold text-text-main dark:text-white text-xs">Sarah Jenkins</p>
                            <p className="text-[10px] text-text-muted dark:text-gray-400 uppercase tracking-wider">Community Lead</p>
                        </div>
                    </div>
                </div>
            </ScrollReveal>
        </div>
    );
}
