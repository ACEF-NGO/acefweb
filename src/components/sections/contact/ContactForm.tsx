export function ContactForm() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h2 className="text-text-main dark:text-white tracking-tight text-[32px] font-bold leading-tight pb-2">Send us a Message</h2>
                <p className="text-text-muted dark:text-gray-400">Use the form below to route your inquiry to the right department.</p>
            </div>

            <form className="flex flex-col gap-6 rounded-xl p-0">
                {/* Dropdown */}
                <label className="flex flex-col flex-1">
                    <p className="text-text-main dark:text-gray-200 text-sm font-semibold leading-normal pb-2">I am interested in...</p>
                    <div className="relative">
                        <select defaultValue="" className="form-select flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-main dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-[#dbe6e0] dark:border-gray-700 bg-white dark:bg-gray-800 h-14 pl-4 pr-10 text-base font-normal leading-normal appearance-none">
                            <option disabled value="">Select a topic (e.g. Partnership, Media, General)</option>
                            <option value="partnership">Corporate Partnership</option>
                            <option value="programs">Programs & Impact</option>
                            <option value="media">Media & Press</option>
                            <option value="donation">Donations & Grants</option>
                            <option value="general">General Inquiry</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted dark:text-gray-400">
                            <span className="material-symbols-outlined">expand_more</span>
                        </div>
                    </div>
                </label>

                {/* Name & Email Row */}
                <div className="flex flex-col md:flex-row gap-6">
                    <label className="flex flex-col flex-1">
                        <p className="text-text-main dark:text-gray-200 text-sm font-semibold leading-normal pb-2">Full Name</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-main dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-[#dbe6e0] dark:border-gray-700 bg-white dark:bg-gray-800 h-14 placeholder:text-text-muted/60 dark:placeholder:text-gray-500 p-4 text-base font-normal leading-normal" placeholder="Jane Doe" type="text" />
                    </label>
                    <label className="flex flex-col flex-1">
                        <p className="text-text-main dark:text-gray-200 text-sm font-semibold leading-normal pb-2">Email Address</p>
                        <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-main dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-[#dbe6e0] dark:border-gray-700 bg-white dark:bg-gray-800 h-14 placeholder:text-text-muted/60 dark:placeholder:text-gray-500 p-4 text-base font-normal leading-normal" placeholder="jane@example.com" type="email" />
                    </label>
                </div>

                {/* Organization */}
                <label className="flex flex-col flex-1">
                    <p className="text-text-main dark:text-gray-200 text-sm font-semibold leading-normal pb-2">Organization (Optional)</p>
                    <input className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-main dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-[#dbe6e0] dark:border-gray-700 bg-white dark:bg-gray-800 h-14 placeholder:text-text-muted/60 dark:placeholder:text-gray-500 p-4 text-base font-normal leading-normal" placeholder="Company or NGO Name" type="text" />
                </label>

                {/* Message */}
                <label className="flex flex-col flex-1">
                    <p className="text-text-main dark:text-gray-200 text-sm font-semibold leading-normal pb-2">Message</p>
                    <textarea className="form-textarea flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-main dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary border border-[#dbe6e0] dark:border-gray-700 bg-white dark:bg-gray-800 placeholder:text-text-muted/60 dark:placeholder:text-gray-500 p-4 text-base font-normal leading-normal" placeholder="How can we help you create impact?" rows={5}></textarea>
                </label>

                {/* Submit Button */}
                <div className="pt-2">
                    <button className="flex w-full md:w-auto min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary hover:bg-primary/90 transition-all text-text-main text-base font-bold leading-normal tracking-[0.015em] shadow-sm" type="button">
                        Send Message
                    </button>
                    <p className="mt-4 text-xs text-text-muted dark:text-gray-400">
                        By submitting this form, you agree to our <a className="underline hover:text-primary" href="#">Privacy Policy</a>. We respect your data.
                    </p>
                </div>
            </form>
        </div>
    );
}
