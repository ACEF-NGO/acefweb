export function ProjectsHero() {
    return (
        <section className="relative h-[400px] md:h-[500px] w-full group overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center"
                data-alt="Generic aerial view of green forest canopy"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDX9eMQBPHTzBXIk6A_5e_yvj1_NpiczboZns6_f2pu-iRj-UezzF2qCqm6Zg8wS9apcV4rvBK3ePH-Et7olnkm-nWjdyeZersNbfmJulatFOEPuGAxh7nHWuzfqZE6sBfdLVWzYWFt6SOogFdJlkpaT0ato3LlDDlTZTuYL68Ys_nHZCCHVQ1bwJFaIPLyHSRdJDzU9TyVAf-ZIJb-GYEhJKEV76pzHgPKgBkQdxMaY5zu1LYURPX8iS9lbsv2xtJ_4H1-CwENWqFI")' }}
            >
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
            <div className="relative h-full max-w-[1280px] mx-auto px-4 md:px-10 flex flex-col justify-center">
                <div className="max-w-3xl animate-fade-in-up">
                    <div className="inline-block px-3 py-1 mb-4 border border-primary/50 bg-primary/20 text-primary-light rounded-full backdrop-blur-md">
                        <span className="text-xs font-bold uppercase tracking-wider text-white">Our Impact Portfolio</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-[-0.033em]">
                        Projects Changing the Future
                    </h1>
                    <p className="text-lg text-gray-200 max-w-xl leading-relaxed">
                        Explore how we are working with communities across Africa to restore ecosystems, provide clean energy, and build sustainable livelihoods.
                    </p>
                </div>
            </div>
        </section>
    );
}
