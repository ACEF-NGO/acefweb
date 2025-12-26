"use client";

import { useState } from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function GetInvolvedForm() {
    const [activeTab, setActiveTab] = useState('volunteer');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        location: '',
        interest: 'Reforestation Projects',
        message: '',
        newsletter: false
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        alert('Thank you for your interest! We will get back to you soon.');
        setIsSubmitting(false);
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            location: '',
            interest: 'Reforestation Projects',
            message: '',
            newsletter: false
        });
    };

    return (
        <ScrollReveal>
            {/* Main Card Container */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                {/* Tabs Header */}
                <div className="flex border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                    {[
                        { id: 'volunteer', icon: 'volunteer_activism', label: 'Volunteer' },
                        { id: 'partner', icon: 'handshake', label: 'Partner' },
                        { id: 'collaborate', icon: 'groups', label: 'Collaborate' }
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 py-4 px-2 flex items-center justify-center gap-2 text-sm font-bold transition-all
                                ${activeTab === tab.id
                                    ? 'bg-white dark:bg-gray-800 text-text-main dark:text-white shadow-[0_-2px_0_0_#13ec6d_inset]'
                                    : 'text-text-muted dark:text-gray-400 hover:text-text-main dark:hover:text-white hover:bg-white/50'}
                            `}
                        >
                            <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                            <span>{tab.label}</span>
                        </button>
                    ))}
                </div>

                <div className="p-8">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-text-main dark:text-white mb-2">
                            {activeTab === 'volunteer' && 'Volunteer Application'}
                            {activeTab === 'partner' && 'Partner with Us'}
                            {activeTab === 'collaborate' && 'Collaboration Request'}
                        </h2>
                        <p className="text-text-muted dark:text-gray-400 text-sm">
                            Join our network of passionate individuals making a difference on the ground.
                        </p>
                    </div>

                    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-text-main dark:text-gray-300">First Name</label>
                                <input
                                    required
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleInputChange}
                                    className="h-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                                    placeholder="Jane"
                                    type="text"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-text-main dark:text-gray-300">Last Name</label>
                                <input
                                    required
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    className="h-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                                    placeholder="Doe"
                                    type="text"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-text-main dark:text-gray-300">Email Address</label>
                                <input
                                    required
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="h-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                                    placeholder="jane@example.com"
                                    type="email"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-xs font-bold text-text-main dark:text-gray-300">Location</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-[18px]">location_on</span>
                                    <input
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        className="w-full h-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg pl-10 pr-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all"
                                        placeholder="City, Country"
                                        type="text"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-text-main dark:text-gray-300">Areas of Interest</label>
                            <div className="relative">
                                <select
                                    name="interest"
                                    value={formData.interest}
                                    onChange={handleInputChange}
                                    className="w-full h-12 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
                                >
                                    <option>Reforestation Projects</option>
                                    <option>Community Education</option>
                                    <option>Wildlife Conservation</option>
                                    <option>Sustainable Agriculture</option>
                                </select>
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none material-symbols-outlined text-gray-400">expand_more</span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2">
                            <label className="text-xs font-bold text-text-main dark:text-gray-300">Why do you want to volunteer?</label>
                            <textarea
                                required
                                name="message"
                                value={formData.message}
                                onChange={handleInputChange}
                                className="min-h-[120px] bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg p-4 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                                placeholder="Tell us about your motivation..."
                            ></textarea>
                        </div>

                        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setFormData(prev => ({ ...prev, newsletter: !prev.newsletter }))}>
                            <div className={`size-5 rounded border flex items-center justify-center transition-colors 
                                ${formData.newsletter
                                    ? 'bg-primary border-primary'
                                    : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-600 group-hover:border-primary'}`}
                            >
                                {formData.newsletter && <span className="material-symbols-outlined text-white text-sm font-bold">check</span>}
                            </div>
                            <label className="text-sm text-text-muted dark:text-gray-400 cursor-pointer select-none">
                                Sign me up for the monthly newsletter to stay updated.
                            </label>
                        </div>

                        <button
                            disabled={isSubmitting}
                            className="mt-4 h-12 bg-primary hover:bg-[#0fd660] text-black font-bold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg shadow-primary/20"
                            type="submit"
                        >
                            {isSubmitting ? (
                                <>
                                    <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></span>
                                    <span>Submitting...</span>
                                </>
                            ) : (
                                <>
                                    <span>Submit Application</span>
                                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </ScrollReveal>
    );
}
