import Link from "next/link";

export default function CaseStudy() {
    return (
        <section className="py-20 bg-gradient-to-br from-blue-100 to-slate-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Image */}
                    <div className="relative">
                        <div className="relative h-[400px] w-full rounded-lg overflow-hidden bg-gray-200">
                            <img src="/images/case-study.png" alt="Case Study" className="object-cover w-full h-full" />
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="space-y-6">
                        <p className="text-blue-600 font-semibold text-sm">CASE STUDY - BUSINESS CONSULTING</p>
                        <h2 className="text-4xl font-bold leading-tight">
                            From Unknown ROI<br />
                            to Full Performance Visibility<br />
                            using <span className="text-blue-600">SmileLine.</span>
                        </h2>
                        <p className="text-gray-600">
                            A growing business was investing heavily in marketing but had no visibility over lead performance, conversion, or ROI.
                        </p>

                        <p className="text-gray-600">
                            SmileLine Consulting implemented KPI frameworks and live dashboards that revealed lead leakage, improved follow-up accountability, and delivered clear ROI insight.
                        </p>
                        <Link
                            href="/about-us"
                            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
                        >
                            About Us →
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
