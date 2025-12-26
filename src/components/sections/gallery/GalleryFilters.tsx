export function GalleryFilters() {
    return (
        <div className="sticky top-[73px] z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md py-4 -mx-4 px-4 md:-mx-10 md:px-10 lg:-mx-20 lg:px-20 border-b border-[#e5e9e7] dark:border-slate-800 flex flex-col lg:flex-row gap-4 lg:items-center justify-between shadow-sm">
            {/* Filter Chips */}
            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                <div className="flex items-center gap-2 mr-2 text-slate-600 dark:text-slate-400 text-sm font-medium">
                    <span className="material-symbols-outlined">filter_list</span>
                    Filters:
                </div>

                {/* Programme Filter */}
                <div className="relative group">
                    <button className="flex h-9 items-center gap-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 hover:border-primary transition-colors">
                        <span className="text-text-main dark:text-white text-sm font-medium">Programme</span>
                        <span className="material-symbols-outlined text-slate-500 text-lg">expand_more</span>
                    </button>
                </div>

                {/* Activity Filter */}
                <div className="relative group">
                    <button className="flex h-9 items-center gap-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 hover:border-primary transition-colors">
                        <span className="text-text-main dark:text-white text-sm font-medium">Activity Type</span>
                        <span className="material-symbols-outlined text-slate-500 text-lg">expand_more</span>
                    </button>
                </div>

                {/* Location Filter */}
                <div className="relative group">
                    <button className="flex h-9 items-center gap-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 hover:border-primary transition-colors">
                        <span className="text-text-main dark:text-white text-sm font-medium">Country</span>
                        <span className="material-symbols-outlined text-slate-500 text-lg">expand_more</span>
                    </button>
                </div>

                {/* Year Filter */}
                <div className="relative group">
                    <button className="flex h-9 items-center gap-2 rounded-lg bg-primary/20 border border-primary/20 px-3">
                        <span className="text-text-main dark:text-white text-sm font-bold">Year: 2023</span>
                        <span className="material-symbols-outlined text-text-main dark:text-white text-lg">close</span>
                    </button>
                </div>

                <button className="text-sm font-medium text-slate-500 hover:text-text-main dark:hover:text-white underline decoration-1 underline-offset-4 ml-2">Reset</button>
            </div>

            {/* View Toggle & Count */}
            <div className="flex items-center justify-between lg:justify-end gap-6 w-full lg:w-auto">
                <span className="text-slate-600 dark:text-slate-400 text-sm font-medium">Showing <strong className="text-text-main dark:text-white">12</strong> of 348 results</span>
                <div className="flex bg-[#e5e9e7] dark:bg-slate-800 rounded-lg p-1 h-9">
                    <button className="flex items-center justify-center w-8 h-full rounded bg-white dark:bg-slate-700 shadow-sm text-text-main dark:text-white">
                        <span className="material-symbols-outlined text-lg">grid_view</span>
                    </button>
                    <button className="flex items-center justify-center w-8 h-full rounded text-slate-500 hover:text-text-main dark:hover:text-white">
                        <span className="material-symbols-outlined text-lg">view_list</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
