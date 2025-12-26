export function NewsletterSignup() {
    return (
        <section className="w-full max-w-3xl px-4 md:px-10 py-20 text-center mx-auto">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 md:p-12 shadow-sm border border-slate-100 dark:border-slate-700 relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>

                <span className="material-symbols-outlined text-primary text-5xl mb-4">mail</span>
                <h2 className="text-2xl md:text-3xl font-bold text-text-main dark:text-white mb-3">Stay Informed</h2>
                <p className="text-slate-600 dark:text-slate-300 mb-8 max-w-md mx-auto">
                    Join 15,000+ subscribers. Get the latest insights, stories, and research delivered directly to your inbox.
                </p>

                <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                    <input
                        className="flex-1 bg-background-light dark:bg-slate-900 border-none rounded-lg px-4 py-3 text-text-main dark:text-white focus:ring-2 focus:ring-primary outline-none"
                        placeholder="Enter your email address"
                        type="email"
                    />
                    <button className="bg-primary hover:bg-[#0fd660] text-text-main font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap" type="button">
                        Subscribe
                    </button>
                </form>

                <p className="text-xs text-slate-400 mt-4">We respect your privacy. Unsubscribe at any time.</p>
            </div>
        </section>
    );
}
