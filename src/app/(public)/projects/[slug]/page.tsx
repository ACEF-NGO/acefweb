import { SingleProjectHero } from "@/components/sections/projects/single/SingleProjectHero";
import { ProjectStats } from "@/components/sections/projects/single/ProjectStats";
import { ProjectContent } from "@/components/sections/projects/single/ProjectContent";
import { ProjectSidebar } from "@/components/sections/projects/single/ProjectSidebar";
import { RelatedProjects } from "@/components/sections/projects/single/RelatedProjects";

export default function SingleProjectPage() {
    return (
        <main className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
            <SingleProjectHero />
            <ProjectStats />

            <section className="py-12 md:py-16 w-full max-w-[1280px] mx-auto px-4 md:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Main Content Area */}
                    <ProjectContent />

                    {/* Sidebar Area */}
                    <ProjectSidebar />
                </div>
            </section>

            <RelatedProjects />
        </main>
    );
}
