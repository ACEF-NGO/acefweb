export function NewsGrid() {
    const articles = [
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNPlkjHgQFWuZJkgMYGG0NYHMhIAnf_AakuaqZ8byBgCImm0uP3GLjADDjzBdfFU4r1w5V4fSSUOCoxmiCD47Qr7GJ6ce6kUypz5aPp2xSePhteTZ4kR0_JCdpc0WlyiYXog1imaL9w9LqgMS6yZs9WepFCeAS53bAYgblNJs6YajPVed-LUmHYAS83naWktbVZi5byuvQILR6V_RZt3boM_gOYlaIMdRNWj0Hp8Lb9oUbQasnz7UVPYW7SJ4Lh2sPrFBN40wxQGJv",
            category: "Thought Leadership",
            author: "Dr. Amina Diallo",
            date: "Oct 24, 2023",
            title: "The Future of Carbon Credits in Africa",
            excerpt: "Exploring the economic and environmental potential of carbon markets as a tool for sustainable development across the continent.",
            linkText: "Read Full Opinion"
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRbXDJSkUVEE6nevFBFb4Ur_jWN-A9rfwR2r_vrQxXsUt0-dNfe8whjM5ePCqC3-irzmGpD1F5I-K22OfQHX1bYzyaNxKCOoNrZ3HSFIQ2RceLB5ML5LQK35v0PbD586Lq_E-N6mlE5QyyqvtxSsggTt_KHUpcIFZXmP18Bn7n5k_r5CfoeiYkuWjCmfnI8duC0VZkKFggf64bwTk9hTp5WTLdLyu3Fqn3HJsKaNnPV8AmCg1z7IanlQHmuti5Cbj1llqA-AjontZP",
            category: "Stories",
            author: "Sarah Okafor",
            date: "Oct 18, 2023",
            title: "Meet the Woman Planting 1,000 Trees a Month in Kenya",
            excerpt: "Wangari's mission started with a single seed. Today, she leads a community movement that is reshaping the local climate.",
            linkText: "Read Story"
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvHKAdodjE_5mw_UWgEDdUOjgOC6D0RVW1ZqRAWhWdzKakm8Zu7o6Wr_b5ZeQD629xaWqgfLJaLTML_xOTYJDRye4J_tee-Pied59yGQGGk1vwqYmejKUK7-UfFgCfvom7_SWeClqsSRNdX8TqK8jU__-Ho3Ro3SlMsWXxqW8Si5SkPgYDl1TFXvScODaDFLpCZJYMBA4H6NUHsHCamQ5wfj-zJblJ8oEC_AOXhpwt7q8GkP69aF4Uhk6bgmQQnlzFimTFdPMalxvo",
            category: "Innovation",
            author: "Tech Team",
            date: "Oct 12, 2023",
            title: "Smart Irrigation: Doing More with Less Water",
            excerpt: "How IoT sensors are helping farmers in drought-prone regions optimize water usage and increase crop yields.",
            linkText: "Read Article"
        }
    ];

    return (
        <section className="w-full max-w-[1280px] px-4 md:px-10 pb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article, index) => (
                    <article key={index} className="flex flex-col group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-slate-100 dark:border-slate-700">
                        <div className="h-56 w-full overflow-hidden relative">
                            <div
                                className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                style={{ backgroundImage: `url('${article.image}')` }}
                            ></div>
                            <span className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-text-main dark:text-white text-xs font-bold px-3 py-1.5 rounded-md uppercase tracking-wide">
                                {article.category}
                            </span>
                        </div>

                        <div className="flex flex-col p-6 gap-4 flex-1">
                            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
                                <span>{article.author}</span>
                                <span>•</span>
                                <span>{article.date}</span>
                            </div>
                            <h3 className="text-xl font-bold text-text-main dark:text-white leading-tight group-hover:text-primary transition-colors">
                                {article.title}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-3">
                                {article.excerpt}
                            </p>
                            <div className="mt-auto pt-4">
                                <a className="inline-flex items-center text-sm font-bold text-primary hover:text-green-400 transition-colors" href="#">
                                    {article.linkText}
                                    <span className="material-symbols-outlined text-[18px] ml-1">arrow_forward</span>
                                </a>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <div className="w-full flex justify-center mt-12">
                <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-6 border border-slate-300 dark:border-slate-600 bg-transparent text-text-main dark:text-white hover:border-primary hover:text-primary transition-all text-sm font-bold">
                    Load More Articles
                </button>
            </div>
        </section>
    );
}
