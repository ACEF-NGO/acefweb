export function FounderMessage() {
    return (
        <section className="w-full flex justify-center px-4 py-20 bg-background-dark text-white relative overflow-hidden">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>

            <div className="max-w-[1000px] w-full relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/3 flex justify-center">
                        <div className="relative">
                            <div className="w-64 h-64 rounded-full overflow-hidden border-4 border-primary/30 relative z-10">
                                <img
                                    className="w-full h-full object-cover"
                                    alt="Portrait of ACEF Founder smiling confidently"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuATTHU42CHbAaUdJSUsoV0BKCMG_RWAktM52xWJkms_4KDivrlF9jYlsoPauA014YeqN9TrQfD0D4zR8-tl9v-jkBFcLU0syIPYFr5_4RX_lvKduFL6Mv7p6VTxWMIK1QC3lrAuVdb3i0kHtUYu2Rnpmb5NFgUxUvyvrdp6dEW8n2rfwMXIo3023ufC9apooSFnaYqywKDo0-otU5opYJ94yAP3RDlsV4SZ1j7phE6jGX5EnGe-Jv3jz0vls9AHPgg6DmxtaEc9Txh4"
                                />
                            </div>
                            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-background-dark z-20">
                                <span className="material-symbols-outlined">format_quote</span>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-2/3 text-center md:text-left">
                        <h2 className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Founder's Message</h2>
                        <h3 className="text-2xl md:text-3xl font-bold leading-tight mb-6">"Officially registered on March 31st, 2021, with roots in Limbe, Cameroon, ACEF was born out of a deep conviction: that the future of Africa lies in the hands of its vibrant youth, women, and grassroots communities."</h3>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Our continent faces pressing challenges from climate change and environmental degradation to hunger and poverty. Yet, within these challenges lies an unparalleled opportunity for change driven by collective action and unwavering commitment.
                        </p>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            Since our founding, ACEF has grown into a vibrant network of over 2,000 members and volunteers across Africa. We invite you to join this vital movement to build a resilient, thriving Africa where communities flourish in harmony with nature.
                        </p>
                        <div className="flex flex-col gap-1 mt-8">
                            <p className="text-lg font-bold">Tambe Honourine Enow</p>
                            <p className="text-gray-400 text-sm">Founder, Africa Climate and Environment Foundation (ACEF)</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
