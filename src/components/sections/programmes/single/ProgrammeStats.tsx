export function ProgrammeStats() {
    const stats = [
        { icon: "groups", label: "Beneficiaries", value: "12,500+" },
        { icon: "forest", label: "Trees Planted", value: "50,000" },
        { icon: "location_on", label: "Communities", value: "12" },
        { icon: "calendar_month", label: "Duration", value: "5 Years" },
    ];

    return (
        <div className="flex justify-center -mt-10 relative z-20 px-5 lg:px-10">
            <div className="w-full max-w-[1280px] bg-white rounded-xl shadow-xl border border-[#f0f4f2] overflow-hidden">
                <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#f0f4f2]">
                    {stats.map((stat, index) => (
                        <div key={index} className="p-6 flex flex-col gap-1 items-center lg:items-start text-center lg:text-left hover:bg-background-light transition-colors group">
                            <div className="mb-2 p-2 bg-primary/10 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                <span className="material-symbols-outlined">{stat.icon}</span>
                            </div>
                            <p className="text-text-muted text-sm font-medium uppercase tracking-wide">{stat.label}</p>
                            <p className="text-text-main text-2xl lg:text-3xl font-bold">{stat.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
