export function RelatedProjects() {
    const similar = [
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjqTq2Ta0lDC0D5L2W6XE7UoYb9kaNmxhTWJyK68gGe6b9GOhpymgiLjLETKgxi1AVeGT8NTG5Kj0PUoIZA1ucFkE-Z-Ps5E4nQDUvnUOM_tHUJjl5u3TdTWsNTC6ar-MNCj42p9QCvaFgSDQwUl1j17izIMXh67cqC0DkswgDdavSuQKskRTyW7tC99zb7zbVk5nth84w_hSIbwcilxiFJ0wbiCHC0XeRVa3AUqpmdgNmQulOWiwO7eSBxosotEaRmzcCPEls5m89",
            category: "Energy",
            location: "Uganda",
            title: "Solar Power for Rural Clinics",
            status: "Ongoing",
            raised: "$12k raised",
            percentage: 45
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARQNyY7vnIsygjlp6FeXR2y1p__0eOqXGViOmAC7AGMHLGdoZJ1Pl3jTpecSEOYWxxiaKDJO0ZEtup8jCyL2cF3nkZRk6uMP6sqZPz8X81MOFuDd_HfCkJbmj51sPLbzBgtfq5_6mmZZHS-bCxAKVG7DsfQugZ0VNmpi9Pv44gXJcWZ6s6iSpEA7y3EXov-iFWFpD4aJvjA7do_PcfqVEAXKKnoHv1fz8FaNB7eDUOiObw31lT9Nks0hI9PdTgftdx8AiweBi40T1R",
            category: "Water",
            location: "Tanzania",
            title: "Clean Water Access Initiative",
            status: "Completed",
            raised: "Fully Funded",
            percentage: 100
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjI65djxTkAoT_wtw-FinebwSWPd2DLRsuU91LDkRqSo4lpbYPfsNpJgR0nmIHO5fRnz7jiStnHmyBys1_gatl3e88dF3lyrl9n7KkukRSFAxK3jIEQtrxt0ybtWBDH5O2JhBJPNsB9R78JfAZbf1mt0jYEC6xF00z7r0CD9m9RqCqHdto6OHDl_b1osr0P7rIP7EW44svWw1SC2VX9YV8OnUSaB5WEXGmWYIB2SQ-PLCL5MuZpL90VA-6keocqVZXry8tT-hB2fei",
            category: "Agriculture",
            location: "Rwanda",
            title: "Sustainable Farming Training",
            status: "Starting Soon",
            raised: "$2k raised",
            percentage: 15
        }
    ];

    return (
        <section className="bg-slate-50 dark:bg-[#152820] py-16 border-t border-slate-200 dark:border-slate-800">
            <div className="max-w-[1280px] mx-auto px-4 md:px-10">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-text-main dark:text-white">Similar Projects</h2>
                    <div className="flex gap-2">
                        <button className="size-10 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white">
                            <span className="material-symbols-outlined">arrow_back</span>
                        </button>
                        <button className="size-10 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 transition-colors text-text-main dark:text-white">
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                </div>

                <div className="flex overflow-x-auto gap-6 pb-4 no-scrollbar">
                    {similar.map((item, index) => (
                        <div key={index} className="min-w-[300px] w-[300px] md:w-[350px] bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group cursor-pointer border border-slate-100 dark:border-slate-700">
                            <div className="h-48 w-full bg-cover bg-center relative" style={{ backgroundImage: `url('${item.image}')` }}>
                                <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/80 px-2 py-1 rounded text-xs font-bold text-text-main dark:text-white uppercase tracking-wide">
                                    {item.category}
                                </div>
                            </div>
                            <div className="p-5 flex flex-col gap-2">
                                <h3 className="text-lg font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">{item.title}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{item.location} • {item.status}</p>
                                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mt-2">
                                    <div className="bg-primary h-1.5 rounded-full" style={{ width: `${item.percentage}%` }}></div>
                                </div>
                                <div className="flex justify-between text-xs mt-1 text-slate-500">
                                    <span>{item.raised}</span>
                                    <span>{item.percentage}%</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
