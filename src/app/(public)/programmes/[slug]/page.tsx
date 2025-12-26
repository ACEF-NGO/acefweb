import { ProgrammeHero } from "@/components/sections/programmes/single/ProgrammeHero";
import { ProgrammeStats } from "@/components/sections/programmes/single/ProgrammeStats";
import { ProgrammeOverview } from "@/components/sections/programmes/single/ProgrammeOverview";
import { FocusAreas } from "@/components/sections/programmes/single/FocusAreas";
import { ImpactStories } from "@/components/sections/programmes/single/ImpactStories";
import { RelatedProjects } from "@/components/sections/programmes/single/RelatedProjects";
import { ProgrammeSidebar } from "@/components/sections/programmes/single/ProgrammeSidebar";
import { ProgrammeCTA } from "@/components/sections/programmes/single/ProgrammeCTA";

export default function SingleProgrammePage() {
    return (
        <main className="flex flex-col items-center w-full">
            <ProgrammeHero />
            <ProgrammeStats />

            {/* Main Content Layout */}
            <div className="flex justify-center w-full py-12 lg:py-20">
                <div className="w-full max-w-[1280px] px-5 lg:px-10 flex flex-col lg:flex-row gap-12">
                    {/* Left Column: Content */}
                    <div className="flex-1 flex flex-col gap-16">
                        <ProgrammeOverview />
                        <FocusAreas />
                        <ImpactStories />
                        <RelatedProjects />
                    </div>

                    {/* Right Column: Sticky Sidebar */}
                    <ProgrammeSidebar />
                </div>
            </div>

            <ProgrammeCTA />
        </main>
    );
}
