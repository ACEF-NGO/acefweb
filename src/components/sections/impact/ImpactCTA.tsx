export function ImpactCTA() {
    return (
        <section className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-background-dark relative overflow-hidden">
            {/* Background Decoration */}
            <div
                className="absolute inset-0 opacity-20"
                style={{ backgroundImage: 'radial-gradient(#13ec6d 1px, transparent 1px)', backgroundSize: '32px 32px' }}
            ></div>
            <div className="max-w-[800px] mx-auto text-center relative z-10">
                <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Join Us in Making a Difference</h2>
                <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
                    Your partnership can accelerate these projects. Whether you are an individual donor or a corporate partner, your impact starts here.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="h-12 px-8 rounded-lg bg-primary text-background-dark font-bold text-base hover:bg-white transition-colors">
                        Partner with ACEF
                    </button>
                    <button className="h-12 px-8 rounded-lg border border-white/20 text-white font-bold text-base hover:bg-white/10 transition-colors">
                        Make a Donation
                    </button>
                </div>
            </div>
        </section>
    );
}
