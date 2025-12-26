import { GetInvolvedHero } from "@/components/sections/get-involved/GetInvolvedHero";
import { GetInvolvedForm } from "@/components/sections/get-involved/GetInvolvedForm";
import { GetInvolvedSidebar } from "@/components/sections/get-involved/GetInvolvedSidebar";
import { GetInvolvedAmbassador } from "@/components/sections/get-involved/GetInvolvedAmbassador";

export default function GetInvolvedPage() {
    return (
        <main className="flex flex-col w-full min-h-screen bg-[#F6F8F7] dark:bg-black transition-colors">
            <GetInvolvedHero />

            {/* Main Content Grid */}
            <div className="px-6 lg:px-40 py-20">
                <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-7 xl:col-span-8">
                        <GetInvolvedForm />
                    </div>
                    {/* Sidebar */}
                    <div className="lg:col-span-5 xl:col-span-4 h-full">
                        <GetInvolvedSidebar />
                    </div>
                </div>
            </div>

            <GetInvolvedAmbassador />
        </main>
    );
}
