export function DonateHero() {
    return (
        <div className="flex flex-col gap-8">
            {/* Heading Section */}
            <div className="flex flex-col gap-4">
                <h1 className="text-text-main text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em]">
                    Fueling Africa's Green Future
                </h1>
                <p className="text-text-muted text-lg font-normal leading-relaxed">
                    Empower Change Across the Continent. Select your country to find the most direct way to support our initiatives. Every contribution helps us plant trees, support local farmers, and build sustainable energy infrastructure.
                </p>
            </div>

            {/* Impact Stats */}
            <div className="grid grid-cols-3 gap-4 py-4">
                <div className="flex flex-col gap-1 p-4 bg-white rounded-xl shadow-sm border border-[#e5e9e7]">
                    <span className="text-primary font-bold text-3xl">1.2M</span>
                    <span className="text-text-main text-sm font-medium">Trees Planted</span>
                </div>
                <div className="flex flex-col gap-1 p-4 bg-white rounded-xl shadow-sm border border-[#e5e9e7]">
                    <span className="text-primary font-bold text-3xl">450+</span>
                    <span className="text-text-main text-sm font-medium">Communities</span>
                </div>
                <div className="flex flex-col gap-1 p-4 bg-white rounded-xl shadow-sm border border-[#e5e9e7]">
                    <span className="text-primary font-bold text-3xl">85%</span>
                    <span className="text-text-main text-sm font-medium">Program Funding</span>
                </div>
            </div>

            {/* Transparency Section */}
            <div className="bg-primary/10 rounded-xl p-6 border border-primary/20">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/20 p-2 rounded-full text-primary shrink-0">
                        <span className="material-symbols-outlined text-2xl">verified_user</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h3 className="text-text-main font-bold text-lg">Where your money goes</h3>
                        <p className="text-text-muted text-sm leading-relaxed">
                            100% of public donations go directly to project execution. Administrative costs are covered by private benefactors. We are committed to absolute transparency in our financial reporting.
                        </p>
                        <div className="flex gap-4 mt-2">
                            <a className="text-primary text-sm font-bold hover:underline flex items-center gap-1" href="#">
                                View Financial Reports
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
