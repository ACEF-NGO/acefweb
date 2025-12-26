export function GetInvolvedAmbassador() {
    return (
        <div className="bg-white border-t border-[#dbe6e0] py-16 px-6 lg:px-40">
            <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="flex flex-col gap-4 max-w-lg">
                    <h2 className="text-3xl font-bold text-text-main">Make an impact from anywhere</h2>
                    <p className="text-text-muted">
                        Can't join us on the ground? You can still drive change. Become a digital ambassador and help spread awareness about climate resilience.
                    </p>
                    <div className="flex gap-4 mt-2">
                        <a className="text-primary font-bold hover:underline flex items-center gap-1" href="#">
                            Download Media Kit
                            <span className="material-symbols-outlined text-[18px]">download</span>
                        </a>
                        <a className="text-primary font-bold hover:underline flex items-center gap-1" href="#">
                            Share on Twitter
                            <span className="material-symbols-outlined text-[18px]">share</span>
                        </a>
                    </div>
                </div>
                <div className="flex gap-4">
                    <div className="w-32 h-32 rounded-lg overflow-hidden relative rotate-[-6deg] border-4 border-white shadow-lg">
                        <img alt="Hands holding soil" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAU24djsuNiX3jTHTneIrSA5_NB3pq21N8wZI1IVvSPpJ3Sys0y4ks57Tb6qPLsdH7irPuAhB8CYhqtSzHlnAmJIYo6SKSqMgB77kCMf5UHRiHIPjszLS4ySocXFEcs5KBDJd-2pBOgjSJISq2JjpzR6C9T9Zayb_QUURIoJkp9kvPwqAK6uFlb2knUf1yrmolwH8pP8oY-HF2hmCRzwb6NZ2AodWQyxlgXkA0DB5PZcRPBIKju0Bams4TnYFgROuK6ov56VO_1xaEu" />
                    </div>
                    <div className="w-32 h-32 rounded-lg overflow-hidden relative rotate-[6deg] mt-8 border-4 border-white shadow-lg">
                        <img alt="Solar panels" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-4RV2CgUAKFlcbEPa9d4FkTUsEpFHL0olpIxKwbQ2mH3Aqm1uGQBtPDG9LHTx2YBwHXnKYTyDHZYqMyOcbHECneEDTzCLEqHh1Q21AnxpvV9aTjHQegakQOCllH0UiHlgbPtC16_nIny4gMWCCnFy66ewRlbakkmXMB0_FCuVvZKSKfZGiD0Dk91aoaXBUcbB6qoFPR9dwoc3eO54lMROqzIpwv1_bW60uWYes4LQg-SYoHgNEnPFUm5Fh_EMd4ud9n5QfutPwSi9" />
                    </div>
                </div>
            </div>
        </div>
    );
}
