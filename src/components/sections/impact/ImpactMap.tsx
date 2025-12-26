export function ImpactMap() {
    return (
        <section className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-[1280px] mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-text-main tracking-tight mb-2">Our Footprint Across Africa</h2>
                        <p className="text-text-muted max-w-lg">Click on the interactive markers to see specific regional impact data and active field offices.</p>
                    </div>
                    <div className="flex gap-2">
                        <span className="flex items-center gap-2 text-xs font-bold uppercase text-text-muted">
                            <span className="size-3 rounded-full bg-primary"></span> Active
                        </span>
                        <span className="flex items-center gap-2 text-xs font-bold uppercase text-text-muted ml-4">
                            <span className="size-3 rounded-full bg-gray-300"></span> Planned
                        </span>
                    </div>
                </div>

                {/* Interactive Map Container */}
                <div className="relative w-full aspect-[16/9] md:aspect-[2/1] rounded-2xl bg-[#eef4f1] overflow-hidden border border-[#dbe6e0]">
                    {/* Map Background Image */}
                    <img
                        alt="Stylized map graphic of the African continent"
                        className="w-full h-full object-cover opacity-50 grayscale mix-blend-multiply"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRrF5UWgUpqdo-v9ypfVM73gRl-sDEl7BZmApW0XRvWWhnEqv3PAhXixvj9fjuI9iiMFI0Mkj3RWoVwASB800bihQgs-gPvDq7uBziJU7hfgdneVGrBG-OWR-v9gad5QDIzLZsi0gY3XOKApseDGAsNZcwJh_xsVqkHuzr5K2tZhkrAbTcErXTxWl3dQlZnR2tl26bGGs_-dPgZe_mxgCWBBWzNrPrwAuBGh2xTQw37lMwVRqI59Me0tntrfhukXER0mpMW-pcdlY2"
                    />
                    {/* Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent pointer-events-none"></div>

                    {/* Marker 1: Kenya */}
                    <div className="absolute top-[50%] left-[65%] group">
                        <div className="relative flex items-center justify-center size-6 cursor-pointer">
                            <div className="absolute size-full rounded-full border-2 border-primary animate-ping opacity-75"></div>
                            <div className="size-3 bg-primary rounded-full shadow-[0_0_10px_rgba(19,236,109,0.6)]"></div>
                        </div>
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                            <div className="bg-white p-3 rounded-lg shadow-xl border border-gray-100 text-center relative">
                                <h4 className="font-bold text-text-main text-sm">Kenya</h4>
                                <p className="text-xs text-text-muted mt-1">5 Projects • Water Security</p>
                                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-white"></div>
                            </div>
                        </div>
                    </div>

                    {/* Marker 2: Nigeria */}
                    <div className="absolute top-[45%] left-[45%] group">
                        <div className="relative flex items-center justify-center size-6 cursor-pointer">
                            <div className="absolute size-full rounded-full border-2 border-primary animate-ping opacity-75"></div>
                            <div className="size-3 bg-primary rounded-full shadow-[0_0_10px_rgba(19,236,109,0.6)]"></div>
                        </div>
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                            <div className="bg-white p-3 rounded-lg shadow-xl border border-gray-100 text-center relative">
                                <h4 className="font-bold text-text-main text-sm">Nigeria</h4>
                                <p className="text-xs text-text-muted mt-1">Reforestation Init.</p>
                                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-white"></div>
                            </div>
                        </div>
                    </div>

                    {/* Marker 3: South Africa */}
                    <div className="absolute top-[80%] left-[55%] group">
                        <div className="relative flex items-center justify-center size-6 cursor-pointer">
                            <div className="absolute size-full rounded-full border-2 border-primary animate-ping opacity-75"></div>
                            <div className="size-3 bg-primary rounded-full shadow-[0_0_10px_rgba(19,236,109,0.6)]"></div>
                        </div>
                        {/* Tooltip */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                            <div className="bg-white p-3 rounded-lg shadow-xl border border-gray-100 text-center relative">
                                <h4 className="font-bold text-text-main text-sm">South Africa</h4>
                                <p className="text-xs text-text-muted mt-1">Urban Resilience</p>
                                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-white"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
