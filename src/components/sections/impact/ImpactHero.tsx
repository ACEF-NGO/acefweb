export function ImpactHero() {
    return (
        <section className="relative w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-background-light">
            <div className="max-w-[960px] mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-text-main text-xs font-bold uppercase tracking-wide mb-6">
                    <span className="material-symbols-outlined text-sm">public</span>
                    Transparency Report 2023-2024
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-text-main mb-6 leading-[1.1]">
                    Real Impact.<br />
                    <span className="text-primary relative inline-block">
                        Measurable Change.
                        <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-30" preserveAspectRatio="none" viewBox="0 0 100 10">
                            <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="8"></path>
                        </svg>
                    </span>
                </h1>
                <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-8">
                    We believe in radical transparency. Explore our data-driven achievements and ongoing reforestation programs across the African continent.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="h-12 px-8 rounded-lg bg-text-main text-white font-bold text-sm hover:opacity-90 transition flex items-center gap-2">
                        Download Annual Report
                        <span className="material-symbols-outlined text-lg">download</span>
                    </button>
                    <button className="h-12 px-8 rounded-lg border border-[#dbe6e0] text-text-main font-bold text-sm hover:bg-gray-50 transition flex items-center gap-2">
                        View Methodology
                    </button>
                </div>
            </div>
        </section>
    );
}
