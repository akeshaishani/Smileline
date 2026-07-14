import SharedLayout from "@/app/shared/layouts/Layout";
import Image from "next/image";
import { FiCheck, FiFileText, FiGlobe, FiMail, FiUsers, FiTrendingUp, FiShield, FiPackage } from "react-icons/fi";
import CallToAction from "@/app/shared/components/CallToAction";
import FAQ from "@/app/shared/components/FAQ";

export default function ProjectBasedPage() {
    const coreServices = [
        {
            icon: <FiFileText className="w-8 h-8" />,
            title: "Practice Setup & Planning",
            description: "Comprehensive dental practice business planning, location analysis, and market assessment for successful launch.",
        },
        {
            icon: <FiShield className="w-8 h-8" />,
            title: "CQC & Compliance Support",
            description: "Complete guidance through CQC registration, HTM 01-05 compliance, and regulatory requirements for dental practices.",
        },
        {
            icon: <FiTrendingUp className="w-8 h-8" />,
            title: "NHS & Private Contracts",
            description: "Expert support securing NHS dental contracts or setting up private practice models with optimal fee structures.",
        },
        {
            icon: <FiGlobe className="w-8 h-8" />,
            title: "Equipment & Suppliers",
            description: "Procurement guidance for dental equipment, materials, and software with trusted supplier negotiations.",
        },
    ];

    const additionalServices = [
        {
            icon: <FiMail className="w-6 h-6" />,
            title: "Practice Management Software",
            description: "Selection and setup of dental practice management systems and patient booking platforms.",
        },
        {
            icon: <FiPackage className="w-6 h-6" />,
            title: "Marketing & Patient Acquisition",
            description: "Dental-specific marketing strategies to attract NHS and private patients from day one.",
        },
        {
            icon: <FiUsers className="w-6 h-6" />,
            title: "Staff Recruitment Support",
            description: "Guidance on hiring dental nurses, hygienists, and practice managers with proper credentials.",
        },
        {
            icon: <FiShield className="w-6 h-6" />,
            title: "Insurance & Indemnity",
            description: "Professional indemnity insurance, practice insurance, and risk management setup.",
        },
    ];

    const launchProcess = [
        {
            step: 1,
            title: "Practice Assessment",
            description: "Evaluate location, patient demographics, competition, and practice model (NHS/private/mixed)",
            duration: "Week 1-2"
        },
        {
            step: 2,
            title: "Business Planning",
            description: "Develop comprehensive business plan with financial projections and funding strategy",
            duration: "Week 3-4"
        },
        {
            step: 3,
            title: "Regulatory Compliance",
            description: "CQC registration, HTM 01-05 compliance, and NHS contract applications",
            duration: "Week 5-8"
        },
        {
            step: 4,
            title: "Setup & Procurement",
            description: "Equipment procurement, practice management software, and supplier contracts",
            duration: "Week 8-12"
        },
        {
            step: 5,
            title: "Launch & Growth",
            description: "Practice opening with marketing launch and ongoing advisory support",
            duration: "Week 12+"
        },
    ];

    return (
        <SharedLayout>
            <div>
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                                Dental Business Consulting
                            </div>
                            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                                Launch Your Dental Practice with Confidence
                            </h1>
                            <p className="text-xl text-gray-600 mb-8">
                                Specialized consulting for dentists launching or growing their practice. From CQC compliance to NHS contracts and equipment procurement.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <span className="flex-shrink-0 mt-1">
                                        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                            <FiCheck className="h-3.5 w-3.5" />
                                        </span>
                                    </span>
                                    <p className="text-gray-600">Complete practice setup from CQC registration to opening day</p>
                                </div>

                                <div className="flex items-start gap-4">
                                    <span className="flex-shrink-0 mt-1">
                                        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                            <FiCheck className="h-3.5 w-3.5" />
                                        </span>
                                    </span>
                                    <p className="text-gray-600">NHS contract applications and private practice optimization</p>
                                </div>

                                <div className="flex items-start gap-4">
                                    <span className="flex-shrink-0 mt-1">
                                        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                            <FiCheck className="h-3.5 w-3.5" />
                                        </span>
                                    </span>
                                    <p className="text-gray-600">Equipment procurement and supplier negotiations</p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full">
                            <div className="rounded-2xl overflow-hidden shadow-lg">
                                <Image
                                    src="/images/services/project.png"
                                    alt="Dental Practice Launch Consulting and Business Support"
                                    width={900}
                                    height={600}
                                    className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="py-16 bg-[#0a1628]">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                            <div>
                                <div className="text-4xl font-bold mb-2">50+</div>
                                <div className="text-blue-100">Dental Practices Launched</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">12 Weeks</div>
                                <div className="text-blue-100">Average Setup Time</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">100%</div>
                                <div className="text-blue-100">CQC Registration Success</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold mb-2">£500K</div>
                                <div className="text-blue-100">Avg. Equipment Savings</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Core Services Section */}
                <section className="py-16 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                                Complete Dental Practice Launch Support
                            </h2>
                            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                Everything you need to launch and grow a successful dental practice, from compliance to patient acquisition.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                            {coreServices.map((service, index) => (
                                <div key={index} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                                    <div className="flex items-center justify-center w-16 h-16 bg-blue-100 text-blue-600 rounded-lg mb-4">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">
                                        {service.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        {/* Additional Services Grid */}
                        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm">
                            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Additional Services Included</h3>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                {additionalServices.map((service, index) => (
                                    <div key={index} className="text-center">
                                        <div className="flex items-center justify-center w-12 h-12 bg-blue-600 text-white rounded-full mx-auto mb-4">
                                            {service.icon}
                                        </div>
                                        <h4 className="font-bold text-gray-900 mb-2 text-sm">
                                            {service.title}
                                        </h4>
                                        <p className="text-gray-600 text-xs leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Launch Process Timeline */}
                <section className="py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                                Your Dental Practice Launch Journey
                            </h2>
                            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                A proven, step-by-step process to take you from concept to a fully operational dental practice.
                            </p>
                        </div>

                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="hidden md:block absolute top-24 left-0 right-0 h-1 bg-blue-200" style={{ left: '10%', right: '10%' }}></div>
                            
                            <div className="grid md:grid-cols-5 gap-8 relative">
                                {launchProcess.map((phase, index) => (
                                    <div key={index} className="relative">
                                        {/* Step Number Circle */}
                                        <div className="flex flex-col items-center mb-4">
                                            <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full text-2xl font-bold shadow-lg z-10">
                                                {phase.step}
                                            </div>
                                            <div className="mt-2 text-sm font-semibold text-blue-600">{phase.duration}</div>
                                        </div>
                                        
                                        {/* Content */}
                                        <div className="text-center">
                                            <h4 className="font-bold text-gray-900 mb-2">
                                                {phase.title}
                                            </h4>
                                            <p className="text-gray-600 text-sm">
                                                {phase.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="py-16 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="grid lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-12">
                                    Why Dentists Choose smileLine
                                </h2>
                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                                                <FiCheck size={20} />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 mb-1">Dental Industry Specialists</h3>
                                            <p className="text-gray-600">Over 50 dental practices successfully launched with our specialized support</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                                                <FiCheck size={20} />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 mb-1">CQC & NHS Expertise</h3>
                                            <p className="text-gray-600">100% success rate with CQC registrations and NHS contract applications</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                                                <FiCheck size={20} />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 mb-1">Equipment & Supplier Network</h3>
                                            <p className="text-gray-600">Negotiate better rates with dental suppliers saving practices £50K+ on average</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                                                <FiCheck size={20} />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 mb-1">HTM 01-05 Compliance</h3>
                                            <p className="text-gray-600">Expert guidance on infection control, decontamination, and regulatory compliance</p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                                                <FiCheck size={20} />
                                            </div>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900 mb-1">Practice Management Setup</h3>
                                            <p className="text-gray-600">Software selection, staff training, and patient acquisition strategies</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-[#0a1628] rounded-2xl p-8 lg:p-12 text-white">
                                <h3 className="text-2xl font-bold mb-4">Ready to Launch Your Dental Practice?</h3>
                                <p className="text-blue-100 mb-6">
                                    Book a free consultation to discuss your practice vision and get a customized launch plan.
                                </p>
                                
                                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
                                    <h4 className="font-bold mb-4">What You'll Get:</h4>
                                    <ul className="space-y-3">
                                        <li className="flex items-start gap-3">
                                            <FiCheck className="flex-shrink-0 mt-1" size={18} />
                                            <span>45-minute practice strategy session</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <FiCheck className="flex-shrink-0 mt-1" size={18} />
                                            <span>Location and market analysis</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <FiCheck className="flex-shrink-0 mt-1" size={18} />
                                            <span>CQC & NHS contract guidance</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <FiCheck className="flex-shrink-0 mt-1" size={18} />
                                            <span>Customized launch timeline & pricing</span>
                                        </li>
                                    </ul>
                                </div>
                                
                                <p className="text-center text-blue-100 text-sm mt-4">
                                    No obligation • 100% confidential
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <FAQ />
            </div>
        </SharedLayout>
    );
}