export function ProgrammeOverview() {
    return (
        <section className="scroll-mt-24" id="overview">
            <div className="flex items-center justify-between mb-6 border-b border-[#f0f4f2] pb-4">
                <h2 className="text-text-main text-2xl lg:text-3xl font-bold tracking-tight">Programme Overview</h2>
            </div>
            <div className="prose prose-lg text-text-muted max-w-none">
                <p className="mb-4">
                    The Sustainable Agriculture Initiative is ACEF's flagship programme designed to address the dual challenges of food insecurity and climate change vulnerability in East Africa's arid regions. By integrating modern agronomy with traditional knowledge, we are creating a scalable model for resilience.
                </p>
                <p>
                    This programme specifically targets smallholder farmers, providing them with the tools, seeds, and training necessary to transition from subsistence farming to sustainable, market-oriented agriculture. Our approach focuses on soil health regeneration, efficient water usage, and crop diversification.
                </p>

                {/* Map Preview Inline */}
                <div className="my-8 rounded-xl overflow-hidden border border-[#f0f4f2] bg-white p-2">
                    <div className="relative h-64 w-full rounded-lg bg-gray-100 overflow-hidden group">
                        <div
                            className="absolute inset-0 bg-cover bg-center opacity-80"
                            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAUIalcDO10ebMRuwZOWM_tcXK6oGZHoNFhyhiPVyoC8gR2zAB9KAv0Q8qCH9todCCXZnNaAPY7S9CxLv6w6EjOHoVL-QB0y4Gkp7jqPVvGXgJ_kux7jZU5qWMYtTXO-A50Yt-Niw8H65cY0gayIAFFmK0fKAa37DU9k0RQBK9jxAbsVhDHBzNGq4D0v2-5PIFT8DbtinvfOtrHdkX18bfko8DoaqPRYp74dVAxYMaxLJTJt8t0QWGZpWgL_0uCynDabNxtO3Sp-iHP')" }}
                        ></div>
                        <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-all cursor-pointer">
                            <button className="bg-white text-text-main px-4 py-2 rounded-lg font-medium shadow-lg flex items-center gap-2">
                                <span className="material-symbols-outlined text-primary">map</span>
                                View Interactive Map
                            </button>
                        </div>
                    </div>
                    <div className="p-3 text-sm text-text-muted flex justify-between items-center">
                        <span>Operating Region: <strong>Rift Valley, Kenya</strong></span>
                        <span className="flex items-center gap-1 text-primary cursor-pointer font-medium text-xs uppercase tracking-wide">
                            View Details <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                        </span>
                    </div>
                </div>

                <h3 className="text-xl font-bold text-text-main mt-8 mb-4">Key Objectives</h3>
                <ul className="grid sm:grid-cols-2 gap-4 list-none pl-0">
                    <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <span>Increase crop yields by 40% within the first 2 years.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <span>Restore 500 hectares of degraded land through agroforestry.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <span>Train 2,000 women in climate-smart agricultural practices.</span>
                    </li>
                    <li className="flex items-start gap-3">
                        <span className="material-symbols-outlined text-primary mt-1">check_circle</span>
                        <span>Establish 5 community seed banks for indigenous crops.</span>
                    </li>
                </ul>
            </div>
        </section>
    );
}
