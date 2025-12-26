export function ProjectsFilter() {
    return (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-xl shadow-sm mb-10 sticky top-20 z-40">
            <div className="flex flex-col lg:flex-row gap-4 justify-between items-center">
                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                    {/* Categories */}
                    <div className="relative w-full sm:w-auto">
                        <select className="form-select w-full sm:w-48 bg-gray-50 dark:bg-[#152820] border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-text-main dark:text-white focus:border-primary focus:ring-primary pl-10 cursor-pointer h-10 appearance-none">
                            <option>All Categories</option>
                            <option>Reforestation</option>
                            <option>Energy</option>
                            <option>Water</option>
                            <option>Agriculture</option>
                        </select>
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[20px] pointer-events-none">category</span>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-[20px] pointer-events-none">expand_more</span>
                    </div>

                    {/* Countries */}
                    <div className="relative w-full sm:w-auto">
                        <select className="form-select w-full sm:w-48 bg-gray-50 dark:bg-[#152820] border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-text-main dark:text-white focus:border-primary focus:ring-primary pl-10 cursor-pointer h-10 appearance-none">
                            <option>All Countries</option>
                            <option>Kenya</option>
                            <option>Uganda</option>
                            <option>Tanzania</option>
                            <option>Rwanda</option>
                            <option>Mozambique</option>
                        </select>
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[20px] pointer-events-none">public</span>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-[20px] pointer-events-none">expand_more</span>
                    </div>

                    {/* Status */}
                    <div className="relative w-full sm:w-auto">
                        <select className="form-select w-full sm:w-48 bg-gray-50 dark:bg-[#152820] border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-text-main dark:text-white focus:border-primary focus:ring-primary pl-10 cursor-pointer h-10 appearance-none">
                            <option>All Statuses</option>
                            <option>Ongoing</option>
                            <option>Completed</option>
                            <option>Starting Soon</option>
                        </select>
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-[20px] pointer-events-none">filter_list</span>
                        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 text-[20px] pointer-events-none">expand_more</span>
                    </div>
                </div>

                {/* Search */}
                <div className="w-full lg:w-72 relative">
                    <input
                        className="w-full bg-gray-50 dark:bg-[#152820] border border-gray-200 dark:border-gray-700 rounded-lg h-10 pl-4 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-text-main dark:text-white placeholder:text-slate-400"
                        placeholder="Search projects..."
                        type="text"
                    />
                    <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer hover:text-primary transition-colors">search</span>
                </div>
            </div>
        </div>
    );
}
