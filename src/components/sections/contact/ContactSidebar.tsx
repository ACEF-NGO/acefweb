export function ContactSidebar() {
    return (
        <div className="flex flex-col gap-8">
            {/* Regional Offices Card */}
            <div className="bg-white dark:bg-gray-800 border border-[#f0f4f2] dark:border-gray-700 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary dark:text-primary">
                        <span className="material-symbols-outlined">public</span>
                    </div>
                    <h3 className="text-lg font-bold text-text-main dark:text-white">Regional Offices</h3>
                </div>

                <div className="flex flex-col gap-6">
                    {/* Kenya */}
                    <div className="flex gap-4 items-start">
                        <div className="mt-1">
                            <span className="material-symbols-outlined text-text-muted dark:text-gray-400 text-xl">location_on</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-text-main dark:text-white">ACEF East Africa (Kenya)</h4>
                            <p className="text-sm text-text-muted dark:text-gray-400 mt-1">Nairobi Business Park, Unit 4B<br />Ngong Road, Nairobi</p>
                            <a className="inline-flex items-center gap-2 text-sm font-medium text-primary mt-2 hover:underline" href="mailto:kenya@acef-ngo.org">
                                kenya@acef-ngo.org
                            </a>
                        </div>
                    </div>

                    <hr className="border-[#f0f4f2] dark:border-gray-700" />

                    {/* Nigeria */}
                    <div className="flex gap-4 items-start">
                        <div className="mt-1">
                            <span className="material-symbols-outlined text-text-muted dark:text-gray-400 text-xl">location_on</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-text-main dark:text-white">ACEF West Africa (Nigeria)</h4>
                            <p className="text-sm text-text-muted dark:text-gray-400 mt-1">14 Adeola Hopewell St<br />Victoria Island, Lagos</p>
                            <a className="inline-flex items-center gap-2 text-sm font-medium text-primary mt-2 hover:underline" href="mailto:nigeria@acef-ngo.org">
                                nigeria@acef-ngo.org
                            </a>
                        </div>
                    </div>

                    <hr className="border-[#f0f4f2] dark:border-gray-700" />

                    {/* South Africa */}
                    <div className="flex gap-4 items-start">
                        <div className="mt-1">
                            <span className="material-symbols-outlined text-text-muted dark:text-gray-400 text-xl">location_on</span>
                        </div>
                        <div>
                            <h4 className="font-bold text-text-main dark:text-white">ACEF South Africa</h4>
                            <p className="text-sm text-text-muted dark:text-gray-400 mt-1">The Pivot, Block E<br />Montecasino Blvd, Johannesburg</p>
                            <a className="inline-flex items-center gap-2 text-sm font-medium text-primary mt-2 hover:underline" href="mailto:sa@acef-ngo.org">
                                sa@acef-ngo.org
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Connect / Socials Card */}
            <div className="bg-primary/10 dark:bg-primary/5 rounded-xl p-6">
                <h3 className="text-lg font-bold text-text-main dark:text-white mb-4">Connect on Social</h3>
                <p className="text-sm text-text-muted dark:text-gray-300 mb-6">Follow our daily impact stories and updates.</p>
                <div className="flex gap-4">
                    <a className="w-12 h-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center text-text-main dark:text-white hover:text-primary hover:shadow-md transition-all" href="https://x.com/ACEFngo" target="_blank" rel="noopener noreferrer">
                        <svg aria-hidden="true" className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></svg>
                    </a>
                    <a className="w-12 h-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center text-text-main dark:text-white hover:text-primary hover:shadow-md transition-all" href="https://www.linkedin.com/company/acef-africa-climate-and-environment-foundation/" target="_blank" rel="noopener noreferrer">
                        <svg aria-hidden="true" className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path></svg>
                    </a>
                    <a className="w-12 h-12 rounded-full bg-white dark:bg-gray-700 flex items-center justify-center text-text-main dark:text-white hover:text-primary hover:shadow-md transition-all" href="https://www.instagram.com/acefngo" target="_blank" rel="noopener noreferrer">
                        <svg aria-hidden="true" className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
                    </a>
                </div>
            </div>

            {/* Static Map */}
            <div className="rounded-xl overflow-hidden h-[240px] relative w-full bg-gray-200 dark:bg-gray-800">
                <img
                    className="w-full h-full object-cover opacity-80"
                    alt="Map showing African continent with highlighted regions"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDAwP2XgWHJ21yEyFA2FZwhlIq-nAoHhK-TOaAzu4fLnHzfFpDEQrJmpomubxzNBDz7edM1TB3L9mW-meDzsFXQ91RyX5-YpPTxzM63d785RVhERt0mUcpEL-DI8uwppw58a7xIsWG-j2EZfRaHtZuschtnsjWgtEC4fnSQp4n_Gm-jSOgRLeel-8hm3INLuCx_qEuT6TPYKyDdzTASZAd1pNVvkdzsCdZPjmDx7xhlclKuGL8-KKmwDhq31XcT1fdzeio5SQ7avQtF"
                />
                <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                    <button className="bg-white dark:bg-gray-700 text-xs font-bold px-3 py-2 rounded-lg shadow-lg text-text-main dark:text-white flex items-center gap-1 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
                        <span className="material-symbols-outlined text-primary text-base">map</span>
                        View Interactive Map
                    </button>
                </div>
            </div>
        </div>
    );
}
