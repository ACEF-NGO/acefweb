import { DonateHero } from "@/components/sections/donate/DonateHero";
import { DonateForm } from "@/components/sections/donate/DonateForm";
import { FundsInAction } from "@/components/sections/donate/FundsInAction";

export default function DonatePage() {
    return (
        <main className="flex flex-col w-full min-h-screen bg-[#F6F8F7] dark:bg-black">
            <div className="px-4 md:px-10 flex flex-1 justify-center py-10">
                <div className="flex flex-col max-w-[1280px] flex-1">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                        {/* Left Column: Content & Context */}
                        <div className="lg:col-span-7">
                            <DonateHero />
                        </div>

                        {/* Right Column: Donation Card */}
                        <div className="lg:col-span-5 relative">
                            {/* Background Pattern/Image Hint */}
                            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10 opacity-60"></div>
                            <DonateForm />
                        </div>
                    </div>

                    <FundsInAction />
                </div>
            </div>
        </main>
    );
}
