export function TeamSection() {
    const team = [
        {
            name: "Sarah Mbeki",
            role: "Director of Programs",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuATtqhh6N4RN1fzMrV4v204HLCBfdiASry15zVDg8RykMdu87wtUp3V3HdVoduBNPsn6ps5a1t-cdrLQIEqsdix5ucyQ3WvrfDG9dsIlC2fCcyOy9wP3MYHMqBNP4lI2LuqE0rrl9dxZRDIyQh4QTwL5xOSX12QU_XvAzRYousOfD0QPK4WA1j_Kby6UOFi0cJDwSjYfccJOGiWtzro8oypChC0jm7VOCCKWiMBv3-PcJEvDigoCuyD0hCvIBWyNFQQZFDYQFg9Mqa8"
        },
        {
            name: "David Osei",
            role: "Chief Financial Officer",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJ_llZ2bd3FCUTA1owvbyMBwtrqgbEY4JVUEXh6eXYrBe30Ht5RB8fPhdS4zZje8XpKaSBYjeUbPGE_KXakx74C1Zst4RHANgF__SPZQhBj2evFmyy4DqsalSxQ66rJcMXOp5vqb_mzm3HD3VcqioOIP32Si6dziamwxqAufsXLpsX1h0YR8ljrX2anPrIzp8WqCeufcZuH8IIha0X6tdurSmlwtE__OOO74HoHAUWUUzZQlo5MZ5w-3Gv7c-Lw1fNQoJEo4UxTW3a"
        },
        {
            name: "Grace Nala",
            role: "Head of Partnerships",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrK24ZK4yaC4QLyJvp5j54Ov62rJ_QtM0UwCcx-HehVnmnM6RMDSD8v0BMbBxF9md1HCGoXH5m21XZEfKGpqiPMvXXGTNzt8RCW71t3Z0pAMZeNaDL1fcGtkFootU5xHAMZRqnHqmhzuf-87R7mXwqT-THNHw3wZri92mgS-vTp8nnqH5zIHWjMaxslFwTQ2eI2vacBScrg1AHWmuWiBFjgpztTQGaFFEASwAEY1gbW2ETvxPDRqe4fkUCkFRasfrxvOlzC6OLAGJu"
        },
        {
            name: "James Obi",
            role: "Community Liaison",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJKKCdcmUJ9sN7X27SYh0uipFIyOfpYm1DHGzfaIMyITl3npeIrV1r21hPbv2N4z0WviDMJ5MgK1Fq1SLXOC1SZCAzkEmIVJHz_wk-OEn0K3r7Io4zfH9UGJS_6-W4BE2yMMPjqHdA-WIo-C4QgWncnbfsCYH6yo9dTI4SBDWRwdRTT58B6xMd-RvOduRyBZGt6t3UmJ79d13Es1fHtH77mT3BfDq-8mCqq1Q_-fZezqpxhCpY2KyVKg5gVNy-uxJgQCuiUCYmPuSz"
        }
    ];

    return (
        <section className="w-full flex justify-center px-4 py-20 bg-white">
            <div className="max-w-[1200px] w-full">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-3xl font-bold text-text-main mb-4">Meet Our Leadership</h2>
                        <p className="text-text-muted">A diverse team of experts committed to Africa's environmental future.</p>
                    </div>
                    <a className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all" href="#">
                        View Full Team <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {team.map((member, index) => (
                        <div key={index} className="group flex flex-col gap-3">
                            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 relative">
                                <img
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    alt={`Profile photo of ${member.name}, ${member.role}`}
                                    src={member.img}
                                />
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                                    <div className="flex justify-end text-white">
                                        <span className="material-symbols-outlined cursor-pointer hover:text-primary">link</span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-text-main text-lg">{member.name}</h3>
                                <p className="text-sm text-text-muted">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
