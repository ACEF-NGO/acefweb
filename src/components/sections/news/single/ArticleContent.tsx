export function ArticleContent() {
    return (
        <div className="w-full max-w-[960px] px-4 sm:px-6 md:px-8 flex flex-col md:flex-row gap-12 relative pb-20 mx-auto">
            {/* Social Sidebar (Sticky on Desktop) */}
            <aside className="md:w-12 flex-shrink-0">
                <div className="sticky top-28 flex md:flex-col gap-4 items-center md:items-start">
                    <span className="text-xs font-bold uppercase text-text-muted mb-2 hidden md:block">Share</span>

                    <button aria-label="Share on Twitter" className="w-10 h-10 rounded-full bg-white dark:bg-[#2a3c32] border border-[#f0f4f2] dark:border-[#3a4c42] flex items-center justify-center text-text-main dark:text-white hover:text-primary transition-colors group">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                    </button>

                    <button aria-label="Share on LinkedIn" className="w-10 h-10 rounded-full bg-white dark:bg-[#2a3c32] border border-[#f0f4f2] dark:border-[#3a4c42] flex items-center justify-center text-text-main dark:text-white hover:text-primary transition-colors">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.21-.43-1.56-1.1-1.56-.91 0-1.96.65-1.96 2v4.3h-3v-9h3v1.27h.05a3.3 3.3 0 012.93-1.61c3.15 0 3.08 2.87 3.08 5.4z"></path></svg>
                    </button>

                    <button aria-label="Share on Facebook" className="w-10 h-10 rounded-full bg-white dark:bg-[#2a3c32] border border-[#f0f4f2] dark:border-[#3a4c42] flex items-center justify-center text-text-main dark:text-white hover:text-primary transition-colors">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.954 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
                    </button>

                    <div className="h-px w-8 bg-gray-200 dark:bg-gray-700 my-2 hidden md:block"></div>

                    <button aria-label="Copy Link" className="w-10 h-10 rounded-full bg-white dark:bg-[#2a3c32] border border-[#f0f4f2] dark:border-[#3a4c42] flex items-center justify-center text-text-main dark:text-white hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-lg">link</span>
                    </button>
                </div>
            </aside>

            {/* Article Body */}
            <article className="flex-1 max-w-[720px] mx-auto md:mx-0 text-lg leading-relaxed text-[#2c3e34] dark:text-[#d1dcd5]">
                {/* Intro Paragraph */}
                <p className="mb-8 text-xl font-medium text-text-main dark:text-[#f0f4f2]">
                    The Great Green Wall initiative has reached a critical milestone this year. As climate patterns shift unpredictably, our data from the Sahel region indicates that localized reforestation is not just surviving but thriving, creating microclimates that support both agriculture and community stability.
                </p>

                {/* Key Takeaways Box */}
                <div className="bg-primary/10 dark:bg-primary/5 border-l-4 border-primary p-6 rounded-r-lg mb-10">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-text-main dark:text-white mb-3 flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-base">bolt</span>
                        Key Takeaways
                    </h3>
                    <ul className="space-y-2 text-base">
                        <li className="flex items-start gap-2">
                            <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                            <span>Over 1.2 million trees planted across 3 countries in Q1-Q3 2024.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                            <span>Soil moisture retention has improved by 40% in pilot areas.</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
                            <span>New community-led stewardship programs have reduced seedling mortality.</span>
                        </li>
                    </ul>
                </div>

                <p className="mb-6">
                    The challenge of desertification in the Sahel is not new, but our approach to combating it is evolving. Historically, large-scale planting efforts suffered from lack of follow-up care. Saplings were planted and left to the mercy of the harsh elements. This year, ACEF shifted its strategy to a &quot;Community-First&quot; model.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-text-main dark:text-white mt-12 mb-6">The Challenge of Sustainability</h2>

                <p className="mb-6">
                    Water scarcity remains the primary adversary. In regions where rainfall is measured in millimeters, every drop counts. By integrating ancient techniques like <a className="font-bold text-text-main dark:text-white decoration-primary underline decoration-2 underline-offset-2 hover:bg-primary hover:text-text-main transition-colors" href="#">Zai pits</a> with modern drought-resistant crop varieties, we are seeing a synergistic effect.
                </p>

                {/* Quote Block */}
                <blockquote className="my-12 pl-6 border-l-4 border-gray-900 dark:border-white italic text-2xl font-serif text-text-main dark:text-white">
                    &quot;Restoring the land restores the dignity of our people. It is not just about trees; it is about the future of our children.&quot;
                    <footer className="text-base font-sans font-normal text-text-muted mt-4 not-italic">— Local Community Leader, Burkina Faso</footer>
                </blockquote>

                <p className="mb-6">
                    Our technicians have deployed soil sensors across 500 hectares to monitor moisture levels in real-time. This data allows us to optimize watering schedules, ensuring that precious groundwater resources are not wasted.
                </p>

                <h2 className="text-2xl md:text-3xl font-bold text-text-main dark:text-white mt-12 mb-6">Impact by the Numbers</h2>

                <p className="mb-6">
                    The results speak for themselves. In the past six months alone, we have witnessed the return of bird species not seen in the region for a decade. Biodiversity is a key indicator of ecosystem health.
                </p>

                {/* Inline Image */}
                <figure className="my-10">
                    <div className="rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <img
                            alt="Hands holding a young green sapling with soil"
                            className="w-full h-auto"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbHKbmVkU5qlleLoPBGvgRHwpJoNrMLyW92wRYrUh3Q09_MmY_hatHswp0kIAC_58uMOzVUVM9OoAE_u_cLhteahF4TFmtFhlGEoomWpLMRY1nf39-TBdgTlgBDVxSu5qAB0ulHiL77kjw8glfzqo5YsI2G7sfoGMaB9oWTSvwlx-sfcWIX42HQ4pCZC7XDwOes3j-su1raAMEK-Oly_NO1Sx9UjOvN56RDdDELnOyR2rGqYik-P01PeyRdQpfQjbRcmzLUj_E6tM_"
                        />
                    </div>
                    <figcaption className="text-sm text-text-muted mt-3 text-center">Local volunteers preparing saplings for the rainy season.</figcaption>
                </figure>

                <p className="mb-6">
                    Looking ahead to 2025, our goal is to double the acreage under management. This ambitious target requires continued support from our global partners and, crucially, the unwavering dedication of the local farmers who stand on the frontlines of climate change.
                </p>

                <div className="mt-12 pt-8 border-t border-[#f0f4f2] dark:border-[#2a3c32]">
                    <p className="text-sm font-bold text-text-main dark:text-white mb-4">Tags:</p>
                    <div className="flex flex-wrap gap-2">
                        <a className="px-3 py-1 rounded bg-[#f0f4f2] dark:bg-[#2a3c32] text-sm text-text-main dark:text-[#f0f4f2] hover:bg-primary hover:text-text-main transition-colors" href="#">#Reforestation</a>
                        <a className="px-3 py-1 rounded bg-[#f0f4f2] dark:bg-[#2a3c32] text-sm text-text-main dark:text-[#f0f4f2] hover:bg-primary hover:text-text-main transition-colors" href="#">#ClimateAction</a>
                        <a className="px-3 py-1 rounded bg-[#f0f4f2] dark:bg-[#2a3c32] text-sm text-text-main dark:text-[#f0f4f2] hover:bg-primary hover:text-text-main transition-colors" href="#">#Sahel</a>
                        <a className="px-3 py-1 rounded bg-[#f0f4f2] dark:bg-[#2a3c32] text-sm text-text-main dark:text-[#f0f4f2] hover:bg-primary hover:text-text-main transition-colors" href="#">#Community</a>
                    </div>
                </div>
            </article>
        </div>
    );
}
