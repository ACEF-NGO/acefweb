export function ProgrammeSidebar() {
    return (
        <div className="hidden lg:block w-[280px] shrink-0">
            <div className="sticky top-24 flex flex-col gap-6">
                {/* Table of Contents */}
                <div className="bg-white rounded-xl border border-[#f0f4f2] p-5 shadow-sm">
                    <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-4">On this page</h4>
                    <nav className="flex flex-col gap-1">
                        <a className="block px-3 py-2 text-sm font-medium text-primary bg-primary/5 rounded-lg border-l-2 border-primary" href="#overview">Overview</a>
                        <a className="block px-3 py-2 text-sm font-medium text-text-muted hover:bg-background-light rounded-lg border-l-2 border-transparent hover:text-text-main transition-colors" href="#focus-areas">Focus Areas</a>
                        <a className="block px-3 py-2 text-sm font-medium text-text-muted hover:bg-background-light rounded-lg border-l-2 border-transparent hover:text-text-main transition-colors" href="#impact">Impact Stories</a>
                        <a className="block px-3 py-2 text-sm font-medium text-text-muted hover:bg-background-light rounded-lg border-l-2 border-transparent hover:text-text-main transition-colors" href="#projects">Related Projects</a>
                    </nav>
                </div>

                {/* Programme Manager Card */}
                <div className="bg-background-dark rounded-xl p-5 text-white shadow-lg">
                    <h4 className="text-sm font-bold text-primary mb-4">Programme Lead</h4>
                    <div className="flex items-center gap-3 mb-4">
                        <img
                            alt="Portrait of Dr. Amina K."
                            className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnT4XF5-GZ_-UESlvpPbvo6w0gg2Pr1Vb3vIDq8SMgLJZV-FflAvPYGPltRFZx82JhxQORfuQENBne3kd02ha0BMQjQOTfIjcy1zxTswCtV7RZS_y6ljTB6LLiKRD_28Mf1QgRECsfdTRudCaz6mcutHo5FbrfhTZnDF1wPyvO4rgKFvUTi1gzvSVig9eZCcrB3b7jfOnn7-ZM5DS--dwvNy6pysnhOsjF_LKGK3PJsf6Rg67RwaUa26W6WWCQxMbGvHuII4_s5ura"
                        />
                        <div>
                            <p className="font-bold text-sm">Dr. Amina K.</p>
                            <p className="text-xs text-gray-400">Head of Agriculture</p>
                        </div>
                    </div>
                    <p className="text-xs text-gray-300 mb-4 leading-relaxed">
                        "This initiative is close to my heart. We are building a future where no child goes hungry."
                    </p>
                    <button className="w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition-colors border border-white/20">
                        Contact Team
                    </button>
                </div>

                {/* Funding Progress */}
                <div className="bg-white rounded-xl border border-[#f0f4f2] p-5 shadow-sm">
                    <div className="flex justify-between items-end mb-2">
                        <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider">Funding Goal</h4>
                        <span className="text-sm font-bold text-primary">75%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                    <div className="flex justify-between text-sm mb-4">
                        <span className="font-bold text-text-main">$750,000</span>
                        <span className="text-text-muted">of $1M</span>
                    </div>
                    <button className="w-full py-3 bg-primary hover:bg-[#0fd660] text-text-main font-bold rounded-lg text-sm shadow-md transition-all hover:shadow-lg">
                        Donate Now
                    </button>
                </div>
            </div>
        </div>
    );
}
