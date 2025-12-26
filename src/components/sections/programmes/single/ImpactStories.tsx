export function ImpactStories() {
    return (
        <section className="scroll-mt-24 bg-white rounded-2xl p-8 border border-[#f0f4f2] shadow-sm" id="impact">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-text-main text-2xl lg:text-3xl font-bold tracking-tight">Impact Stories</h2>
                    <p className="text-text-muted mt-2">Real stories from the people transforming their communities.</p>
                </div>
                <div className="flex gap-2">
                    <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-background-light text-text-main">
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center hover:bg-green-400 text-text-main">
                        <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                </div>
            </div>
            <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="w-full md:w-1/2 relative">
                    <div className="rounded-xl overflow-hidden aspect-[4/3] relative">
                        <img
                            alt="Portrait of a smiling woman farmer holding vegetables in a field"
                            className="object-cover w-full h-full"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB9aUelrlx7fnNwy4BFhiP_yWbGShkenB0l3rhxbULMOtUD27hix-dkFGqKy9UbNIh9drxQR3IHh5-olQJ6ER8hfH8xrxBK61TMdD6n6Sz9XvOJP-EWRcxf5sP43D1cIilW_sdWYn_FQBNRcjXh89kr8wozsHq__IVw0VUckEGm8z6Vd7lg3kb9j28tX1WXCKfMxL7Etn4ut9Ch9_vcA4MRK1VZMy06TbArV-W--Y9vasGFxGiUMMBxKcwZla_M9vg5s0YiSZFDOBmt"
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                            <p className="text-white font-bold">Sarah Mwangi</p>
                            <p className="text-white/80 text-sm">Lead Farmer, Nakuru County</p>
                        </div>
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary rounded-full flex flex-col items-center justify-center text-center p-2 shadow-xl hidden lg:flex">
                        <span className="font-black text-xl text-text-main">+200%</span>
                        <span className="text-xs font-bold leading-tight text-text-main">Income Increase</span>
                    </div>
                </div>
                <div className="w-full md:w-1/2">
                    <span className="material-symbols-outlined text-4xl text-primary/40 mb-4">format_quote</span>
                    <blockquote className="text-xl md:text-2xl font-medium text-text-main leading-relaxed mb-6">
                        "Before the programme, we struggled to harvest enough maize for my family. Now, with the new drought-resistant seeds and water pans, I am selling surplus to the market and paying school fees for all my children."
                    </blockquote>
                    <a className="text-primary font-bold hover:underline" href="#">Read Sarah's Full Story</a>
                </div>
            </div>
        </section>
    );
}
