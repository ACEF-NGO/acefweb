export function ProgrammesStats() {
    const stats = [
        { icon: "rocket_launch", label: "Projects Launched", value: "50+" },
        { icon: "forest", label: "Trees Planted", value: "10k+" },
        { icon: "groups", label: "Lives Impacted", value: "500k" },
        { icon: "handshake", label: "Partners", value: "35" },
    ];

    return (
        <section className="w-full flex justify-center px-4 py-8">
            <div className="max-w-[1200px] w-full grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                    <div key={index} className="flex flex-col gap-2 rounded-lg p-6 border border-[#dbe6e0] bg-white shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="material-symbols-outlined text-primary">{stat.icon}</span>
                            <p className="text-text-muted text-sm font-medium">{stat.label}</p>
                        </div>
                        <p className="text-text-main text-3xl font-bold leading-tight">{stat.value}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
