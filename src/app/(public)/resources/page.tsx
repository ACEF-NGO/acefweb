'use client';

import { useState } from 'react';

export default function ResourcesPage() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const categories = [
        { id: 'all', name: 'All Resources' },
        { id: 'climate', name: 'Climate Action' },
        { id: 'waste', name: 'Waste Management' },
        { id: 'water', name: 'WASH' },
        { id: 'policy', name: 'Policy & Advocacy' },
        { id: 'education', name: 'Education' }
    ];

    const resources = [
        {
            title: "Africa Climate Resilience Report 2024",
            category: "climate",
            type: "Report",
            description: "Comprehensive analysis of climate adaptation strategies across 14 African countries.",
            locked: false,
            size: "2.4 MB",
            date: "2024"
        },
        {
            title: "Youth-Led Climate Action Toolkit",
            category: "education",
            type: "Guide",
            description: "Practical handbook for youth organizing climate initiatives in their communities.",
            locked: false,
            size: "1.8 MB",
            date: "2024"
        },
        {
            title: "Circular Economy in Africa: Best Practices",
            category: "waste",
            type: "Research Paper",
            description: "Case studies of successful waste-to-value programs across African cities.",
            locked: true,
            size: "3.2 MB",
            date: "2024"
        },
        {
            title: "WASH Infrastructure for Rural Communities",
            category: "water",
            type: "Technical Guide",
            description: "Engineering solutions for sustainable water access in water-stressed regions.",
            locked: false,
            size: "5.1 MB",
            date: "2023"
        },
        {
            title: "UNFCCC COP Participation Guide for Youth",
            category: "policy",
            type: "Policy Brief",
            description: "Navigating UN climate negotiations and amplifying grassroots voices.",
            locked: true,
            size: "1.2 MB",
            date: "2024"
        },
        {
            title: "Marine Conservation & Blue Economy",
            category: "climate",
            type: "Report",
            description: "Strategies for protecting coastal ecosystems while supporting local livelihoods.",
            locked: false,
            size: "4.3 MB",
            date: "2023"
        }
    ];

    const filteredResources = resources.filter(resource => {
        const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
        const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            resource.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <main className="pt-24 pb-16 min-h-screen bg-[#F6F8F7] dark:bg-black">
            {/* Hero */}
            <section className="px-4 py-12 md:py-16">
                <div className="max-w-[1280px] mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-text-main dark:text-white mb-4">
                        Knowledge Hub
                    </h1>
                    <p className="text-lg text-text-muted dark:text-gray-400 max-w-2xl mx-auto">
                        Access research, reports, and educational materials to advance climate action across Africa
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="px-4 mb-8">
                <div className="max-w-[1280px] mx-auto">
                    <div className="flex flex-col md:flex-row gap-4 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm">
                        <div className="flex-1">
                            <div className="relative">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                                    search
                                </span>
                                <input
                                    type="text"
                                    placeholder="Search resources..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-text-main dark:text-white placeholder-gray-400 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                />
                            </div>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`px-4 py-2.5 rounded-lg font-medium transition-all ${selectedCategory === cat.id
                                        ? 'bg-primary text-black'
                                        : 'bg-gray-100 dark:bg-gray-700 text-text-main dark:text-white hover:bg-gray-200 dark:hover:bg-gray-600'
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Resources Grid */}
            <section className="px-4">
                <div className="max-w-[1280px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredResources.map((resource, index) => (
                            <div
                                key={index}
                                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-3">
                                        <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                                            {resource.type}
                                        </span>
                                        {resource.locked && (
                                            <span className="material-symbols-outlined text-gray-400 text-[20px]">
                                                lock
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="text-xl font-bold text-text-main dark:text-white mb-2">
                                        {resource.title}
                                    </h3>
                                    <p className="text-sm text-text-muted dark:text-gray-400 mb-4 line-clamp-2">
                                        {resource.description}
                                    </p>
                                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500 mb-4">
                                        <span>{resource.size}</span>
                                        <span>{resource.date}</span>
                                    </div>
                                    <button
                                        className={`w-full py-2.5 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${resource.locked
                                            ? 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 cursor-not-allowed'
                                            : 'bg-primary text-black hover:bg-green-400'
                                            }`}
                                        disabled={resource.locked}
                                    >
                                        {resource.locked ? (
                                            <>
                                                <span className="material-symbols-outlined text-[18px]">lock</span>
                                                Members Only
                                            </>
                                        ) : (
                                            <>
                                                <span className="material-symbols-outlined text-[18px]">download</span>
                                                Download
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {filteredResources.length === 0 && (
                        <div className="text-center py-16">
                            <span className="material-symbols-outlined text-6xl text-gray-300 dark:text-gray-600 mb-4">
                                search_off
                            </span>
                            <p className="text-text-muted dark:text-gray-400">
                                No resources found matching your search
                            </p>
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}
