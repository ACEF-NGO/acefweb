export function ProgrammesHero() {
    return (
        <section className="w-full flex justify-center px-4 md:mt-8">
            <div
                className="max-w-[1200px] w-full rounded-xl overflow-hidden shadow-lg relative min-h-[400px] md:min-h-[480px] flex flex-col items-center justify-center p-6 md:p-12 text-center"
                style={{
                    backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAmiE0mD9OWz7hOjj11xkwUu3KsZryj5wxWGEPYLotJZYOMbMvn7tHcepkf6e6HGrSeWw48oYjJWm9THcVTRXYBC_59XRMDTopItccxxnDE0W5FJfSlc-ztIStIDbSg6x3HTk1Ibt3ag3jjEc_enCTSKpcRDxJh7GKIFnUbFBstq7Q49PXMFgJzK-Jql01KhXcqx01TxnDWSAze9cyllv021LmlDO8ewpZHuHjLUhaxcZi1Dx9b9FNHDke0LH3sA-Pvav8VeEp_cAUX")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            >
                <div className="flex flex-col gap-3 max-w-2xl relative z-10">
                    <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                        Our Programmes
                    </h1>
                    <h2 className="text-white/90 text-lg md:text-xl font-normal leading-relaxed">
                        Driving sustainable change across Africa through targeted environmental initiatives and community empowerment.
                    </h2>
                </div>
                <button className="mt-8 flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-8 bg-primary text-[#111814] text-base font-bold leading-normal tracking-[0.015em] hover:bg-white hover:text-primary transition-colors shadow-lg relative z-10">
                    <span className="truncate">Explore Initiatives</span>
                </button>
            </div>
        </section>
    );
}
