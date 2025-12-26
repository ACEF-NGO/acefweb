export function ProgrammeCTA() {
    return (
        <div className="w-full bg-background-dark py-16 lg:py-24">
            <div className="max-w-[1280px] mx-auto px-5 lg:px-10 text-center">
                <div className="inline-block p-3 rounded-full bg-white/5 mb-6">
                    <span className="material-symbols-outlined text-primary text-4xl">volunteer_activism</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">Ready to make a difference?</h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-8">
                    Join us in transforming lives through sustainable agriculture. Your support can provide seeds, tools, and training to a family in need.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-8 py-4 bg-primary text-text-main font-bold rounded-lg hover:bg-[#0fd660] transition-colors text-lg">
                        Donate to this Programme
                    </button>
                    <button className="px-8 py-4 bg-transparent border border-white/30 text-white font-bold rounded-lg hover:bg-white/10 transition-colors text-lg">
                        Become a Partner
                    </button>
                </div>
            </div>
        </div>
    );
}
