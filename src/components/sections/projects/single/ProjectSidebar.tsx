export function ProjectSidebar() {
    return (
        <div className="lg:col-span-4 space-y-8">
            {/* Progress Card */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700 sticky top-24">
                <h3 className="text-xl font-bold text-text-main dark:text-white mb-4">Funding Status</h3>
                <div className="flex justify-between items-end mb-2">
                    <span className="text-3xl font-bold text-primary">$35,250</span>
                    <span className="text-sm text-slate-500 mb-1">of $50,000 goal</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3 mb-6">
                    <div className="bg-primary h-3 rounded-full" style={{ width: '70%' }}></div>
                </div>
                <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Donors</span>
                        <span className="font-bold text-text-main dark:text-white">428</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500 dark:text-slate-400">Time Left</span>
                        <span className="font-bold text-text-main dark:text-white">14 Days</span>
                    </div>
                </div>
                <button className="w-full bg-primary hover:bg-primary/90 text-text-main font-bold py-3 px-6 rounded-lg transition-colors shadow-md shadow-primary/20 mb-3 cursor-pointer">
                    Donate Now
                </button>
                <button className="w-full bg-transparent border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-slate-800 text-text-main dark:text-white font-bold py-3 px-6 rounded-lg transition-colors cursor-pointer">
                    Share Project
                </button>
            </div>

            {/* Key Objectives */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-xl border border-slate-100 dark:border-slate-700">
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">target</span>
                    Key Objectives
                </h3>
                <ul className="space-y-4">
                    <li className="flex gap-3">
                        <span className="material-symbols-outlined text-primary shrink-0 text-sm mt-1">check_circle</span>
                        <span className="text-sm text-slate-600 dark:text-slate-300">Plant 250,000 indigenous trees by 2025</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="material-symbols-outlined text-primary shrink-0 text-sm mt-1">check_circle</span>
                        <span className="text-sm text-slate-600 dark:text-slate-300">Establish 5 community-run tree nurseries</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="material-symbols-outlined text-primary shrink-0 text-sm mt-1">check_circle</span>
                        <span className="text-sm text-slate-600 dark:text-slate-300">Train 500 farmers in agroforestry</span>
                    </li>
                </ul>
            </div>

            {/* Map (Static Image) */}
            <div className="rounded-xl overflow-hidden h-60 w-full relative group">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    data-alt="Map view showing the Rift Valley region in Kenya"
                    data-location="Rift Valley, Kenya"
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCOLRw9PVCMcG63QkfJ8aR4OoU3yi-pxD05A8Y4qX3hiOozSqThDVJnZgslEIODUOzRgrMU55hjvtXmECWMihn1tfjSSgnlY8nQmiKM1RibE8GWVUOoCRfv8fl9pYN0aa5IObBkAZY-kvZUCSFi3aQKpSgTFa5F5e_8iswoxr-cfKLgqyi3KEoKs8ts_21p6b2lUKyBtE9Mpw_lnTwPBX9zTGMGXQ5jwMFiu-gzVhr2R5rWLjNfIYK4_9T22_jn-vFoacieWP3GSHtk")' }}
                >
                </div>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="bg-primary/90 text-text-main size-12 rounded-full flex items-center justify-center animate-bounce shadow-lg">
                        <span className="material-symbols-outlined">location_on</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
