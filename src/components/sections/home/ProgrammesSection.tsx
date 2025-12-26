import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ProgrammesSection() {
    const programmes = [
        {
            icon: "wb_twilight",
            title: "Climate Resilience & Adaptation",
            desc: "Community-based adaptation training, climate-smart agriculture, and resilient WASH infrastructure development."
        },
        {
            icon: "solar_power",
            title: "Climate Mitigation & Sustainable Energy",
            desc: "Renewable energy workshops, promoting energy efficiency, and supporting reforestation initiatives."
        },
        {
            icon: "flight",
            title: "Climate Migration, Peace & Security",
            desc: "Awareness campaigns on climate migration, supporting peacebuilding through environmental cooperation."
        },
        {
            icon: "recycling",
            title: "Chemicals & Waste Management",
            desc: "Waste-to-value workshops, promoting sustainable consumption and responsible chemical use."
        },
        {
            icon: "forest",
            title: "Natural Resources Conservation",
            desc: "Tree planting, river/coastal clean-ups, sustainable land and water management for terrestrial and aquatic ecosystems."
        },
        {
            icon: "water_drop",
            title: "WASH (Water, Sanitation, Hygiene)",
            desc: "Water conservation awareness, safe sanitation practices, and integrated water resource management."
        },
        {
            icon: "agriculture",
            title: "Agriculture & Food Security",
            desc: "Training on organic farming, permaculture, food processing, and market access for youth farmers."
        },
        {
            icon: "school",
            title: "Education Access",
            desc: "Environmental clubs in schools, online learning platforms, and public awareness campaigns."
        },
        {
            icon: "health_and_safety",
            title: "Health Access",
            desc: "Training youth as community health advocates and promoting sustainable, healthy living practices."
        },
        {
            icon: "work",
            title: "Youth Empowerment & Job Creation",
            desc: "Mentorship programs, business development support, and facilitating access to green finance."
        }
    ];

    return (
        <section className="py-20 px-4 md:px-10 bg-background-light dark:bg-[#0c1a12]" id="programmes">
            <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
                <ScrollReveal>
                    <div className="flex flex-col md:flex-row justify-between items-end gap-6">
                        <div className="max-w-[600px]">
                            <h2 className="text-3xl font-bold leading-tight tracking-tight mb-4 text-text-main dark:text-white">Our Programmes</h2>
                            <p className="text-text-muted dark:text-gray-400">We focus on high-impact areas where community action can drive systemic change in climate resilience.</p>
                        </div>
                        <a className="text-primary font-bold hover:underline" href="#">View All Programmes</a>
                    </div>
                </ScrollReveal>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {programmes.map((prog, index) => (
                        <ScrollReveal key={index} delay={index * 0.1} width="fit-content">
                            <div className="bg-white dark:bg-[#1A2C22] p-8 rounded-xl shadow-sm hover:shadow-md transition-all group h-full">
                                <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-black transition-colors">
                                    <span className="material-symbols-outlined">{prog.icon}</span>
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-text-main dark:text-white">{prog.title}</h3>
                                <p className="text-text-muted dark:text-gray-400 mb-4">{prog.desc}</p>
                                <a className="inline-flex items-center text-sm font-bold text-text-main dark:text-white hover:text-primary" href="#">
                                    Read more <span className="material-symbols-outlined text-sm ml-1">chevron_right</span>
                                </a>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
