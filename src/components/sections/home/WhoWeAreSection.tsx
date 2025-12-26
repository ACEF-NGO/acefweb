import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function WhoWeAreSection() {
    return (
        <section className="py-20 md:py-32 bg-background-light dark:bg-background-dark">
            <div className="max-w-[1200px] mx-auto px-6 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
                    {/* Image Side */}
                    <ScrollReveal direction="right">
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-primary/20 rounded-2xl transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{
                                        backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCLyC8q6gC9qGZja90v-m_9j6J6cI3Q8P4lq5B-gP1xJ2I8hJq6W2V7Q4Z2G8jY2r3F7a1b9c4D5E6F8G9H0I1J2K3L4M5N6O7P8Q9R0S1T2U3V4W5X6Y7Z8a9b0c1d2e3f4g5h6i7j8k9l0m1n2o3p4q5r6s7t8u9v0w1x2y3z4A5B6C7D8E9F0G1H2I3J4K5L6M7N8O9P")',
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <div className="absolute bottom-6 left-6 text-white">
                                    <p className="font-bold text-lg">Tambe Honourine Enow</p>
                                    <p className="text-sm text-white/80">Founder & CEO</p>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Content Side */}
                    <ScrollReveal direction="left" delay={0.2}>
                        <div className="flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <span className="text-primary font-bold uppercase tracking-wider text-sm">Who We Are</span>
                                <h2 className="text-4xl md:text-5xl font-black text-text-main dark:text-white leading-tight">
                                    Champions for a <span className="text-primary">Greener Africa</span>
                                </h2>
                            </div>

                            <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                                Africa Climate and Environment Foundation (ACEF) is a youth-led Pan-African NGO born from a conviction: Africa's future lies in its vibrant youth and resilient communities.
                            </p>

                            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                                From restoration of mangroves in Sierra Leone to climate education in Kenya, we empower grassroots movements to tackle the triple planetary crisis: climate change, pollution, and biodiversity loss.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 mt-4">
                                <div className="flex items-center gap-3">
                                    <span className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                                        <span className="material-symbols-outlined">public</span>
                                    </span>
                                    <div>
                                        <h4 className="font-bold text-text-main dark:text-white">14 Countries</h4>
                                        <p className="text-xs text-slate-500">Active Presence</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                                        <span className="material-symbols-outlined">groups</span>
                                    </span>
                                    <div>
                                        <h4 className="font-bold text-text-main dark:text-white">2,000+</h4>
                                        <p className="text-xs text-slate-500">Volunteers</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4">
                                <Link href="/about-us">
                                    <button className="px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-bold hover:bg-primary dark:hover:bg-primary hover:text-white dark:hover:text-white transition-colors shadow-lg">
                                        Read Our Story
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
