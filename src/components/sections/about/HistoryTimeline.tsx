'use client';

export function HistoryTimeline() {
    const milestones = [
        {
            year: "2020",
            title: "Foundation Established",
            description: "ACEF was founded with a vision to empower African youth for climate action."
        },
        {
            year: "2021",
            title: "Official Registration",
            description: "Officially registered on March 31st, 2021 in Limbe, Cameroon, marking the beginning of our formal operations."
        },
        {
            year: "2022",
            title: "Expansion Across Africa",
            description: "Achieved official branch registrations across multiple African nations, growing our network to reach more communities."
        },
        {
            year: "2023",
            title: "UN Accreditations",
            description: "Secured accreditations with UNFCCC, UNEP, ECOSOC, IPBES, UN Water, and participation in major global climate conferences."
        },
        {
            year: "2024",
            title: "2,000+ Member Network",
            description: "Grew into a vibrant network of over 2,000 members and volunteers across 14 African countries, ensuring no youth is left behind."
        }
    ];

    return (
        <section className="w-full flex justify-center px-4 py-16 bg-background-light dark:bg-gray-900">
            <div className="max-w-[960px] w-full">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-text-main dark:text-white mb-4">Our Journey</h2>
                    <p className="text-text-muted dark:text-gray-400">Milestones in our mission to empower African youth</p>
                </div>
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30"></div>

                    {milestones.map((milestone, index) => (
                        <div key={index} className={`relative flex items-start mb-12 last:mb-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                            {/* Dot */}
                            <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white dark:border-gray-900 transform -translate-x-1/2 z-10"></div>

                            {/* Content */}
                            <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full mb-3">
                                        {milestone.year}
                                    </div>
                                    <h3 className="text-xl font-bold text-text-main dark:text-white mb-2">
                                        {milestone.title}
                                    </h3>
                                    <p className="text-text-muted dark:text-gray-400">
                                        {milestone.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
