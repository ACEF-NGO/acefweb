export function FocusAreas() {
    const areas = [
        {
            title: "Water Conservation",
            icon: "water_drop",
            description: "Implementing drip irrigation systems and rainwater harvesting structures to maximize water efficiency in arid zones."
        },
        {
            title: "Soil Regeneration",
            icon: "grass",
            description: "Promoting composting, mulching, and minimal tillage to restore soil organic matter and fertility naturally."
        },
        {
            title: "Market Access",
            icon: "storefront",
            description: "Creating cooperatives to aggregate produce and connecting farmers directly to regional markets to ensure fair pricing."
        },
        {
            title: "Education & Training",
            icon: "school",
            description: "Hands-on field schools teaching climate resilience, financial literacy, and sustainable farming techniques."
        }
    ];

    return (
        <section className="scroll-mt-24" id="focus-areas">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-text-main text-2xl lg:text-3xl font-bold tracking-tight">Focus Areas</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
                {areas.map((area, index) => (
                    <div key={index} className="bg-white border border-[#f0f4f2] rounded-xl p-6 hover:shadow-lg transition-shadow group">
                        <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-text-main transition-colors text-text-muted">
                            <span className="material-symbols-outlined text-[28px]">{area.icon}</span>
                        </div>
                        <h3 className="text-lg font-bold text-text-main mb-2">{area.title}</h3>
                        <p className="text-text-muted text-sm leading-relaxed mb-4">{area.description}</p>
                        <a className="inline-flex items-center text-sm font-bold text-primary hover:text-green-600" href="#">
                            Learn more <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}
