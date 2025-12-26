export function SingleProjectHero() {
    return (
        <section className="relative h-[60vh] min-h-[500px] w-full group overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                data-alt="Lush green landscape in Kenya Rift Valley with misty mountains"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD4_q-YoOE5LYV9HPE6Q-BjAIMbMLhGZa57UTZdjnghDvmYJUeHujojXpvfW2T4ubpm0bNtiF1H0vcpzJ6FuckE5HWOcu3opBIVN3k-TTKSfiyBOYvoqNZCPOcFj6yDxeUWJz2vpuxdyb6zIPiGpsyy062eZSI899C5alOfTZuWwlbWvo4lfHyyuFh2y6ZgCzT65_szu2zjBNCKQ5hARZ1ZvK6uVUZF38EFbLeQPDHqXiAE8_fscj4NjThXwQHDolcSkCZ048MWTkB5")' }}
            >
            </div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

            {/* Content */}
            <div className="relative h-full max-w-[1280px] mx-auto px-4 md:px-10 flex flex-col justify-end pb-12">
                <div className="max-w-3xl animate-fade-in-up">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-primary text-text-main text-xs font-bold uppercase tracking-wider rounded-full">Ongoing</span>
                        <div className="flex items-center gap-1 text-white/90 text-sm font-medium bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                            <span className="material-symbols-outlined text-[16px]">location_on</span>
                            Kenya
                        </div>
                        <div className="flex items-center gap-1 text-white/90 text-sm font-medium bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                            <span className="material-symbols-outlined text-[16px]">calendar_month</span>
                            Started Jan 2023
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                        Reforestation in the Rift Valley
                    </h1>
                    <p className="text-lg text-gray-200 max-w-2xl mb-8">
                        Restoring 500 hectares of degraded land to improve soil health and provide sustainable livelihoods for local farming communities.
                    </p>
                    <div className="flex gap-4">
                        <button className="bg-primary hover:bg-primary/90 text-text-main font-bold h-12 px-8 rounded-lg transition-all transform active:scale-95 flex items-center gap-2">
                            Support this Project
                        </button>
                        <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-bold h-12 px-8 rounded-lg transition-all flex items-center gap-2">
                            <span className="material-symbols-outlined">play_circle</span>
                            Watch Video
                        </button>
                    </div>
                </div>
            </div>

            {/* Slider Indicators (Visual Only) */}
            <div className="absolute bottom-6 right-10 flex gap-2">
                <div className="w-8 h-1 bg-primary rounded-full"></div>
                <div className="w-8 h-1 bg-white/30 rounded-full"></div>
                <div className="w-8 h-1 bg-white/30 rounded-full"></div>
            </div>

            {/* Slider Arrows (Visual Only) */}
            <button className="absolute top-1/2 left-4 md:left-10 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-2 rounded-full hidden md:block">
                <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="absolute top-1/2 right-4 md:right-10 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white p-2 rounded-full hidden md:block">
                <span className="material-symbols-outlined">chevron_right</span>
            </button>
        </section>
    );
}
