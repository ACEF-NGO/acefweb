export function AboutIntro() {
    return (
        <section className="w-full flex justify-center px-4 py-16 md:py-24 bg-white">
            <div className="max-w-[960px] w-full flex flex-col md:flex-row gap-12 items-start">
                <div className="flex-1">
                    <h2 className="text-text-main text-3xl md:text-4xl font-bold leading-tight mb-6">Who We Are</h2>
                    <div className="w-20 h-1.5 bg-primary rounded-full mb-6"></div>
                </div>
                <div className="flex-[2]">
                    <p className="text-text-main text-lg leading-relaxed text-opacity-80 mb-6">
                        The Africa Climate and Environment Foundation (ACEF) is a leading NGO dedicated to driving sustainable climate action and fostering resilience across the African continent. We believe that local solutions, powered by global partnerships, are the key to unlocking a greener future.
                    </p>
                    <p className="text-text-muted text-lg leading-relaxed">
                        By bridging the gap between policy, community engagement, and technological innovation, we empower communities to adapt to climate change while preserving the rich biodiversity that defines our heritage.
                    </p>
                </div>
            </div>
        </section>
    );
}
