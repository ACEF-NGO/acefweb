export function RelatedArticles() {
    const related = [
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_bLtnc9PGsPrI8TfyJ0drX_izvw11MybQLuir3U8t7UoAcoNRs5Z2Mx7w7_8rk2GlwSLTuBQolhi4bTFhGfYLjAfCV1eK8Mxp4SRKUr8Q7xsT7yps0UKaianOuBrq5HfuTxKA-uYX9MCdihcJVC86WbL1-pl_HV9WiVxfPdIZ6xMIP6mISuocyzj77SFBdhd57KoI3EOkEpMmz5OxPVaOiTP6J9xQHSuPWYadV20VMfAHldWh0y5lSq77hqRuLbKve4aWvctC5rQJ",
            category: "Water Security",
            title: "Water Scarcity Solutions in East Africa",
            meta: "Sep 28, 2024 • 4 min read"
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCIj1snT55Ywb-LZNc4XhDJ1HYLsl7xnDy6J0wLM_Jz3wfxBUG6oD5H3d_udW8VsOBcOsFcAFIJRph6tLdsn2CYD9b6A37SLIkgGuHc9MBjSygWsj06I8MUQNf6RCgED0VEeSSqn3DPYeXX__USnmK9SfUtHefZggcIK3N1kj3N2GRNYWGyZdwJaqVkIt0SFht2dhwMyBzTXslMardyNXVhYddWHkLtWnGhEcx80ncgvGJn7QKWxsMNC_HSHDAsyGH9Qil_IiujZtHK",
            category: "Urban Farming",
            title: "Urban Farming Initiatives in Nairobi",
            meta: "Oct 02, 2024 • 6 min read"
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8Z_8LVrtny1yUi-QaZRH7Aa2HOzP-c4w3o9OBSz8rgUaEVCGyvX5Lga3A0jjxLppr1oTvTr6G2mytZDSixU8X_03v_blbqwdCiUW4up7wOuCNxSDBboIulDw9-9WhzlxtpS54bpSEdC5lU91gPAwVXazyylaS6KOkpt7Fo97P-prnpYLjOb7GdhrTzG3CCwZLNO24ToohKZQ_41Evzkbh1-XWT5PShFVEQW0Y2P5TIvcQhMGUp__kkPBeo0NPVDWulgXWvUTwGGTA",
            category: "Impact Report",
            title: "ACEF 2023 Annual Impact Report",
            meta: "Aug 15, 2024 • 10 min read"
        }
    ];

    return (
        <section className="w-full bg-[#f6f8f7] dark:bg-[#15281e] py-20 border-t border-[#edf2f0] dark:border-[#1e3226]">
            <div className="max-w-[1024px] mx-auto px-4 md:px-8">
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <h2 className="text-2xl font-bold text-text-main dark:text-white mb-2">Related Articles</h2>
                        <p className="text-text-muted">More insights on our environmental strategies</p>
                    </div>
                    <a className="hidden sm:inline-flex items-center gap-1 text-sm font-bold text-text-main dark:text-white hover:text-primary transition-colors" href="#">
                        View All <span className="material-symbols-outlined text-lg">arrow_forward</span>
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {related.map((item, index) => (
                        <a key={index} className="group flex flex-col bg-white dark:bg-[#1a2c22] rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow" href="#">
                            <div className="h-48 overflow-hidden">
                                <div
                                    className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                                    style={{ backgroundImage: `url('${item.image}')` }}
                                ></div>
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <span className="text-xs font-bold text-primary mb-2 uppercase tracking-wide">{item.category}</span>
                                <h3 className="text-lg font-bold text-text-main dark:text-white mb-2 leading-snug group-hover:text-primary transition-colors">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-text-muted mt-auto">{item.meta}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
