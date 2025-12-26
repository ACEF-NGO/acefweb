import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ProjectsSection() {
    const projects = [
        {
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxEScuxpmvupBZXA-n4ZetO6fS0biHgvHSFOpdw6iTxa-SbmK26nfGHruMLHWY28s0FmzuzlFmbFfLkM96h5xbTrCR_16H7bj8eY9rgfcMDu4Fn3clwSP37QrFxVnyiU9FfUffqBfG4bIcU5tq44z3xWHGfw5dhx4xCqqaAsZ5v-OBGV_NFrVJUfWKuS4eq9k7R_j2wskhVySzXE1K27dXojjTlXVSRxnchRQY04vWFnBdc6I7D4QKoHQn6ABrKBo3y1xV2X2uK4Jt",
            location: "Kenya",
            title: "Urban Greening in Nairobi",
            desc: "Creating micro-parks and vertical gardens to reduce urban heat islands and improve air quality in dense settlements."
        },
        {
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBo2rb6COns9eiaxHm81wTTuyAdI1sk86LX9wnpcTDrNYlG0doICgGt8zsEtFKQ5HFXlp3MshfqREc_3vJ1fd0YGMrrYWKZBJC2zFf97J9Py0Ixgekp0zXNd0B0H5bUVAl-fHDTZzkXtLKc3vVdIe7Y9e_M5-8NmUdgjQijFrPOfXo5rsr6qlfPdGiO9LjyLHComYY-nP8WpSKPzDN0O7yvI-rYCMILQvs8cFU94qJQ4tR4MpWWiG2dGW9lUt0PglgK6akqllk4YXq-",
            location: "Senegal",
            title: "Building Resilience in the Sahel",
            desc: "Implementing the Great Green Wall initiative locally to stop desert encroachment and reclaim arable land."
        },
        {
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdgldzYqyxPYWaLjrbEaIV9buw72VRsNh8BpLI_tPkwB70EXfP-Opz7TQ1GCkNBwnYJrlZSOeI-PEZKo4tV5ai5sRVWnA28z9GsLw1jXzlKDXeCC-yIBGnVvC4DW2S5vvzE0OCBcbVrtr72Y-W9RNGMfThmcn0AAL38jMHSkH7XyjuG83fGv5jWn6I-T84n3RjfKiTrDx0BZ9B1Usa3aXnyOj6j47e3nA_NrreXCogGsOxqhsFN-fGJ5zWqbrgEWbvejnP5AaxSnKl",
            location: "Mozambique",
            title: "Mangrove Restoration",
            desc: "Protecting coastlines from storm surges while revitalizing local fisheries through mangrove planting."
        }
    ];

    return (
        <section className="py-20 px-4 md:px-10 bg-white dark:bg-background-dark">
            <div className="max-w-[1280px] mx-auto">
                <ScrollReveal>
                    <h2 className="text-3xl font-bold leading-tight tracking-tight mb-10 text-center text-text-main dark:text-white">Featured Projects</h2>
                </ScrollReveal>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <ScrollReveal key={index} delay={index * 0.2}>
                            <div className="flex flex-col gap-4 group cursor-pointer">
                                <div className="w-full h-60 rounded-xl overflow-hidden">
                                    <img
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        src={project.img}
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
                                        <span className="material-symbols-outlined text-base">location_on</span>
                                        {project.location}
                                    </div>
                                    <h3 className="text-xl font-bold text-text-main dark:text-white group-hover:text-primary transition-colors">{project.title}</h3>
                                    <p className="text-text-muted dark:text-gray-400 line-clamp-2">{project.desc}</p>
                                    <span className="font-bold text-sm underline mt-2 decoration-primary decoration-2 underline-offset-4">View Project</span>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
