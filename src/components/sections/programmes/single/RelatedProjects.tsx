export function RelatedProjects() {
    const projects = [
        {
            title: "Green Belt Restoration",
            tag: "Reforestation",
            location: "Kenya",
            status: "Active",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAOtJns3d6dk8I4y0tPWrlzmHMchVn7BNVDx3hPgqJ5s0RsJaVBDLTT7Kg_B4WQXspiS6U0nz643dgo94baVAsevULORgA_0X7JD9B7H5Eyh759tM-CAr3N-x5IDfiWooBxF0T9ZVXIqRVV-7c-LZc6dQJ08JOVyrz6FAO9ah80k-wnrrLROcAuB7ShUduXSHKADPr70v6KJnOlVcedl2zsi-1krAwtl_-PDkzcgv43dw2OoaJfRhCbxT1146jE6jVn8fGciEzqiEw_"
        },
        {
            title: "Rural Solar Electrification",
            tag: "Energy",
            location: "Tanzania",
            status: "Active",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuGiK64GN15q06xAFP-gyzlOmruOT_I8HRee-__4h8TFaF_6SY2-_8Kfs1AD-nAS8Exm4ozj77vMynSPchDuUbdQFkM0wAIz9uiLyxv_gk8lyYU0swCG9qx3n0umJDql4-KwyCx_sBYtJgkxkb2chxPcawdne4oaK9y2FRDiTnLQzzKZjk_7VlSKhpzRM7F5NpnnQPQjVJ5zcdqzXUhQ3U68bOIRJsR21iSzh6ft40oz9wAMzB7PC1mCP4pXCt9rbjW6dHSvat7aDD"
        },
        {
            title: "Agri-Tech Youth Hub",
            tag: "Youth",
            location: "Uganda",
            status: "Completed",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQCijpyISsUd6twCHURLxy36VD541S7fD4sYZsqa3XRJaTjHpoWKlv3MzAqkyxzWI0M9-CsqMprkgeuGmhAM5I7KBhVRHQfy4FBcTcyZR70-1kt_mRIMWZknHsqrXWF-YusEu9KpmkvYUAQkYAwuIkcHo21OPHL8dgQTzGn2XJtVQM9DYRSGxq_aO6s2fmEH3OqBEuHYsEHQ9wVrDQVLio-BZFkYgUXpsoMZS2t_6VoXxdzdCEWdC7LvVOQe4kn67-jJB6zNLMoDF9"
        }
    ];

    return (
        <section className="scroll-mt-24" id="projects">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-text-main text-2xl lg:text-3xl font-bold tracking-tight">Related Projects</h2>
                <a className="hidden sm:inline-block text-sm font-bold text-text-muted hover:text-primary" href="#">View all projects</a>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <div key={index} className="bg-white rounded-xl overflow-hidden border border-[#f0f4f2] hover:shadow-lg transition-all group flex flex-col h-full">
                        <div className="relative h-48 overflow-hidden">
                            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-text-main z-10">
                                {project.tag}
                            </div>
                            <img
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                src={project.image}
                            />
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                            <h3 className="text-lg font-bold text-text-main mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                            <p className="text-sm text-text-muted mb-4 line-clamp-2">Description placeholder...</p>
                            <div className="mt-auto pt-4 border-t border-[#f0f4f2] flex justify-between items-center">
                                <span className="text-xs font-medium text-gray-500">{project.location}</span>
                                <span className={`font-bold text-sm ${project.status === 'Completed' ? 'text-gray-400' : 'text-primary'}`}>
                                    {project.status}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-6 sm:hidden text-center">
                <a className="inline-block text-sm font-bold text-text-muted hover:text-primary" href="#">View all projects</a>
            </div>
        </section>
    );
}
