export function Accreditations() {
    return (
        <section className="w-full flex justify-center px-4 py-16 bg-background-light border-y border-[#dbe6e0]">
            <div className="max-w-[1200px] w-full text-center">
                <p className="text-sm font-bold text-text-muted uppercase tracking-wider mb-8">Trusted by Global Partners</p>
                <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    <div className="flex items-center gap-2 text-2xl font-bold text-text-main" title="UN Environment Programme">
                        <span className="material-symbols-outlined text-4xl">globe_uk</span> UNEP
                    </div>
                    <div className="flex items-center gap-2 text-2xl font-bold text-text-main" title="Green Climate Fund">
                        <span className="material-symbols-outlined text-4xl">savings</span> GCF
                    </div>
                    <div className="flex items-center gap-2 text-2xl font-bold text-text-main" title="World Wildlife Fund">
                        <span className="material-symbols-outlined text-4xl">pets</span> WWF
                    </div>
                    <div className="flex items-center gap-2 text-2xl font-bold text-text-main" title="African Union">
                        <span className="material-symbols-outlined text-4xl">stars</span> AU
                    </div>
                </div>
            </div>
        </section>
    );
}
