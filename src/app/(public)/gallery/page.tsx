import { GalleryHeader } from "@/components/sections/gallery/GalleryHeader";
import { GalleryFilters } from "@/components/sections/gallery/GalleryFilters";
import { GalleryGrid } from "@/components/sections/gallery/GalleryGrid";

export default function GalleryPage() {
    return (
        <main className="flex flex-col items-center w-full bg-[#F6F8F7] dark:bg-black min-h-screen">
            <div className="w-full flex flex-col items-center">
                <GalleryHeader />
                <div className="w-full max-w-[1280px] px-4 md:px-10">
                    <GalleryFilters />
                </div>
                <GalleryGrid />
            </div>
        </main>
    );
}
