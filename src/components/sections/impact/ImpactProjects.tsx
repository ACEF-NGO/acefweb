export function ImpactProjects() {
    const projects = [
        {
            title: "Sahara Green Wall Initiative",
            category: "Reforestation",
            location: "Nigeria",
            year: "2021",
            status: "Ongoing",
            desc: "Combating desertification by planting a belt of trees across the Sahel region to restore degraded land.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFl5RB6gM62jYC8wL4FyKZtufVRN-C3m9tbXvee4Oy8cKFUQoY_6WaM3YJpZU5jd_w_dV7bMDEghm2OEbDTdyWc78I8G-8vgPP1MQfD66zUDlZN2VK3cE4db4FRQKNQr2lLn_5eCBAw3vX0Q2qkW001-rzPyxAItJEZi9qaX1q6AtV6ecptIqrHhC1tQiEsts_Jo3mVS3xw5sWpqi4bYEgm95uUSX-7A36m8WOCw8SPBupq0PvIzsAHSSOujop-HF--AkjslN6Q85W"
        },
        {
            title: "Rural Solar Microgrids",
            category: "Energy",
            location: "Kenya",
            year: "2022",
            status: "Ongoing",
            desc: "Providing clean, reliable electricity to off-grid communities through community-owned solar solutions.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuClLbchciYGlQFz9FCS_ehh0LU-RzW6PAj-VHEumB6Sxs0V9VbKm9r3e3wIAuL0Wjjhaf9MivkQBGqMVnAGkBPNRWrrF9AbE4JT6DOl4sPMaAOe8LCZcc11EGKVwWLZsadoMNVR8tF5nb0Qh3ebdcik6VcASsx_mIHIuJlk7V_HWQszznORXDwfnXzl9UxJp5hkSVaQKC9nMli_ElMbmPM04sLYMyGQXGoEiMSTnUnI8bsATkzOSptJgsr2fZJhgf_61exKotqxpcax"
        },
        {
            title: "Clean Water Access",
            category: "Water",
            location: "Ghana",
            year: "2023",
            status: "Scaling",
            desc: "Installing boreholes and filtration systems to ensure safe drinking water for rural schools.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8C9pz0hR3HmB0HE4n-ohxU6OH7Ge540Arir6WDbbo4qwiRI7S5BWMUwI2DHq8I3MZVw5Ekw5omG75l3J2G_I19Fq7LYYsSK6wBWxsy8xbgGL_K2KMp0F_-UHksKXIIgfMXxV0eAE76VdSeX-6FX0CR983Dr6ulEuAOOkYnlxDueftdwKnac7PiUIy0IW6OIU1dpBFAL_Gn3OZNDHhvOhCzd85frV2N2NZNy7s-TC2O4pWv9_c05d9G8RDLIkrVdqfdIE_47-pefdn"
        }
    ];

    return (
        <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-background-light" id="projects">
            <div className="max-w-[1280px] mx-auto">
                <div className="flex flex-col gap-8">
                    {/* Header & Filter Bar */}
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <h2 className="text-3xl font-bold text-text-main">Active Projects</h2>
                        {/* Filters */}
                        <div className="flex flex-wrap items-center gap-3 p-1.5 bg-white border border-[#dbe6e0] rounded-lg shadow-sm">
                            <div className="relative">
                                <select className="appearance-none bg-transparent pl-4 pr-10 py-2 text-sm font-medium text-text-main focus:outline-none cursor-pointer">
                                    <option>All Categories</option>
                                    <option>Reforestation</option>
                                    <option>Water Security</option>
                                    <option>Renewable Energy</option>
                                </select>
                                <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-lg pointer-events-none">expand_more</span>
                            </div>
                            <div className="w-px h-6 bg-gray-200"></div>
                            <div className="relative">
                                <select className="appearance-none bg-transparent pl-4 pr-10 py-2 text-sm font-medium text-text-main focus:outline-none cursor-pointer">
                                    <option>All Countries</option>
                                    <option>Kenya</option>
                                    <option>Nigeria</option>
                                    <option>Ghana</option>
                                </select>
                                <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 text-lg pointer-events-none">expand_more</span>
                            </div>
                            <div className="w-px h-6 bg-gray-200"></div>
                            <div className="relative flex items-center">
                                <span className="material-symbols-outlined absolute left-3 text-gray-400 text-lg">search</span>
                                <input className="bg-transparent pl-10 pr-4 py-2 text-sm text-text-main placeholder-gray-400 focus:outline-none w-48" placeholder="Search projects..." type="text" />
                            </div>
                        </div>
                    </div>
                    {/* Project Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, index) => (
                            <div key={index} className="group bg-white border border-[#dbe6e0] rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">
                                <div className="relative h-48 w-full overflow-hidden">
                                    <img alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={project.image} />
                                    <div className="absolute top-3 left-3">
                                        <span className="px-2.5 py-1 rounded bg-white/90 backdrop-blur text-xs font-bold text-text-main uppercase tracking-wide">{project.category}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col flex-1 p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-medium text-gray-500">{project.location} • Started {project.year}</span>
                                        <span className="text-xs font-bold text-primary">{project.status}</span>
                                    </div>
                                    <h3 className="text-xl font-bold text-text-main mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                                    <p className="text-text-muted text-sm mb-6 flex-1">{project.desc}</p>
                                    <button className="w-full py-2.5 rounded-lg border border-[#dbe6e0] text-text-main font-bold text-sm hover:bg-primary hover:border-primary transition-all">
                                        View Project Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Pagination / Load More */}
                    <div className="flex justify-center mt-8">
                        <button className="flex items-center gap-2 text-sm font-bold text-text-main hover:text-primary transition-colors">
                            Load more projects
                            <span className="material-symbols-outlined text-lg">arrow_downward</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
