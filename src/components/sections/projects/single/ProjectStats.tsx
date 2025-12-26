export function ProjectStats() {
    return (
        <section className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/20 text-primary-dark rounded-lg dark:text-primary">
                            <span className="material-symbols-outlined text-3xl text-green-700 dark:text-green-400">groups</span>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">Beneficiaries</p>
                            <p className="text-2xl font-bold text-text-main dark:text-white">5,000 Families</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/20 text-primary-dark rounded-lg dark:text-primary">
                            <span className="material-symbols-outlined text-3xl text-green-700 dark:text-green-400">forest</span>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">Trees Planted</p>
                            <p className="text-2xl font-bold text-text-main dark:text-white">125,000</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/20 text-primary-dark rounded-lg dark:text-primary">
                            <span className="material-symbols-outlined text-3xl text-green-700 dark:text-green-400">paid</span>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">Total Budget</p>
                            <p className="text-2xl font-bold text-text-main dark:text-white">$50,000</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/20 text-primary-dark rounded-lg dark:text-primary">
                            <span className="material-symbols-outlined text-3xl text-green-700 dark:text-green-400">handshake</span>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wide">Partner</p>
                            <p className="text-lg font-bold text-text-main dark:text-white pt-1">Green Earth NGO</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
