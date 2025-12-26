import { NewsHero } from "@/components/sections/news/NewsHero";
import { NewsToolbar } from "@/components/sections/news/NewsToolbar";
import { NewsGrid } from "@/components/sections/news/NewsGrid";
import { FeaturedResearch } from "@/components/sections/news/FeaturedResearch";
import { NewsletterSignup } from "@/components/sections/news/NewsletterSignup";

export default function NewsPage() {
    return (
        <main className="flex flex-col items-center w-full bg-[#F6F8F7] dark:bg-black">
            <NewsHero />
            <NewsToolbar />
            <NewsGrid />
            <FeaturedResearch />
            <NewsletterSignup />
        </main>
    );
}
