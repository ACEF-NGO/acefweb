import { ProjectsHero } from "@/components/sections/projects/ProjectsHero";
import { ProjectsFilter } from "@/components/sections/projects/ProjectsFilter";
import { ProjectsGrid } from "@/components/sections/projects/ProjectsGrid";

export default function ProjectsPage() {
    return (
        <main className="flex flex-col min-h-screen bg-[#F6F8F7] dark:bg-black">
            <ProjectsHero />
            <section className="py-12 md:py-16 w-full max-w-[1280px] mx-auto px-4 md:px-10">
                <ProjectsFilter />
                <ProjectsGrid />
            </section>
        </main>
    );
}
