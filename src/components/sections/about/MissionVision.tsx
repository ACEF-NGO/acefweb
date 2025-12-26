export function MissionVision() {
    return (
        <section className="w-full flex justify-center px-4 py-16 bg-background-light border-y border-[#dbe6e0]">
            <div className="max-w-[1200px] w-full">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Mission */}
                    <div className="flex flex-col p-8 bg-white rounded-2xl border border-[#dbe6e0] shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                            <span className="material-symbols-outlined text-[28px]">target</span>
                        </div>
                        <h3 className="text-xl font-bold text-text-main mb-3">Our Mission</h3>
                        <p className="text-text-muted leading-relaxed">To engage extensively on multi-faceted Climate action, environmental protection, and sustainable development related activities that would help bridge hunger and poverty gap, mitigate climate change, protect the environment and conserve natural resources in Africa.</p>
                    </div>
                    {/* Vision */}
                    <div className="flex flex-col p-8 bg-white rounded-2xl border border-[#dbe6e0] shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                            <span className="material-symbols-outlined text-[28px]">visibility</span>
                        </div>
                        <h3 className="text-xl font-bold text-text-main mb-3">Our Vision</h3>
                        <p className="text-text-muted leading-relaxed">To become the global leader in climate, environmental, and community service.</p>
                    </div>
                    {/* Objectives */}
                    <div className="flex flex-col p-8 bg-white rounded-2xl border border-[#dbe6e0] shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                            <span className="material-symbols-outlined text-[28px]">format_list_bulleted</span>
                        </div>
                        <h3 className="text-xl font-bold text-text-main mb-3">Key Objectives</h3>
                        <ul className="text-text-muted leading-relaxed space-y-2 list-disc list-inside">
                            <li>Promote economic empowerment and community participation</li>
                            <li>Provide education on sustainable development</li>
                            <li>Promote effective waste management</li>
                            <li>Empower action on water and sanitation</li>
                            <li>Develop environmental innovations</li>
                            <li>Campaign for sustainable development</li>
                            <li>Safeguard environmental protection rights</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
