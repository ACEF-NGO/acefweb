import { AboutHero } from "@/components/sections/about/AboutHero";
import { AboutIntro } from "@/components/sections/about/AboutIntro";
import { MissionVision } from "@/components/sections/about/MissionVision";
import { CoreValues } from "@/components/sections/about/CoreValues";
import { FounderMessage } from "@/components/sections/about/FounderMessage";
import { HistoryTimeline } from "@/components/sections/about/HistoryTimeline";
import { Accreditations } from "@/components/sections/about/Accreditations";
import { TeamSection } from "@/components/sections/about/TeamSection";

export default function AboutUs() {
    return (
        <main className="flex flex-col items-center w-full bg-[#F6F8F7] dark:bg-black">
            <AboutHero />
            <AboutIntro />
            <MissionVision />
            <CoreValues />
            <FounderMessage />
            <HistoryTimeline />
            <Accreditations />
            <TeamSection />
        </main>
    );
}
