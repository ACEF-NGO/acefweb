import { ProgrammesHero } from "@/components/sections/programmes/ProgrammesHero";
import { ProgrammesStats } from "@/components/sections/programmes/ProgrammesStats";
import { ProgrammesFilter } from "@/components/sections/programmes/ProgrammesFilter";
import { ProgrammesGrid } from "@/components/sections/programmes/ProgrammesGrid";

export default function ProgrammesPage() {
    return (
        <main className="flex flex-col items-center w-full pb-16 bg-[#F6F8F7] dark:bg-black">
            <ProgrammesHero />
            <ProgrammesStats />
            <ProgrammesFilter />
            <ProgrammesGrid />
        </main>
    );
}
