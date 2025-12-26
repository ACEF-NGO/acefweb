export function ProgrammesFilter() {
    return (
        <div className="w-full flex justify-center px-4">
            <div className="max-w-[1200px] w-full flex flex-col gap-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-2 border-b border-[#dbe6e0] pb-4">
                    <h1 className="text-2xl font-bold leading-tight tracking-[-0.015em] text-text-main">
                        Active Initiatives
                    </h1>
                    <div className="flex flex-wrap gap-3">
                        <div className="flex gap-2">
                            <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#dbe6e0] bg-white hover:bg-gray-50 transition-colors text-text-main">
                                <span className="material-symbols-outlined text-sm">filter_list</span>
                                <span className="text-sm font-medium">Filter</span>
                            </button>
                            <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#dbe6e0] bg-white hover:bg-gray-50 transition-colors text-text-main">
                                <span className="material-symbols-outlined text-sm">sort</span>
                                <span className="text-sm font-medium">Sort</span>
                            </button>
                        </div>
                        <div className="relative flex-1 min-w-[200px]">
                            <input
                                className="w-full h-10 pl-10 pr-4 rounded-lg bg-white border border-[#dbe6e0] text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-text-main placeholder:text-text-muted"
                                placeholder="Search programmes..."
                                type="text"
                            />
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">
                                search
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
