export function GalleryGrid() {
    const items = [
        {
            type: "video",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnW26q0kfPKadsAxteAcb1PzWf6R9y8t6BzvXN7vQlu4GdSbVdKF9MZhexBvswmWB_y0QBxg7nthoSW1ENvReDOGvGH0BU8sxWOdvU2ZOD5gNmb0oLJ9gWBBUAHq2R6DFItnpJGFPKrSkaFjvQyoWNpE5oGeW-uwgsV63T_qImnldoFioX_js31A0SQv8TP9xITOsboxwjakV3A3QxtQDSVmlvm8gIeVtDTIrv2wpi_OEu6P1f9Cr7rzzHtXJAiOdXQMvUUCmoxqzj",
            badge: "Reforestation",
            duration: "2:14",
            activity: "Field Activity",
            title: "Great Green Wall Expansion",
            location: "Senegal",
            year: "2023"
        },
        {
            type: "photo",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzfCjH35mfCag098GPhVd9_UHvQeukNMb1mxAfqU_rOKqpq_u0U8CMfhJmU1KyJqKQHwrAa7AhOtFYqiPmPayxfXcsnnu5lpnP1BSGK-jpDdoZNFEnwAVo8MQ0xIhQ4oDx_fPy9kfFksCoUvRR4YU9r67BLJ9OK0A7VC_CFKK6rx9aTXZPBUzpEaUsERZyjQHEVf76jhxdw1Cv0GNBgtbwKQY4UfzycmSRFFRWuxFEA3N8m940xB6GodB2wOlB8vY9AVVxyFFU-Iez",
            badge: "Water Security",
            activity: "Community Workshop",
            title: "Community Hygiene Training",
            location: "Rwanda",
            year: "2023"
        },
        {
            type: "photo",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAT-OevWQzaRd0p9Z9qqaHOErGz0KMgSkjnyrr82CzpJJrV1D78oCfGLhHi-TPqp7XedznE67o2rl_AcTa-yhmabTv_2zektdDqM3oQDZG0QixOum3MWsDC6CEDaIL0UTxMh1N4mMvMFVQEZAEKL3hVcu8m-i2TFedYOHww3jg04cXeRnr5IMsmAdxW7HU-geabtUqvHC_BAXJQkUH6XSASGTG_tEQTWFhfenl6gFHqaU-40L0t-18Vs8oU91qUyH-ZVntmvBn6LiqO",
            badge: "Clean Energy",
            activity: "Infrastructure",
            title: "School Solar Installation",
            location: "Nigeria",
            year: "2023"
        },
        {
            type: "video",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBYD2OyTQKsDeFisbi2LGx6ppFBrKmV7gC3KRwiM_MGhUy1VDgaHA3vpF6CR_ORfgwiM_UKCmepzktn2IKRSMChqCW8Jga6deA_32CYNcs2MqsYgPwTn_vOdpeaOcBcAViXXMYUWIxHBjz3qae0yDkBib2TNjqC8NK0_vd8NQQc35Vvr-rNyepsUQQOJNdfLvLWgfFpXcPRy_HpgK6RTaIAEb-tLeo9Q4KBcVoCD1EEKubSD1icA_mm51qjmM2vfLYJZwVChyWIHqls",
            badge: "Biodiversity",
            duration: "4:30",
            activity: "Drone Survey",
            title: "Mangrove Restoration Aerials",
            location: "Mozambique",
            year: "2023"
        },
        {
            type: "photo",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoFmpXJBWLX7nrf9G4RhDqTK3zk8D8ZS3JBTinHfnbOOV7oLMGSZFYtlAe0vTwF5uP9jBplGuR7Us7K-YeirG5FGmTIFqm-wXKSVWu8n-xP_qCEKLk2m_bI6Rk3B_JLuK3_GlUKlWhMzyoSJkWfGlhnPQZnTzQnHKhNn41uEE0bJAJ-wWjvEX-Iz8MkrkGu1OwC8rYEp-qcH03pm0sTQZBeyyrMkCAT-KpvlCNgGbYRgjek5YLz5AabqQGrDXbFaC2fwumP9_pGNwX",
            badge: "Sustainable Ag",
            activity: "Success Story",
            title: "First Harvest: Eco-Farm",
            location: "Uganda",
            year: "2023"
        },
        {
            type: "photo",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdFWp1jnTF79bMbmQUiQzk4aPS9MyGORnTzbDeAXWTxtnkTZVm7gZ_DvLbfugDGeQKHm4N5HVHEhjPIxX5TEfF3JvYsHzxdDP04o8_D_-XfAHVzxg4LsHkc2wYHAc6D-nptVUCSiwW9o0CitSHp55Pi0pCN5Z-TkHprP3lEIJSEHv0EHs53PMgrwL_U4NSpqJKj-IO6jqrMkzSU9ccttiyJiYeiROPsfmC8my6WZnj46FtigObVOKhbFETWkZlYB523Z9mI07If3ef",
            badge: "Research",
            activity: "Data Collection",
            title: "Soil Analysis Survey",
            location: "Ethiopia",
            year: "2023"
        }
    ];

    return (
        <div className="w-full max-w-[1440px] px-4 md:px-10 lg:px-20 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.map((item, index) => (
                    <article key={index} className="group flex flex-col bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-[#e8ebea] dark:border-slate-700 overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-200 dark:bg-slate-700">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url('${item.image}')` }}
                            ></div>

                            {item.type === "video" && (
                                <>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80"></div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-14 bg-primary rounded-full flex items-center justify-center text-text-main shadow-lg scale-90 opacity-90 group-hover:scale-100 group-hover:opacity-100 transition-all">
                                        <span className="material-symbols-outlined text-3xl">play_arrow</span>
                                    </div>
                                    <div className="absolute top-3 right-3">
                                        <span className="bg-black/40 backdrop-blur text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                                            <span className="material-symbols-outlined text-sm">videocam</span> {item.duration}
                                        </span>
                                    </div>
                                </>
                            )}

                            <div className="absolute top-3 left-3 flex flex-col items-start gap-2">
                                <span className="bg-white/90 dark:bg-black/80 backdrop-blur text-text-main dark:text-white text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded">
                                    {item.badge}
                                </span>
                            </div>
                        </div>

                        <div className="p-4 flex flex-col gap-2 grow">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-semibold text-green-800 dark:text-green-400 bg-primary/20 bg-opacity-10 px-2 py-0.5 rounded-full">
                                    {item.activity}
                                </span>
                            </div>
                            <h3 className="text-text-main dark:text-white font-bold text-lg leading-snug group-hover:text-primary transition-colors">
                                {item.title}
                            </h3>
                            <div className="mt-auto pt-4 flex items-center justify-between text-sm text-slate-500 border-t border-slate-100 dark:border-slate-700">
                                <div className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-lg">location_on</span>
                                    <span>{item.location}</span>
                                </div>
                                <span className="font-medium">{item.year}</span>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* Pagination / Load More */}
            <div className="flex flex-col items-center gap-4 py-8 mt-8">
                <button className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-primary hover:text-primary dark:hover:text-primary transition-all text-text-main dark:text-white text-sm font-bold shadow-sm">
                    Load More Media
                </button>
                <p className="text-xs text-slate-500 max-w-lg text-center leading-relaxed">
                    Note: Media from this gallery is automatically synced to relevant <a className="underline hover:text-primary" href="#">Programme</a> and <a className="underline hover:text-primary" href="#">Project</a> pages to ensure consistent reporting.
                </p>
            </div>
        </div>
    );
}
