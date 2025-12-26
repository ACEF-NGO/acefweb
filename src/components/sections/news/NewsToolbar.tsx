export function NewsToolbar() {
    return (
        <section className="w-full max-w-[1280px] px-4 md:px-10 pb-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-700">
                <div>
                    <h1 className="text-text-main dark:text-white tracking-tight text-[32px] font-bold leading-tight">Browse Insights</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Explore articles, stories, and research from the field.</p>
                </div>
                <div className="w-full md:w-auto md:min-w-[400px]">
                    <label className="flex flex-col w-full h-12">
                        <div className="flex w-full flex-1 items-stretch rounded-lg h-full border border-slate-200 dark:border-slate-600 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary overflow-hidden">
                            <div className="text-slate-500 dark:text-slate-400 flex bg-white dark:bg-slate-800 items-center justify-center pl-4">
                                <span className="material-symbols-outlined">search</span>
                            </div>
                            <input
                                className="flex w-full min-w-0 flex-1 resize-none overflow-hidden text-text-main dark:text-white focus:outline-0 bg-white dark:bg-slate-800 h-full placeholder:text-slate-400 px-4 pl-2 text-base font-normal leading-normal"
                                placeholder="Search articles, topics, or regions..."
                                type="text"
                            />
                        </div>
                    </label>
                </div>
            </div>

            {/* Chips/Filters */}
            <div className="flex gap-3 py-6 flex-wrap">
                <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-primary text-text-main px-6 transition-transform hover:scale-105">
                    <p className="text-sm font-bold leading-normal">All</p>
                </button>
                <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary px-6 transition-colors">
                    <p className="text-text-main dark:text-slate-200 text-sm font-medium leading-normal">Articles</p>
                </button>
                <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary px-6 transition-colors">
                    <p className="text-text-main dark:text-slate-200 text-sm font-medium leading-normal">Stories</p>
                </button>
                <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary px-6 transition-colors">
                    <p className="text-text-main dark:text-slate-200 text-sm font-medium leading-normal">Research</p>
                </button>
                <button className="flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary px-6 transition-colors">
                    <p className="text-text-main dark:text-slate-200 text-sm font-medium leading-normal">Thought Leadership</p>
                </button>
            </div>
        </section>
    );
}
