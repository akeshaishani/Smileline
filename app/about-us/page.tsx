import SharedLayout from "../shared/layouts/Layout"
import Image from "next/image"
import { FiCheck } from "react-icons/fi"
import CallToAction from "../shared/components/CallToAction"
import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "About Us - smileLine Business Consultancy | Our Story & Values",
    description:
        "Learn about smileLine's approach to business consulting. We partner with businesses to improve strategy, operations, and performance. Discover our mission, values, and commitment to helping businesses build stronger foundations.",
    keywords: [
        "about smileLine",
        "business consulting company",
        "our story",
        "consulting firm values",
        "professional consultancy team",
        "business advisory mission",
        "strategic business partners",
        "consulting expertise",
        "business transformation partners",
        "professional consulting firm",
        "management consulting team",
        "business advisory experts",
        "consulting company Australia",
        "trusted business advisors",
    ],
    openGraph: {
        title: "About smileLine - Professional Business Consultancy",
        description:
            "Learn about smileLine's approach to business consulting. We help businesses make smarter decisions and build stronger foundations through expert advisory services.",
        url: "https://smilelineconsulting.co.uk/about-us",
        siteName: "smileLine",
        type: "website",
        locale: "en_GB",
        images: [
            {
                url: "/images/aboutUs/office.jpeg",
                width: 1200,
                height: 630,
                alt: "smileLine Team - Professional Business Consultancy",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "About smileLine - Business Consultancy Experts",
        description:
            "We partner with businesses to improve strategy, operations, and performance. Discover our mission and values.",
        images: ["/images/aboutUs/office.jpeg"],
    },
    alternates: {
        canonical: "https://smilelineconsulting.co.uk/about-us",
    },
};

export default function HowWeWork() {
    return (
        <SharedLayout>
            <div>
                <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-12 max-[1300px]:px-10">
                    <div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
                            About Us
                        </h1>

                        <div className="mt-8 space-y-4 max-w-xl flex max-[500px]:flex-col">
                            <div className="flex items-start gap-4">
                                <span className="flex-shrink-0 mt-1">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                        <FiCheck className="h-3.5 w-3.5" />
                                    </span>
                                </span>
                                <p className="text-gray-600">We help businesses make smarter decisions and build stronger foundations.</p>
                            </div>

                            <div className="flex items-start gap-4">
                                <span className="flex-shrink-0 mt-1">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                        <FiCheck className="h-3.5 w-3.5" />
                                    </span>
                                </span>
                                <p className="text-gray-600">We partner with businesses to improve strategy, operations, and performance.</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full">
                        <div className="rounded-2xl overflow-hidden shadow-sm">
                            <Image
                                src="/images/aboutUs/office.jpeg"
                                alt="Person working on laptop"
                                width={900}
                                height={560}
                                className="w-full h-56 sm:h-64 md:h-72 lg:h-[300px] object-cover"
                                priority
                            />
                        </div>
                    </div>
                </section>

                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Header */}
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold mb-4">
                                What We Specialized In
                            </h2>
                        </div>

                        {/* Specialization Cards */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3">
                            {/* Business & Operations */}
                            <div className="text-center p-8 border-gray-200">
                                <div className="flex justify-center mb-6">
                                    <Image
                                        src="/images/aboutUs/icons/1.svg"
                                        alt="Business & Operations"
                                        width={48}
                                        height={48}
                                        className="w-12 h-12"
                                    />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Business & Operations</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Optimize your company's internal processes and streamline operations to enhance efficiency. We help you improve business strategies, manage resources, and drive sustainable growth.
                                </p>
                            </div>

                            {/* Finance & Performance */}
                            <div className="text-center p-8 lg:border-l lg:border-r border-gray-200">
                                <div className="flex justify-center mb-6">
                                    <Image
                                        src="/images/aboutUs/icons/2.svg"
                                        alt="Finance & Performance"
                                        width={48}
                                        height={48}
                                        className="w-12 h-12"
                                    />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Finance & Performance</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Manage your financial resources effectively and improve overall business performance. We assist in budgeting, forecasting, and financial analysis to drive profitability and growth.
                                </p>
                            </div>

                            {/* HR */}
                            <div className="text-center p-8 border-gray-200">
                                <div className="flex justify-center mb-6">
                                    <Image
                                        src="/images/aboutUs/icons/3.svg"
                                        alt="HR"
                                        width={48}
                                        height={48}
                                        className="w-12 h-12"
                                    />
                                </div>
                                <h3 className="text-xl font-bold mb-4">HR</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Support your human resources functions to attract, retain, and develop talent. We provide guidance on recruitment, employee engagement, and compliance to build a strong workforce.
                                </p>
                            </div>

                            {/* Training & Development */}
                            <div className="text-center p-8 lg:border-t border-gray-200">
                                <div className="flex justify-center mb-6">
                                    <Image
                                        src="/images/aboutUs/icons/4.svg"
                                        alt="Training & Development"
                                        width={48}
                                        height={48}
                                        className="w-12 h-12"
                                    />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Training & Development</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Enhance your team's skills and knowledge through targeted training programs. We help design and implement development initiatives that drive employee growth and organizational success.
                                </p>
                            </div>

                            {/* Workforce */}
                            <div className="text-center p-8 lg:border-l lg:border-r lg:border-t border-gray-200">
                                <div className="flex justify-center mb-6">
                                    <Image
                                        src="/images/aboutUs/icons/5.svg"
                                        alt="Workforce"
                                        width={48}
                                        height={48}
                                        className="w-12 h-12"
                                    />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Workforce</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Manage your financial resources effectively and improve overall business performance. We assist in budgeting, forecasting, and financial analysis to drive profitability and growth.
                                </p>
                            </div>

                            {/* Marketing & Digital Enablement */}
                            <div className="text-center p-8 lg:border-t border-gray-200">
                                <div className="flex justify-center mb-6">
                                    <Image
                                        src="/images/aboutUs/icons/6.svg"
                                        alt="Marketing & Digital Enablement"
                                        width={48}
                                        height={48}
                                        className="w-12 h-12"
                                    />
                                </div>
                                <h3 className="text-xl font-bold mb-4">Marketing & Digital Enablement</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    Accelerate your business with modern marketing and digital solutions. From brand strategy to digital transformation, we help you reach and engage your target audience effectively.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-slate-900 py-20 w-full">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Header */}
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-white mb-4">
                                Meet our Director
                            </h2>
                            <p className="text-gray-400 max-w-3xl mx-auto">
                                Our philosophy is simple, passionate people and foster a culture that empowers you to do your best work.
                            </p>
                        </div>

                        {/* Team Members */}
                        <div className="flex flex-wrap justify-center max-[500px]:gap-12 max-[1024px]:gap-20 gap-40">
                            {/* Olivia Rhye */}
                            <div className="text-center">
                                <div className="mb-4">
                                    <div className="w-40 h-40 rounded-lg bg-gray-400 mx-auto overflow-hidden">
                                        <Image
                                            src="/images/aboutUs/derector.jpeg"
                                            alt="Olivia Rhye"
                                            width={160}
                                            height={160}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                                <h3 className="text-white font-semibold mb-1">Nayomi Cooray</h3>
                                <p className="text-cyan-400 text-sm">Co - Founder</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Left Image */}
                            <div>
                                <div className="rounded-2xl overflow-hidden">
                                    <Image
                                        src="/images/aboutUs/20260121-230613.png"
                                        alt="Team collaboration"
                                        width={600}
                                        height={400}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Right Content */}
                            <div>
                                <h2 className="max-[780px]:text-4xl text-5xl font-bold text-gray-900 mb-6">
                                    Our journey since we started
                                </h2>

                                <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                                    <p>
                                        SmileLine Consulting Limited is a UK-based management and operational consultancy supporting businesses across multiple sectors.
                                    </p>

                                    <p>
                                        We work closely with business owners, directors, and leadership teams, providing hands-on, implementation-led consultancy designed to strengthen operational structure, financial performance, people management, and commercial decision-making.
                                    </p>

                                    <p>
                                        Our approach is practical and outcome-focused. We do not deliver generic reports or theoretical advice — instead, we work alongside clients to define priorities, implement change, and embed sustainable improvements.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="max-[1000px]:py-0 py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                            {/* Left Content */}
                            <div>
                                <h2 className="max-[780px]:text-4xl text-5xl font-bold text-gray-900 mb-6">
                                    Our Approach
                                </h2>

                                <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                                    <p>
                                        We believe effective consultancy requires more than recommendations. Our work is centred on execution, accountability, and measurable impact.
                                    </p>

                                    <p className="font-semibold text-gray-700">
                                        We typically support clients by:
                                    </p>

                                    <ul className="space-y-2 ml-4">
                                        <li className="flex items-start">
                                            <span className="mr-2">•</span>
                                            <span>Understanding the current operating environment</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2">•</span>
                                            <span>Identifying key risks, gaps, and opportunities</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2">•</span>
                                            <span>Defining clear objectives and KPIs</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2">•</span>
                                            <span>Supporting implementation and performance improvement</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2">•</span>
                                            <span>Reviewing outcomes and refining approaches</span>
                                        </li>
                                    </ul>

                                    <p>
                                        This ensures our support delivers tangible value rather than short-term fixes.
                                    </p>

                                </div>
                            </div>

                            {/* Right Image */}
                            <div>
                                <div className="rounded-2xl overflow-hidden">
                                    <Image
                                        src="/images/aboutUs/approch.png"
                                        alt="Team collaboration"
                                        width={600}
                                        height={400}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Left Image */}
                            <div>
                                <div className="rounded-2xl overflow-hidden">
                                    <Image
                                        src="/images/aboutUs/whatwedo.png"
                                        alt="Team collaboration"
                                        width={600}
                                        height={400}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Right Content */}
                            <div>
                                <h2 className="max-[780px]:text-4xl text-5xl font-bold text-gray-900 mb-6">
                                    What We Don’t Do
                                </h2>

                                <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
                                    <p>
                                        Our role is advisory, operational, and strategic in nature. We focus on delivering practical solutions that drive business performance.
                                    </p>

                                    <p className="font-semibold text-gray-700">
                                        To ensure clarity and transparency:
                                    </p>

                                    <ul className="space-y-2 ml-4">
                                        <li className="flex items-start">
                                            <span className="mr-2">•</span>
                                            <span>We do not provide clinical or medical services</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2">•</span>
                                            <span>We do not act as a recruitment agency</span>
                                        </li>
                                        <li className="flex items-start">
                                            <span className="mr-2">•</span>
                                            <span>We do not guarantee employment outcomes</span>
                                        </li>
                                    </ul>

                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <CallToAction />
            </div>
        </SharedLayout>
    )
};