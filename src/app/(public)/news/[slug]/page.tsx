import { ArticleHeader } from "@/components/sections/news/single/ArticleHeader";
import { ArticleContent } from "@/components/sections/news/single/ArticleContent";
import { RelatedArticles } from "@/components/sections/news/single/RelatedArticles";

export default function SingleArticlePage() {
    return (
        <main className="flex flex-col w-full bg-background-light dark:bg-background-dark min-h-screen">
            <ArticleHeader />
            <ArticleContent />
            <RelatedArticles />
        </main>
    );
}
