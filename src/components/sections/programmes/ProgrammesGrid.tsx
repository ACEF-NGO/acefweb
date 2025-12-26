import Link from 'next/link';

export function ProgrammesGrid() {
    const programmes = [
        {
            title: "Mangrove Restoration",
            slug: "mangrove-restoration",
            category: "Conservation",
            icon: "water_drop",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAYOfifscStc_lRyyD-fcMY0woZ8UA3EMmTPFnlaCfjHSQ9mcE_1Io6S7c109vndwbO0tSlAVDb2x-6m_Ou_VA9KxPHvuqypDx9Ls4yLaCB0qVSsY2AttJCSSUMTriVT7P_RVreYgUgtD675LOpy8u8_PTaiZzaFXWtZ0NW6xU3RtEErP-czTJ9NOF9HLR6MuyQXl0-EowVTyxqsNE5uRuAYBo5uOk4_Z9BwoWLxkZ2reiywv0N2ulV6oiWYUSClcleiJaMpclRXvef",
            description: "Rehabilitating coastal ecosystems to protect shorelines and sequester carbon. We work with local communities to plant and monitor mangrove forests.",
            stats: "4 Projects Active"
        },
        {
            title: "Marine Conservation",
            slug: "marine-conservation",
            category: "Marine",
            icon: "scuba_diving",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzRXmO_eioVk51jb3H-6_KjvsBBRPR67a9GwWxX06sPkuoLf62SMHi3TVYEobMvj5CE5XWIwC8gs0UG_ZRk0yYABr9ZWY8K8k6iVlbRQBvrstqN35I-v_ixM98JwXn2AfMATyYPxDpkn-Ej16V9L7LfMKcFcxNBE-3RYfBvTEgVLFGyeBcyjoMmmL7SiaNiAOL1RDZhuLLdaoDRgd-DW2ynA9xdl7nYp3xe2zFSUSERuD2csqe6bXKKxuMvi1Z-Cbx7VJZBJ8FEOK5",
            description: "Protecting biodiversity in our oceans through community-led patrols, reef restoration, and policy advocacy against illegal fishing.",
            stats: "2 Regions"
        },
        {
            title: "Waste Management",
            slug: "waste-management",
            category: "Urban",
            icon: "recycling",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKo-FYPS0SuNQk3sEMYCZu65YQPllaGdtiLLqG4kDh9kAfTKQAHzG0IlkH9lw3pMvHyYXZNYVgfIr_jLoiL6mu-1R_xGw7Si2zWaHvdvnwBlxETrQUWvM59DByEejngvzZRSqimMwKjppPeE6mmADXEH1eAciAW74PqG9UArVTgKHr06Xs6xO-xMD7Kbf5Y004n7UbcNI28E8w8Y1CKXsKU00utqSjHHInIfAO5S-uk-G_PRLwp-qwf8r5v1ytTMCGSAva5dJZrZgT",
            description: "Implementing circular economy models to reduce plastic pollution in urban centers. Supporting local entrepreneurs in waste-to-value chains.",
            stats: "15 Partners"
        },
        {
            title: "Climate Education",
            slug: "climate-education",
            category: "Education",
            icon: "school",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuATUiN_DO3_mc3UI4wjvUQrJ9_-HYuf7P2kfGZaDGbmDpRUoH3oRXOSExT6Q4VIdyFT0d978UyKUjJz_3L9JIGcz4phC7n6AKAfv4Q5eEQv6lqF7aRWOg9Bl1X7k4L_UXLHmTwzWrFuQ6YZ06i3J8BRuQG4wRKJNTWuMgxrKFnNxsbP430woGvISf7XY9SjQe0W2K_yeUDizL3cUuQa3xEkaARYUgBV8Uvdqn1yXIGXQ7FMdb1GIhlovwbEMcafJbWCeJKeSHnxAChk",
            description: "Empowering the next generation with the knowledge to lead climate action. Workshops, school curriculums, and youth leadership camps.",
            stats: "50+ Schools"
        },
        {
            title: "Sustainable Farming",
            slug: "sustainable-farming-initiative",
            category: "Agriculture",
            icon: "agriculture",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8ZjpENwW39GzJWMZwuSxG9YGf3oS2Gwqjn5L2p5c70CICCZRJEHcTzUPi0fD5NvENXcdsPe3jmYUJTrdwooJzKcNS9i5cvkYLuOfyMfZ_OzxYbnDLJB8N4lCj43Oe2m57rpAIeHxChhzFgET5pccDFIxx69UBTX3d0TGEk6sLiZCOR8rD3AAU6xYOqYkaA6qikKhzklqUba0AkhIC2aJIVFP6Hab1PjbhkXNM8N9VfuLIWTXjZxJggfdF6K67maiTaV_9HwhYILs1",
            description: "Promoting agroecology and resilient crop varieties to ensure food security while regenerating soil health across rural communities.",
            stats: "12k Farmers"
        },
        {
            title: "Renewable Access",
            slug: "renewable-access",
            category: "Energy",
            icon: "solar_power",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6WiP0BSHQgkthiGfo_bgrJKTtQShYKf8ISnBye0dODM_8c2Q6Rdogyy_8whWe9UCT58Jd4x7VZCwp-WeO5TwpCjFD1ug-YeqK6uovw8kAoleyElR5uxsLCOv2TuhDlLHb5QYFTnL8FLGBB-fIObvGvQKdyAvUFGHBxHtQqbdCr6tzNlKyC7yJpqpzDdLQr2lFXpsfPvoLlP3hNsczxrJcT0tgxI0sklxu5-3xsF2eDcJrjURAiK5RR2WVFrPDtdSnxz9-JXrsoHSv",
            description: "Bridging the energy gap with off-grid solar solutions for remote villages, powering schools, clinics, and small businesses.",
            stats: "200+ Installations"
        }
    ];

    return (
        <section className="w-full flex justify-center px-4 py-12 bg-white dark:bg-gray-900">
            <div className="max-w-[1200px] w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {programmes.map((item, index) => (
                    <article key={index} className="group flex flex-col rounded-xl overflow-hidden bg-white dark:bg-gray-800 border border-[#dbe6e0] dark:border-gray-700 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                        <div className="relative h-48 w-full overflow-hidden">
                            <img
                                alt={item.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                src={item.image}
                            />
                            <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 px-2 py-1 rounded text-xs font-bold text-primary backdrop-blur-sm">
                                {item.category}
                            </div>
                        </div>
                        <div className="flex flex-col flex-1 p-5 gap-3">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-full bg-primary/10 text-primary">
                                    <span className="material-symbols-outlined">{item.icon}</span>
                                </div>
                                <h3 className="text-lg font-bold text-text-main dark:text-white">{item.title}</h3>
                            </div>
                            <p className="text-sm text-text-muted dark:text-gray-400 leading-relaxed line-clamp-3">
                                {item.description}
                            </p>
                            <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#dbe6e0]/50 dark:border-gray-700">
                                <span className="text-xs font-medium text-text-muted dark:text-gray-400">{item.stats}</span>
                                <Link href={`/programmes/${item.slug}`} className="text-sm font-bold text-primary flex items-center gap-1 group/btn">
                                    Learn More
                                    <span className="material-symbols-outlined text-base transition-transform group-hover/btn:translate-x-1">arrow_forward</span>
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
