export function CoreValues() {
    const values = [
        { icon: "public", title: "Pan-African Unity", desc: "Building solidarity across the continent." },
        { icon: "balance", title: "Climate Justice", desc: "Resilient Africa environmental justice." },
        { icon: "groups", title: "Community-Driven", desc: "Grassroots transformation and empowerment." },
        { icon: "diversity_3", title: "Inclusivity & Diversity", desc: "Equitable participation for all." },
        { icon: "verified_user", title: "Integrity & Transparency", desc: "Accountability in all actions." },
        { icon: "school", title: "Knowledge Sovereignty", desc: "Intergenerational learning and wisdom." }
    ];

    return (
        <section className="w-full flex justify-center px-4 py-16 bg-white">
            <div className="max-w-[960px] w-full flex flex-col gap-10">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold text-text-main mb-4">Our Core Values</h2>
                    <p className="text-text-muted">The principles that guide every decision we make and every partnership we build.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {values.map((value, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-6 rounded-xl bg-background-light border border-[#ebf2ef]">
                            <span className="material-symbols-outlined text-primary text-[32px] mb-3">{value.icon}</span>
                            <h4 className="font-bold text-text-main text-lg">{value.title}</h4>
                            <p className="text-sm text-text-muted mt-2">{value.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
