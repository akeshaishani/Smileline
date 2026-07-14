export default function StatsSection() {
    return (
        <section className="relative text-white py-20 overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('/bg.png')",
                }}
            />
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-[#0a1628]/80" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                    {/* Left Content */}
                    <div>
                        <h2 className="text-3xl min-sm:text-4xl min-lg:text-5xl font-bold mb-4">
                            Experience That Drives<br /> Outcomes
                        </h2>
                        <p className="text-gray-300 text-sm sm:text-base">
                            Our approach is grounded in real-world operational experience and hands-on delivery. We work closely with leadership teams to bring structure, clarity, and control to complex business challenges.

                            <br /><br />Rather than producing reports that sit on shelves, we focus on execution — supporting businesses to make informed decisions, implement change, and improve performance in a practical and sustainable way.
                        </p>
                    </div>

                    {/* Right Stats */}
                    <div className="space-y-6 lg:space-y-8 bg-black/40 p-6 sm:p-8 lg:p-10 rounded-lg w-full lg:max-w-[350px] lg:ml-auto">
                        <div className="border-b border-gray-700 pb-6">
                            <div className="text-4xl sm:text-5xl font-bold mb-2">UK Wide</div>
                            <div className="text-gray-400 text-sm sm:text-base">Consultancy support</div>
                        </div>
                        <div className="border-b border-gray-700 pb-6">
                            <div className="text-4xl sm:text-5xl font-bold mb-2">KPI Led</div>
                            <div className="text-gray-400 text-sm sm:text-base">Delivery and performance</div>
                        </div>
                        <div className="pb-2">
                            <div className="text-4xl sm:text-5xl font-bold mb-2">Multiple</div>
                            <div className="text-gray-400 text-sm sm:text-base">Sector expertise delivered</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
