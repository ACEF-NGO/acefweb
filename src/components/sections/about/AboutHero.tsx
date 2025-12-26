export function AboutHero() {
    return (
        <section className="w-full flex justify-center px-4 py-5 md:px-10">
            <div
                className="max-w-[1200px] w-full rounded-2xl overflow-hidden relative min-h-[500px] flex items-center justify-center"
                style={{
                    backgroundImage: 'linear-gradient(rgba(16, 34, 24, 0.4) 0%, rgba(16, 34, 24, 0.7) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBkdwX3msIQGdaJ4EBzjNiJFcTsaYpDzxRKRqX-wd3UvotxlT1wUilIeZfOZu8qgd5KX3ocko7BrN-9JgtNqKzVPhCc63ZwPjuCLfNio9G9A98K4bXidOGoOi4Rophq0PxVbB3s1oM4CGnEXCdJBP2aEhUEXB-FY1NUx-ut5lPZZCcddmy5kNaw-ezxzlO2Zk6ObZWUzF3Hb6eZFS0TyCcRfpf0rCn4hvPZksrM-AS0dT1flMfuCq6X2GySNqQ4OkTWjRySn4nHhCph")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                }}
            >
                <div className="relative z-10 flex flex-col items-center text-center gap-6 max-w-3xl px-4">
                    <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-bold tracking-wider uppercase mb-2">
                        Est. 2015
                    </div>
                    <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
                        Empowering Africa for a Sustainable Future
                    </h1>
                    <p className="text-gray-100 text-lg md:text-xl font-medium max-w-2xl leading-relaxed">
                        Driving innovative climate action and fostering environmental resilience across the continent.
                    </p>
                </div>
            </div>
        </section>
    );
}
