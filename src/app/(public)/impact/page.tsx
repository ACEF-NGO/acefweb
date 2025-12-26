import { ImpactHero } from "@/components/sections/impact/ImpactHero";
import { ImpactStats } from "@/components/sections/impact/ImpactStats";
import { ImpactMap } from "@/components/sections/impact/ImpactMap";
import { ImpactProjects } from "@/components/sections/impact/ImpactProjects";
import { ImpactCTA } from "@/components/sections/impact/ImpactCTA";

export default function ImpactPage() {
    return (
        <main className="flex flex-col items-center w-full min-h-screen bg-[#F6F8F7] dark:bg-black">
            <ImpactHero />
            <ImpactStats />
            <ImpactMap />
            <ImpactProjects />
            <ImpactCTA />
        </main>
    );
}
