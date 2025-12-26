export function ProjectContent() {
    return (
        <div className="lg:col-span-8 flex flex-col gap-12">
            {/* Narrative */}
            <div>
                <h2 className="text-2xl md:text-3xl font-bold text-text-main dark:text-white mb-6">About the Project</h2>
                <div className="prose prose-lg text-slate-600 dark:text-slate-300 max-w-none">
                    <p className="mb-4">
                        The Rift Valley plays a crucial role in Kenya&apos;s ecosystem, yet decades of deforestation have left the land degraded and vulnerable to erosion. This project aims to restore 500 hectares of critical landscape by working closely with local communities.
                    </p>
                    <p className="mb-4">
                        Our approach goes beyond simple tree planting. We focus on growing native species that are resilient to the changing climate, improve soil health, and retain water. By integrating agroforestry techniques, we ensure that the reforestation efforts also provide sustainable livelihoods for the farmers involved through fruit production and improved crop yields.
                    </p>
                    <p>
                        Since January 2023, we have established three community nurseries and trained over 200 local leaders in sustainable land management practices. The impact is already visible: natural springs are regenerating, and soil moisture retention has improved by 40% in pilot areas.
                    </p>
                </div>
            </div>

            {/* Image Gallery */}
            <div>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-text-main dark:text-white">Project Gallery</h2>
                    <button className="text-primary font-bold text-sm hover:underline">View All Photos</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[500px]">
                    {/* Main Large Image */}
                    <div className="md:col-span-1 md:row-span-2 relative group rounded-xl overflow-hidden h-full">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                            data-alt="Close up of hands planting a young tree sapling in soil"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAF8eUduUJv2VTC_Xyf10bi4Yg_S76s5jKvrcIOJiFL_pWyHOQ5k7JrAQDZhqTVLRic9oYn5dJBBq7BtIuGYGQdSXM_EdDpNwQ_AgUjq3ROuGd7uX53G10cktkj56ayU1JzI12NWTj1bZ-iKFOUvs1fsFL3Rm6CsBioBfcjU25nAPUFXq-CKe1iYb8yHfDu36pnbjIaSPU5tUqWBicPQ8pMgryhSOku7p_QzxOXD8_13YUiwnuEBGoXC8eKeaNHuaYltJG2tOorAle2")' }}
                        >
                        </div>
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                        <div className="absolute bottom-4 left-4 p-2 bg-black/50 backdrop-blur-md rounded-lg text-white text-xs font-medium">
                            Community Planting Day
                        </div>
                    </div>

                    {/* Secondary Images */}
                    <div className="relative group rounded-xl overflow-hidden h-full min-h-[200px]">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                            data-alt="Group of volunteers carrying tree seedlings"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDa-oEAna4iIFRyfeVVknQOGRnHuWC2kL-rYMEN9l9NBQcS_dTix1Ra7Y4Z4ygbPF71MXOrmgEhLk5lesdOeVmByGWNn_LRM89ZGOKx_nLlNBW_DWKqs7PVJoYl3nTc7mDX7uDobo-lbxpdQ2hMvMjuc-R40TJBeHAZwVJPVrdaerIsZn_PGPMBSwDSkgnFBXdYnD3d7c78jq7MgZVpb7VbvoonpZ9xJvFR-v-MS1tLjM5oJCdrXgALm-9XORFa8chi1uz206cYgjwi")' }}
                        >
                        </div>
                    </div>
                    <div className="relative group rounded-xl overflow-hidden h-full min-h-[200px]">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                            data-alt="Aerial view of a green forest canopy"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDX9eMQBPHTzBXIk6A_5e_yvj1_NpiczboZns6_f2pu-iRj-UezzF2qCqm6Zg8wS9apcV4rvBK3ePH-Et7olnkm-nWjdyeZersNbfmJulatFOEPuGAxh7nHWuzfqZE6sBfdLVWzYWFt6SOogFdJlkpaT0ato3LlDDlTZTuYL68Ys_nHZCCHVQ1bwJFaIPLyHSRdJDzU9TyVAf-ZIJb-GYEhJKEV76pzHgPKgBkQdxMaY5zu1LYURPX8iS9lbsv2xtJ_4H1-CwENWqFI")' }}
                        >
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                            <span className="material-symbols-outlined text-white text-4xl">visibility</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Testimonials */}
            <div>
                <h2 className="text-2xl font-bold text-text-main dark:text-white mb-6">Voices from the Field</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Testimonial Card 1 */}
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col gap-4">
                        <div className="flex items-center gap-1 text-primary">
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                        </div>
                        <p className="text-text-main dark:text-gray-200 italic">&quot;Before this project, we struggled to find water for our cattle during the dry season. The new tree cover has helped recharge the stream near our village.&quot;</p>
                        <div className="flex items-center gap-3 mt-auto pt-2">
                            <div
                                className="size-10 rounded-full bg-gray-300 bg-cover bg-center"
                                data-alt="Portrait of a smiling woman"
                                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA5ZkCjY6PglgXfYe59kXzl_ErBixk5-bS8yF1bKm_rWToEeEoeDy9192d3UUwivXhPeXPj-iM7gnVGrg-HmF4kaW3RugUv5n4rlQ4vHvxQrgz9C5So2_uNlA9b1kSoExMHAEvBILYEY8-RYFELGDNI49ohWvvg6VGVP_Zd_RDmxbOHcMp5f0LLluZo5wV_xW-e4_gH-HKyl85_Q3whtyqJssuhl7p-094v0m_sFOIZBgTUIk82TSbY9IwXokS5fbgDWERc-npYyb3V")' }}
                            ></div>
                            <div>
                                <p className="text-sm font-bold text-text-main dark:text-white">Sarah Kimani</p>
                                <p className="text-xs text-slate-500">Local Farmer & Beneficiary</p>
                            </div>
                        </div>
                    </div>

                    {/* Testimonial Card 2 */}
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col gap-4">
                        <div className="flex items-center gap-1 text-primary">
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                            <span className="material-symbols-outlined text-sm">star</span>
                        </div>
                        <p className="text-text-main dark:text-gray-200 italic">&quot;ACEF&apos;s partnership has been transformative. Their focus on community education ensures that these trees will be protected for generations.&quot;</p>
                        <div className="flex items-center gap-3 mt-auto pt-2">
                            <div
                                className="size-10 rounded-full bg-gray-300 bg-cover bg-center"
                                data-alt="Portrait of a man in a suit"
                                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDqbEvxh36G6qphCfEJ-yz98SJOWiFbtsB8Xu9gwx5VpnaO9INl3Jw0l6sKVgthKmGkTbseHpp9zkoNjsIeldZ7G8cfj-nQawXZ0WMZm0m7CwK4VHeNRCoTi_nGid5Mmuo_kCYbOPo_CVbuHGrTD40VPAEDFzBr-HK0p97B1WqlK69eDBx_Vi7ByMeXvkHvKTyql8l5AaMn6phhXt6JL-7EW_kBRyEX7jX1f7mtC1G5-vWFnuDIuf3f3vnQ0l4y4nckxHGcYiUl8np5")' }}
                            ></div>
                            <div>
                                <p className="text-sm font-bold text-text-main dark:text-white">David Omondi</p>
                                <p className="text-xs text-slate-500">Director, Green Earth NGO</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
