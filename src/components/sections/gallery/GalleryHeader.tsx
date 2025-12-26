export function GalleryHeader() {
    return (
        <div className="w-full max-w-[1440px] px-4 md:px-10 lg:px-20 py-8 md:py-12 flex flex-col gap-8">
            {/* Page Heading */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#e5e9e7] dark:border-slate-800">
                <div className="flex flex-col gap-3 max-w-2xl">
                    <h1 className="text-text-main dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">Impact Gallery</h1>
                    <p className="text-slate-600 dark:text-slate-400 text-lg font-normal leading-relaxed">
                        Explore visual evidence of our field activities across all programmes. We believe in radical transparency and showcasing the real ecological impact of your support.
                    </p>
                </div>
                <div className="flex gap-3 shrink-0">
                    <button className="flex items-center justify-center gap-2 rounded-lg h-12 px-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-text-main dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition text-sm font-bold">
                        <span className="material-symbols-outlined text-lg">upload_file</span>
                        Submit Field Report
                    </button>
                </div>
            </div>
        </div>
    );
}
