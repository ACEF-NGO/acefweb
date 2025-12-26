export function NewsHero() {
    return (
        <section className="w-full max-w-[1280px] px-4 md:px-10 py-8 md:py-12">
            <div className="@container">
                <div className="flex flex-col gap-6 p-6 md:p-10 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 @[480px]:gap-8 @[864px]:flex-row overflow-hidden relative group cursor-pointer transition-transform hover:shadow-md">
                    <div
                        className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl @[480px]:h-auto @[480px]:min-w-[400px] @[864px]:w-1/2 relative overflow-hidden"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAAGCwdHgd69vHuR07oT54LSOQ-n-djwkD5djkkRJksbCQe5gN7F_iSOEVyVIBG9slOrjwz8SpsgQzrua3_Np5WeEX9PLRts3B6iXszsCK1MXL8gGVhfA6jEcMvCv6828FpW2Z1qPmv6F29D0K1dXdBgRz4Ie9QqmjAiJKn00b7u5UMemyweeYReRlDy4ampo4Y5Ahz1N15u-zs1Qhfi42wrJG-qalJwCmpzl0s3OwzHsQp969ytSDEnaC-8Z9Pm_MIY92xyAPnMF_b")' }}
                    >
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
                    </div>

                    <div className="flex flex-col gap-6 @[480px]:min-w-[300px] @[480px]:gap-6 justify-center @[864px]:w-1/2">
                        <div className="flex flex-col gap-3 text-left">
                            <span className="inline-flex items-center w-fit px-3 py-1 rounded-full bg-primary/20 text-green-800 dark:text-primary text-xs font-bold uppercase tracking-wider">
                                Featured Article
                            </span>
                            <h1 className="text-text-main dark:text-white text-3xl md:text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em]">
                                Restoring the Sahel: How Community Action is Reversing Desertification
                            </h1>
                            <h2 className="text-slate-600 dark:text-slate-300 text-base font-normal leading-relaxed">
                                A deep dive into the grassroots movements that are transforming arid landscapes back into thriving ecosystems through sustainable agriculture.
                            </h2>
                        </div>
                        <button className="flex w-fit cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-text-main text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#0fd660] transition-colors">
                            <span className="truncate">Read Featured Article</span>
                            <span className="material-symbols-outlined ml-2 text-[20px]">arrow_forward</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
