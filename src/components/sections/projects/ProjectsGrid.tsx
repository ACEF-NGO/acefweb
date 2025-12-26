export function ProjectsGrid() {
    const projects = [
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4_q-YoOE5LYV9HPE6Q-BjAIMbMLhGZa57UTZdjnghDvmYJUeHujojXpvfW2T4ubpm0bNtiF1H0vcpzJ6FuckE5HWOcu3opBIVN3k-TTKSfiyBOYvoqNZCPOcFj6yDxeUWJz2vpuxdyb6zIPiGpsyy062eZSI899C5alOfTZuWwlbWvo4lfHyyuFh2y6ZgCzT65_szu2zjBNCKQ5hARZ1ZvK6uVUZF38EFbLeQPDHqXiAE8_fscj4NjThXwQHDolcSkCZ048MWTkB5",
            category: "Reforestation",
            location: "KENYA",
            title: "Reforestation in the Rift Valley",
            desc: "Restoring 500 hectares of degraded land to improve soil health and provide sustainable livelihoods for local farming communities.",
            raised: "$35,250",
            percentage: 70,
            status: "Ongoing",
            statusColor: "text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30",
            dotColor: "bg-green-500"
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjqTq2Ta0lDC0D5L2W6XE7UoYb9kaNmxhTWJyK68gGe6b9GOhpymgiLjLETKgxi1AVeGT8NTG5Kj0PUoIZA1ucFkE-Z-Ps5E4nQDUvnUOM_tHUJjl5u3TdTWsNTC6ar-MNCj42p9QCvaFgSDQwUl1j17izIMXh67cqC0DkswgDdavSuQKskRTyW7tC99zb7zbVk5nth84w_hSIbwcilxiFJ0wbiCHC0XeRVa3AUqpmdgNmQulOWiwO7eSBxosotEaRmzcCPEls5m89",
            category: "Energy",
            location: "UGANDA",
            title: "Solar Power for Rural Clinics",
            desc: "Installing solar energy systems in 15 off-grid medical clinics to ensure 24/7 power for critical healthcare services.",
            raised: "$12,000",
            percentage: 45,
            status: "Ongoing",
            statusColor: "text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30",
            dotColor: "bg-green-500"
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuARQNyY7vnIsygjlp6FeXR2y1p__0eOqXGViOmAC7AGMHLGdoZJ1Pl3jTpecSEOYWxxiaKDJO0ZEtup8jCyL2cF3nkZRk6uMP6sqZPz8X81MOFuDd_HfCkJbmj51sPLbzBgtfq5_6mmZZHS-bCxAKVG7DsfQugZ0VNmpi9Pv44gXJcWZ6s6iSpEA7y3EXov-iFWFpD4aJvjA7do_PcfqVEAXKKnoHv1fz8FaNB7eDUOiObw31lT9Nks0hI9PdTgftdx8AiweBi40T1R",
            category: "Water",
            location: "TANZANIA",
            title: "Clean Water Access Initiative",
            desc: "Constructing sustainable boreholes and training local water committees to provide safe drinking water for 10,000 villagers.",
            raised: "$25,000",
            percentage: 100,
            status: "Completed",
            statusColor: "text-blue-700 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/30",
            dotColor: "" // No dot for completed typically, or consistent dot
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjI65djxTkAoT_wtw-FinebwSWPd2DLRsuU91LDkRqSo4lpbYPfsNpJgR0nmIHO5fRnz7jiStnHmyBys1_gatl3e88dF3lyrl9n7KkukRSFAxK3jIEQtrxt0ybtWBDH5O2JhBJPNsB9R78JfAZbf1mt0jYEC6xF00z7r0CD9m9RqCqHdto6OHDl_b1osr0P7rIP7EW44svWw1SC2VX9YV8OnUSaB5WEXGmWYIB2SQ-PLCL5MuZpL90VA-6keocqVZXry8tT-hB2fei",
            category: "Agriculture",
            location: "RWANDA",
            title: "Sustainable Farming Training",
            desc: "Equipping smallholder farmers with climate-smart agriculture techniques to increase yields and resilience against droughts.",
            raised: "$2,250",
            percentage: 15,
            status: "Starting Soon",
            statusColor: "text-orange-700 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/30",
            dotColor: ""
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDa-oEAna4iIFRyfeVVknQOGRnHuWC2kL-rYMEN9l9NBQcS_dTix1Ra7Y4Z4ygbPF71MXOrmgEhLk5lesdOeVmByGWNn_LRM89ZGOKx_nLlNBW_DWKqs7PVJoYl3nTc7mDX7uDobo-lbxpdQ2hMvMjuc-R40TJBeHAZwVJPVrdaerIsZn_PGPMBSwDSkgnFBXdYnD3d7c78jq7MgZVpb7VbvoonpZ9xJvFR-v-MS1tLjM5oJCdrXgALm-9XORFa8chi1uz206cYgjwi",
            category: "Community",
            location: "GHANA",
            title: "Youth Environmental Leadership",
            desc: "Empowering the next generation of climate leaders through hands-on workshops, mentorship, and community greening projects.",
            raised: "$6,000",
            percentage: 30,
            status: "Ongoing",
            statusColor: "text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30",
            dotColor: "bg-green-500"
        },
        {
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDX9eMQBPHTzBXIk6A_5e_yvj1_NpiczboZns6_f2pu-iRj-UezzF2qCqm6Zg8wS9apcV4rvBK3ePH-Et7olnkm-nWjdyeZersNbfmJulatFOEPuGAxh7nHWuzfqZE6sBfdLVWzYWFt6SOogFdJlkpaT0ato3LlDDlTZTuYL68Ys_nHZCCHVQ1bwJFaIPLyHSRdJDzU9TyVAf-ZIJb-GYEhJKEV76pzHgPKgBkQdxMaY5zu1LYURPX8iS9lbsv2xtJ_4H1-CwENWqFI",
            category: "Conservation",
            location: "MOZAMBIQUE",
            title: "Mangrove Restoration Project",
            desc: "Protecting coastal mangroves to support marine biodiversity, prevent erosion, and sustain local fishing economies.",
            raised: "$41,000",
            percentage: 82,
            status: "Ongoing",
            statusColor: "text-green-700 bg-green-100 dark:text-green-400 dark:bg-green-900/30",
            dotColor: "bg-green-500",
            hot: true
        }
    ];

    return (
        <div className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {projects.map((project, index) => (
                    <article key={index} className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group flex flex-col h-full">
                        <div className="relative h-56 overflow-hidden">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url('${project.image}')` }}
                            ></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                            <div className="absolute top-4 left-4">
                                <span className="bg-white/90 dark:bg-black/80 backdrop-blur-md text-xs font-bold px-3 py-1.5 rounded-lg text-text-main dark:text-white uppercase tracking-wide shadow-sm">
                                    {project.category}
                                </span>
                            </div>
                            {project.hot && (
                                <div className="absolute top-4 right-4">
                                    <span className="bg-yellow-400 text-black text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                                        <span className="material-symbols-outlined text-[16px]">local_fire_department</span> Hot
                                    </span>
                                </div>
                            )}
                            {project.percentage === 100 && (
                                <div className="absolute top-4 right-4">
                                    <span className="bg-primary text-text-main text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                                        <span className="material-symbols-outlined text-[16px]">check_circle</span> Funded
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-3">
                                <span className="material-symbols-outlined text-sm">location_on</span>
                                {project.location}
                            </div>
                            <h3 className="text-xl font-bold text-text-main dark:text-white mb-3 group-hover:text-primary transition-colors leading-tight">
                                {project.title}
                            </h3>
                            <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-2 mb-6 leading-relaxed">
                                {project.desc}
                            </p>

                            <div className="mt-auto">
                                <div className="flex justify-between text-xs font-bold mb-2">
                                    <span className="text-text-main dark:text-white">{project.percentage === 100 ? "Goal Met" : `${project.raised} raised`}</span>
                                    <span className="text-slate-500">{project.percentage}%</span>
                                </div>
                                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2 mb-5">
                                    <div className="bg-primary h-2 rounded-full" style={{ width: `${project.percentage}%` }}></div>
                                </div>

                                <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-4">
                                    <span className={`flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${project.statusColor}`}>
                                        {project.dotColor && <span className={`w-1.5 h-1.5 rounded-full ${project.dotColor} animate-pulse`}></span>}
                                        {project.status}
                                    </span>
                                    <a className="text-sm font-bold text-text-main dark:text-white hover:text-primary transition-colors flex items-center gap-1" href="#">
                                        {project.percentage === 100 ? "View Impact" : "View Project"}
                                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <div className="flex justify-center mb-8">
                <button className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-text-main dark:text-white font-bold h-12 px-8 rounded-lg transition-all flex items-center gap-2 shadow-sm">
                    <span>Load More Projects</span>
                    <span className="material-symbols-outlined animate-bounce">expand_more</span>
                </button>
            </div>
        </div>
    );
}
