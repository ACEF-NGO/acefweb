export function ArticleHeader() {
    return (
        <div className="w-full max-w-[960px] px-4 sm:px-6 md:px-8 pt-8 md:pt-12 mx-auto">
            {/* Breadcrumbs */}
            <nav className="flex flex-wrap gap-2 mb-6 text-sm">
                <a className="text-text-muted hover:text-primary font-medium hover:underline" href="#">Home</a>
                <span className="text-text-muted font-medium">/</span>
                <a className="text-text-muted hover:text-primary font-medium hover:underline" href="#">Blog</a>
                <span className="text-text-muted font-medium">/</span>
                <span className="text-text-main dark:text-white font-medium">Environment Strategy</span>
            </nav>

            {/* Title & Metadata */}
            <div className="flex flex-col gap-4 mb-8">
                {/* Chip */}
                <div className="flex">
                    <span className="inline-flex items-center justify-center h-7 px-3 rounded-full bg-[#e3fcee] text-[#0a7a38] dark:bg-[#0a7a38] dark:text-[#e3fcee] text-xs font-bold uppercase tracking-wide">
                        Environment Strategy
                    </span>
                </div>

                <h1 className="text-3xl md:text-5xl font-black leading-[1.1] tracking-[-0.033em] text-text-main dark:text-white">
                    Reforestation Efforts in the Sahel: A 2024 Progress Report
                </h1>

                <div className="flex items-center gap-3 text-text-muted dark:text-[#a0b8aa] text-sm md:text-base mt-2">
                    <div className="flex items-center gap-2">
                        <div
                            className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden bg-cover bg-center"
                            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCXRXihms_emDczBkpp-gitmWKpWYHHCivNE0RE00eq6V5r_BMilUaHtDErFemBbXdM1lHzUH0LRBUbDBvO2R5DO7pIgJ0qUI6eE2iT992Y38Nmf7fVIk9Isc5cb08HT8TXyLEN5YrQX2Pz28CCw2L3YIalJjEma2n7YMOTmLICEOCKfqdty5TbthUfHy7hgEiTPR31fPFltPVoOOhWn_-JuyZBsWt1WVj8knZ21O1t-T9o9PLQEs9EzIB1G9pJzHtfGuFwy_ze6tXo")' }}
                        ></div>
                        <span className="font-medium text-text-main dark:text-white">Dr. Amina K.</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-text-muted"></span>
                    <span>October 14, 2024</span>
                    <span className="w-1 h-1 rounded-full bg-text-muted"></span>
                    <span>5 min read</span>
                </div>
            </div>

            {/* Hero Image */}
            <div className="w-full aspect-[2/1] md:aspect-[2.4/1] rounded-xl overflow-hidden mb-12 bg-gray-100 dark:bg-gray-800">
                <img
                    className="w-full h-full object-cover"
                    alt="Aerial view of green trees planted in dry arid land"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjIIHB20sv_fvPfDlZAwwvGayTFzpusnM5YIbNTtfdgjiV-nGXKkU9uCZrz6-p3M3hQbllkIsZcFi_2CbphwObCpjX023Uy7ld7HLBlbzVpWVpSqquPQB1SmYDYwufk5yy6AJgGNWr-bUji7XEcIBzz6uiUZCMjUBFKB_jtGpUp0zJpr_x45cFGPAavexKMnX7BNLwrOBfbFlPqH_MXSRyHTy8D-DUCHIbvTAio-d9gJdartCgtB0VI61fbTLazWVxDKKLHYqv-WX9"
                />
            </div>
        </div>
    );
}
