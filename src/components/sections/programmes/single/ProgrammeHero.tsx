export function ProgrammeHero() {
    return (
        <div className="relative w-full">
            <div className="absolute inset-0 z-0">
                <div
                    className="h-full w-full bg-cover bg-center"
                    style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBjNGb3cfRaoT5aVhQwb3DzI0zYz7sM8C2kntdESL53EI8shdHnkyXTh2cfF2xtjwtpEH3JjdOLIkQqvaBcNTpbAZ2cbO2KlA9hINoJarz8YpLQUiskk2DNCOS9tvJvXbJ5GbhkXV55zFMf4EEt5UdWcpuSPgTwEa15cTRBaV6I8kXKOfcXbY8bnPKOQcb4Coh5-NeTPzrW_sxbDTaNuYxG0I9PevDUm2QYB4OV_2OZug1jAJ2NP1ar8ZBjy-tzeyD_DRHKnIJPXS4B')" }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
            </div>
            <div className="relative z-10 flex justify-center py-20 lg:py-32">
                <div className="w-full max-w-[1280px] px-5 lg:px-10">
                    <div className="flex flex-col gap-6 max-w-[720px]">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-sm w-fit">
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                            <span className="text-white text-xs font-bold uppercase tracking-wider">Active Programme</span>
                        </div>
                        <h1 className="text-white text-4xl lg:text-6xl font-black leading-tight tracking-[-0.02em]">
                            Sustainable Agriculture Initiative 2024
                        </h1>
                        <p className="text-gray-200 text-lg lg:text-xl font-normal leading-relaxed max-w-[600px]">
                            Empowering rural communities through climate-smart farming techniques to ensure long-term food security and environmental resilience across East Africa.
                        </p>
                        <div className="flex flex-wrap gap-4 mt-4">
                            <button className="flex items-center justify-center rounded-lg h-12 px-6 bg-primary hover:bg-[#0fd660] text-[#111814] text-base font-bold transition-all shadow-lg hover:shadow-primary/50">
                                <span className="material-symbols-outlined mr-2 text-[20px]">download</span>
                                Download Factsheet
                            </button>
                            <button className="flex items-center justify-center rounded-lg h-12 px-6 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white text-base font-bold transition-all">
                                Support Programme
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
