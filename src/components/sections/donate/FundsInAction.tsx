export function FundsInAction() {
    const projects = [
        {
            category: "Reforestation",
            title: "The Great Green Wall",
            desc: "Restoring Africa's degraded landscapes and transforming millions of lives in the Sahel.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6LQhNGnAMHNP_gUJBlL_nK-11tZCu2M8HTeyDT-RB3K_G2OeaP7u3V5Ory2lwJ1RuiXFsVgDrJ0dOVeAX9aRRSwp5ZWbTXH9Mlx4TE-aqkg0sWE_K4Mb2TIcos6KtAFmhsWd5SzEq6ekpilwQZbUUEhZMtU6hAqsLTtBWNPKtbthLKatw0Ubh9IXlhnfus8pVGYHxGRlylWgCT8QydHuj7EiaL2x6udhcayf963S0vIJjUjDR__knYbcRxf-R637iOyWm4fZeQbHU"
        },
        {
            category: "Clean Energy",
            title: "Solar for Schools",
            desc: "Bringing sustainable electricity to rural schools to power digital learning.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAM73Ed31BnXhMOAFqdZdeVP3v_bLhd18rZkKe57Qc1G2g-d9i0MLE20G9loBD7JSBzk4T90I_9CMJp6axPjIyJNkstcmIifJvnmsKj7haVqGLcdzIusdt7al2n_qr-iKSXatwiKKWJMwBj5A9pzK77tntH_DceYPu33UBjE8lBd3E-7RwkgnKYWpArX72nQuhTTwAQ_mzdwso7T3Bh-Vt4QH0XKeJ6RIL53QziO45M18z-kO78zpcEJqK5EVZyncJ6UWZL4GXpIalO"
        },
        {
            category: "Community",
            title: "Sustainable Farming",
            desc: "Empowering local farmers with tools and knowledge for climate-resilient crops.",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuASbNnYRumiWuW3VDu7Kqraktx6651KtcJSXJhryDYFu7KL_0XCm_DPI15u-pcDpyxbxHv9hPQ43c_Xo_9SD8ZwMzvsWv4EAQUcCmYr8FJSGITflRZ-V7zvhn6Rs-fL71p40pcmCtM_3XfA5nP92nHr-XKlCi8OoACNXxefHHaMzrCbSveVUCuSkr3Ib_iHK1bb_i0K0DLY0G9oDQvvOteuosOopBfThEKLQdEfs0GHiafXkArAvAoWA3UQ14eOALsJ7e-seuz8bCDC"
        }
    ];

    return (
        <div className="mt-20 pt-10 border-t border-[#e5e9e7]">
            <h2 className="text-2xl font-bold text-text-main mb-8">Funds in Action</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <div key={index} className="group cursor-pointer rounded-xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all border border-[#e5e9e7]">
                        <div className="h-48 w-full bg-gray-200 relative overflow-hidden">
                            <img
                                alt={project.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                src={project.image}
                            />
                        </div>
                        <div className="p-5">
                            <div className="text-xs font-bold text-primary uppercase tracking-wider mb-2">{project.category}</div>
                            <h3 className="text-lg font-bold text-text-main mb-2">{project.title}</h3>
                            <p className="text-sm text-text-muted line-clamp-2">{project.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
