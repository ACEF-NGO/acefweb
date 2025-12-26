export function ContactHero() {
    return (
        <div className="w-full max-w-[1440px] px-4 md:px-10 py-5">
            <div
                className="flex min-h-[400px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-8 md:p-12 relative overflow-hidden"
                style={{
                    backgroundImage: `linear-gradient(rgba(16, 34, 24, 0.7) 0%, rgba(16, 34, 24, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAUWc1kZUO4nwvwKKTNMKrVDbS93DAMlr5imVg-UXskJ7w6IFq0D23iLxdOENhAujy4dfCuFTkCOyn3O6MSQOGkRKhjanqMlJQzA3oHzc97mZOG--yGzMClInVW4v1aYcaMcN1a3XTtaGQKhyRiW9fSs2VzTJW5w0CKFrJyEJB_jWeNpu9WUiaEzy6_HHSlMIp8PaMO4TlFA9jdyJ2-dDhJDtNdCHeoFlLO97zYq7Ke5vNvrPv8OtFVt7XIyGw2Twjdh7_Sa5QPiMNY")`
                }}
            >
                <div className="flex flex-col gap-3 text-center z-10 max-w-2xl">
                    <h1 className="text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                        Get in Touch
                    </h1>
                    <p className="text-gray-200 text-base md:text-lg font-normal leading-relaxed">
                        Whether you are looking to partner, donate, or learn more about our climate impact across Africa, our team is ready to connect with you.
                    </p>
                </div>
            </div>
        </div>
    );
}
