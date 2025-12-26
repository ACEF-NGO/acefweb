import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { ContactSidebar } from "@/components/sections/contact/ContactSidebar";

export default function ContactPage() {
    return (
        <main className="flex flex-col items-center w-full bg-[#F6F8F7] dark:bg-black">
            <ContactHero />

            {/* Two Column Layout Container */}
            <div className="w-full max-w-[1280px] px-4 md:px-10 py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Left Column: Contact Form */}
                <div className="lg:col-span-7">
                    <ContactForm />
                </div>

                {/* Right Column: Sidebar Info */}
                <div className="lg:col-span-5">
                    <ContactSidebar />
                </div>
            </div>
        </main>
    );
}
