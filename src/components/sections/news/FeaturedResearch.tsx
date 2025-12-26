export function FeaturedResearch() {
    return (
        <section className="w-full bg-[#102218] text-white py-16">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10 gap-4">
                    <div>
                        <span className="text-primary font-bold uppercase tracking-wider text-sm">Data & Analysis</span>
                        <h2 className="text-3xl md:text-4xl font-bold mt-2">Latest Research Reports</h2>
                    </div>
                    <a className="text-white hover:text-primary transition-colors flex items-center gap-2 text-sm font-bold" href="#">
                        View All Research <span className="material-symbols-outlined">arrow_forward</span>
                    </a>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8">
                    {/* Report Cover */}
                    <div className="flex-shrink-0 w-full lg:w-1/3">
                        <div
                            className="aspect-[3/4] lg:aspect-auto lg:h-full w-full rounded-xl bg-slate-800 relative overflow-hidden group"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCLQaDO7mIx6TDrgU77dT-Ofq5TXPOvl5QBFmGUxDazSlQ6sxGQ1mpNhNRZ2B4busXttkftSAFARA3s4zlMYFQTFP2LVLaQhwxTnI1ZcxHTNcwckcuigwSoFoI54qwHkx52gCvOVpBMiGaH7Z1Y9vAR_0YFaKUsEKOUv6eA5XjkdKNJVWj2N0Kn-v01cU8RqpWzp624RSuT91cjVARwNiT71qrXtgLokd_SgD-Fx0MXQKWuIOKx75js7yg9k3PeO_8vwgMAlmEt_ByI")' }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6">
                                <span className="bg-primary text-[#102218] text-xs font-bold px-2 py-1 rounded mb-2 inline-block">PDF Report</span>
                                <h3 className="text-2xl font-bold text-white leading-tight">Climate Resilience 2024</h3>
                            </div>
                        </div>
                    </div>

                    {/* Detailed Info */}
                    <div className="flex flex-col justify-center gap-6 lg:w-2/3">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">ACEF Annual Climate Resilience Report 2024</h3>
                            <p className="text-slate-300 text-lg leading-relaxed mb-6">
                                Our comprehensive analysis of climate adaptation strategies across 15 African nations. This report highlights key success factors, funding gaps, and the critical role of indigenous knowledge in building long-term resilience.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                                    <div>
                                        <h4 className="font-bold text-white">Impact Data</h4>
                                        <p className="text-sm text-slate-400">Quantitative analysis of 50+ projects.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                                    <div>
                                        <h4 className="font-bold text-white">Policy Recommendations</h4>
                                        <p className="text-sm text-slate-400">Actionable steps for governments.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="flex items-center justify-center gap-2 bg-primary hover:bg-[#0fd660] text-text-main font-bold py-3 px-6 rounded-lg transition-colors">
                                <span className="material-symbols-outlined">download</span>
                                Download Full Report
                            </button>
                            <button className="flex items-center justify-center gap-2 bg-transparent border border-white/20 hover:border-white text-white font-bold py-3 px-6 rounded-lg transition-colors">
                                Read Executive Summary
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
