import Image from "next/image";
import { FiCheck } from "react-icons/fi";
import SharedLayout from "../shared/layouts/Layout";
import ServicesSection from "../shared/components/ServicesSection";
import HowWeWork from "../shared/components/HowWeWork";
import FAQ from "../shared/components/FAQ";

const services = [
    {
        title: "Business & Operations",
        description: "Improving operational structure, efficiency, and execution. We help businesses run smarter and scale sustainably."
    },
    {
        title: "HR & Workforce",
        description: "Supporting people management, workforce planning, and leadership capability. We help build strong, effective teams."
    },
    {
        title: "Financial Advisory",
        description: "Strengthening financial insight, profitability, and performance. Our advice supports confident business decisions."
    },
    {
        title: "Accounting & Payroll Services",
        description: "Trusted accounting and payroll services with single point of contact. We ensure compliance, accuracy, and simplicity."
    },
    {
        title: "Technology & IT Advisory",
        description: "Strategic technology guidance aligned with business goals. We ensure systems support growth and efficiency."
    },
    {
        title: "Marketing Strategy & Visibility",
        description: "Clarifying market positioning and aligning marketing activity with growth goals. We help drive visibility and results."
    },
    {
        title: "Bespoke Project-Based Engagements",
        description: "Focused support for business set-up, launches, and performance reviews. Each project is carefully tailored to meet specific goals."
    },
    {
        title: "Workforce & Career Advisory",
        description: "Career guidance and professional development support. Helping individuals progress with clarity and confidence."
    }
];

export default function ServicesPage() {
    return (
        <SharedLayout>

            <main className="px-6 py-12 pb-0">
                <section className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
                            Tailored Services to Grow Your Business
                        </h1>

                        <div className="mt-8 space-y-4 max-w-xl flex max-[500px]:flex-col">
                            <div className="flex items-start gap-4">
                                <span className="flex-shrink-0 mt-1">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                        <FiCheck className="h-3.5 w-3.5" />
                                    </span>
                                </span>
                                <p className="text-gray-600">We provide strategy, operations, and financial solutions designed for real growth.</p>
                            </div>

                            <div className="flex items-start gap-4">
                                <span className="flex-shrink-0 mt-1">
                                    <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                        <FiCheck className="h-3.5 w-3.5" />
                                    </span>
                                </span>
                                <p className="text-gray-600">Helping startups and established businesses boost efficiency, performance, and leadership.</p>
                            </div>
                        </div>
                    </div>

                    <div className="w-full">
                        <div className="rounded-2xl overflow-hidden shadow-sm">
                            <Image
                                src="/images/services/banner.png"
                                alt="Person working on laptop"
                                width={900}
                                height={560}
                                className="w-full h-56 sm:h-64 md:h-72 lg:h-full object-cover"
                                priority
                            />
                        </div>
                    </div>
                </section>

                <ServicesSection
                    services={services}
                    title="What We Offer"
                    subtitle="Strategic guidance and hands-on support to help businesses operate, grow, and perform better."
                    columns={4}
                />
            </main>

            <HowWeWork />

            <div className="px-6">
                <FAQ />
            </div>
        </SharedLayout>
    );
}