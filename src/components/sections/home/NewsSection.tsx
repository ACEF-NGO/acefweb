import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function NewsSection() {
    const articles = [
        {
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzRAeMgsQV4PcY6Vk-3ZOvLcuFhgEeZWyWMI48r-bxBNqXBcnXLBl92LEwTe78qL-sk_PkqOFdIhQ2KkNP0BCm98nYlMd2WmmEjS_vxVsRCLq8ZYMQZlSncLKXJACwAIY_X5X1RAcRXCZuIAYnIJg-Zqz1P1yVk8IIky0yS1Yn0rXLDmXM2MqQ96WPzySFdo8PlFxmOnTKy45iXqqMayeQqADaDqp0f1qgKpl9RcT-xq2D9ZeX5xb_Ob0uRa_Xg2mMb-IuUJ8FTSLx",
            date: "Oct 24, 2023",
            category: "Policy",
            title: "COP28: What it means for African grassroots organizations",
            desc: "Analyzing the outcomes of the latest global climate conference and its direct impact on local funding."
        },
        {
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRxbtkBg2ylAt2O5bAt_DscHreoxxYhcKoBbpV2odGlM7oAiOuqZM5Aeb7nwug7hPE8FlyZ2WwH948P1VFlVPlMlrp9cSqDBTNCwf98INr_dyY20VDvlaVrBJiXQ5waLWmLf8hBVinofCnxPuHJDj8xUjLCYzSO2HTDD71E_0FjVL28C4R6U4-xg4qxvOcL8X_NVcl6pcZICmXxNp9mHkfkF9S-tcJVljuDDVErwUdra8X_hjGDFZnDbMav5LEcvIP0XqJMfvbvj3U",
            date: "Sep 15, 2023",
            category: "Community",
            title: "Empowering Women Farmers in Uganda",
            desc: "A look at our new micro-grant program specifically designed for female-led agricultural cooperatives."
        },
        {
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4wjMo1yu9qISOmH3EpxAIL1Gbl4sXtB6w9k3x3TOtPeLaYslG_gvNfwBkuVLEMzkwFSb7QcEflJWqf-gIwOgYrIbFN2yNuA4yDiIOOt6z4_AZT54_RL61dCWoEZxFDJTLlUp1xlhZASz-00WUBOjtzoxkksg7rEv_fRCzaimpxkwk7QEkOBAKAY2yox_fhQ6wGOB0kdnA2a_1ZSEg0fn4WhpSPMKtOJkPV0rVzR0sxrLAr_9pI1WPz92vO3lRg5FSPRQ5tO4MzC56",
            date: "Aug 02, 2023",
            category: "Innovation",
            title: "Tech for Trees: Drone Monitoring",
            desc: "How we are using drone technology to monitor reforestation progress in hard-to-reach areas."
        }
    ];

    return (
        <section className="py-20 px-4 md:px-10 bg-background-light dark:bg-[#0c1a12]" id="news">
            <div className="max-w-[1280px] mx-auto">
                <ScrollReveal>
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-3xl font-bold text-text-main dark:text-white">News & Insights</h2>
                        <a className="hidden md:block text-sm font-bold border border-gray-300 dark:border-gray-700 px-4 py-2 rounded hover:bg-white dark:hover:bg-gray-800 transition-colors" href="#">View All News</a>
                    </div>
                </ScrollReveal>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {articles.map((article, index) => (
                        <ScrollReveal key={index} delay={index * 0.1}>
                            <article className="bg-white dark:bg-[#1A2C22] rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col h-full">
                                <div className="h-48 overflow-hidden relative">
                                    <img alt={article.title} className="w-full h-full object-cover" src={article.img} />
                                    <span className="absolute top-4 right-4 bg-white/90 text-text-main text-xs font-bold px-3 py-1 rounded-full">{article.date}</span>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2">{article.category}</span>
                                    <h3 className="text-lg font-bold text-text-main dark:text-white mb-3 hover:text-primary cursor-pointer">{article.title}</h3>
                                    <p className="text-text-muted dark:text-gray-400 text-sm mb-4 flex-1">{article.desc}</p>
                                    <a className="text-sm font-bold text-text-main dark:text-white hover:text-primary flex items-center gap-1" href="#">
                                        Read Article <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                    </a>
                                </div>
                            </article>
                        </ScrollReveal>
                    ))}
                </div>
                <div className="mt-8 text-center md:hidden">
                    <a className="inline-block text-sm font-bold border border-gray-300 dark:border-gray-700 px-6 py-3 rounded hover:bg-white dark:hover:bg-gray-800 transition-colors" href="#">View All News</a>
                </div>
            </div>
        </section>
    );
}
