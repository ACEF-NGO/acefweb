export function ImpactStats() {
    return (
        <section className="w-full px-4 sm:px-6 lg:px-8 -mt-8 mb-16 relative z-10">
            <div className="max-w-[1280px] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Stat Card 1 */}
                    <div className="flex flex-col gap-1 p-8 rounded-xl bg-white border border-[#dbe6e0] shadow-sm hover:shadow-md transition-shadow group">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-primary/20 rounded-lg text-text-main group-hover:bg-primary transition-colors">
                                <span className="material-symbols-outlined">flag</span>
                            </div>
                            <p className="text-text-muted font-medium text-sm uppercase tracking-wider">Countries Reached</p>
                        </div>
                        <p className="text-5xl font-black text-text-main tracking-tight">12</p>
                    </div>
                    {/* Stat Card 2 */}
                    <div className="flex flex-col gap-1 p-8 rounded-xl bg-white border border-[#dbe6e0] shadow-sm hover:shadow-md transition-shadow group">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-primary/20 rounded-lg text-text-main group-hover:bg-primary transition-colors">
                                <span className="material-symbols-outlined">forest</span>
                            </div>
                            <p className="text-text-muted font-medium text-sm uppercase tracking-wider">Trees Planted</p>
                        </div>
                        <p className="text-5xl font-black text-text-main tracking-tight">1.2M</p>
                    </div>
                    {/* Stat Card 3 */}
                    <div className="flex flex-col gap-1 p-8 rounded-xl bg-white border border-[#dbe6e0] shadow-sm hover:shadow-md transition-shadow group">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-primary/20 rounded-lg text-text-main group-hover:bg-primary transition-colors">
                                <span className="material-symbols-outlined">engineering</span>
                            </div>
                            <p className="text-text-muted font-medium text-sm uppercase tracking-wider">Active Projects</p>
                        </div>
                        <p className="text-5xl font-black text-text-main tracking-tight">45</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
