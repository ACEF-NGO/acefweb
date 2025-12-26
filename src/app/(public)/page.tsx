import { HeroSection } from "@/components/sections/home/HeroSection";
import { WhoWeAreSection } from "@/components/sections/home/WhoWeAreSection";
import { ProgrammesSection } from "@/components/sections/home/ProgrammesSection";
import { ProjectsSection } from "@/components/sections/home/ProjectsSection";
import { ImpactSection } from "@/components/sections/home/ImpactSection";
import { NewsSection } from "@/components/sections/home/NewsSection";
import { PartnersSection } from "@/components/sections/home/PartnersSection";

export default function Home() {
    return (
        <main className="bg-[#F6F8F7] dark:bg-black">
            <HeroSection />
            <WhoWeAreSection />
            <ProgrammesSection />
            <ProjectsSection />
            <ImpactSection />
            <NewsSection />
            <PartnersSection />
        </main>
    );
}
