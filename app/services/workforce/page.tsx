import SharedLayout from "@/app/shared/layouts/Layout";
import Image from "next/image";
import { FiCheck, FiUsers, FiTrendingUp, FiFileText, FiVideo, FiCompass } from "react-icons/fi";
import CallToAction from "@/app/shared/components/CallToAction";
import UKTaxCalculator from "@/app/shared/components/UKTaxCalculator";

export default function WorkforcePage() {
    const careerServices = [
        {
            icon: <FiFileText className="w-8 h-8" />,
            title: "CV Optimization",
            description: "Professional CV review and optimization to showcase your skills and experience effectively. Stand out from the competition.",
            benefits: ["ATS-friendly formatting", "Keyword optimization", "Achievement-focused content", "Industry-specific tailoring"]
        },
        {
            icon: <FiUsers className="w-8 h-8" />,
            title: "Interview Preparation",
            description: "Comprehensive interview coaching and preparation to boost your confidence and success rate at every stage.",
            benefits: ["Mock interviews", "Common questions prep", "Behavioral techniques", "Body language coaching"]
        },
        {
            icon: <FiCompass className="w-8 h-8" />,
            title: "Career Guidance",
            description: "Personalized career planning and guidance to help you navigate your professional journey with confidence.",
            benefits: ["Career path planning", "Skills gap analysis", "Industry insights", "Goal setting"]
        },
        {
            icon: <FiVideo className="w-8 h-8" />,
            title: "Workshops & Webinars",
            description: "Interactive sessions covering job search strategies, networking, LinkedIn optimization, and career development.",
            benefits: ["Job search strategies", "Networking skills", "LinkedIn optimization", "Personal branding"]
        },
    ];

    return (
        <SharedLayout>
            <div>
                {/* Hero Section */}
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                                Workforce & Career Advisory
                            </h1>
                            <p className="text-xl text-gray-600 mb-8">
                                Struggling to get hired? We help you optimize your CV, ace interviews, and land your dream job.
                            </p>

                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <span className="flex-shrink-0 mt-1">
                                        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                            <FiCheck className="h-3.5 w-3.5" />
                                        </span>
                                    </span>
                                    <p className="text-gray-600">Professional CV optimization to get past ATS systems</p>
                                </div>

                                <div className="flex items-start gap-4">
                                    <span className="flex-shrink-0 mt-1">
                                        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                            <FiCheck className="h-3.5 w-3.5" />
                                        </span>
                                    </span>
                                    <p className="text-gray-600">Interview coaching to boost your confidence and success rate</p>
                                </div>

                                <div className="flex items-start gap-4">
                                    <span className="flex-shrink-0 mt-1">
                                        <span className="flex items-center justify-center h-6 w-6 rounded-full bg-blue-50 ring-2 ring-blue-500 text-blue-600">
                                            <FiCheck className="h-3.5 w-3.5" />
                                        </span>
                                    </span>
                                    <p className="text-gray-600">Career guidance to navigate your professional journey</p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full">
                            <div className="rounded-2xl overflow-hidden shadow-lg">
                                <Image
                                    src="/images/services/career.png"
                                    alt="Career Growth and Job Search Support"
                                    width={900}
                                    height={600}
                                    className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Why People Struggle Section */}
                <section className="py-16 bg-gray-50">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                                Why Getting Hired Is Harder Than Ever
                            </h2>
                            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                The job market has changed. We understand the challenges you're facing and have the expertise to help you overcome them.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 mb-16">
                            <div className="bg-white rounded-xl p-8 shadow-sm">
                                <div className="flex items-center justify-center w-16 h-16 bg-red-100 text-red-600 rounded-lg mb-6">
                                    <FiFileText className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    ATS Systems
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    90% of CVs never reach human eyes due to Applicant Tracking Systems. Your CV needs to be optimized to get through.
                                </p>
                            </div>

                            <div className="bg-white rounded-xl p-8 shadow-sm">
                                <div className="flex items-center justify-center w-16 h-16 bg-orange-100 text-orange-600 rounded-lg mb-6">
                                    <FiTrendingUp className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    High Competition
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Hundreds of applicants for every role means you need to stand out. Generic applications won't cut it anymore.
                                </p>
                            </div>

                            <div className="bg-white rounded-xl p-8 shadow-sm">
                                <div className="flex items-center justify-center w-16 h-16 bg-purple-100 text-purple-600 rounded-lg mb-6">
                                    <FiUsers className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    Interview Skills
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    Getting past the CV stage is only the start. Interview performance often makes or breaks your chances.
                                </p>
                            </div>
                        </div>

                        {/* Solution Banner */}
                        <div className="bg-[#0a1628] rounded-2xl p-8 lg:p-12 text-white text-center">
                            <h3 className="text-2xl lg:text-3xl font-bold mb-4">
                                We've Helped Hundreds Get Hired
                            </h3>
                            <p className="text-blue-100 text-lg mb-6 max-w-3xl mx-auto">
                                Our proven approach combines CV optimization, interview coaching, and career strategy to help you land the job you deserve.
                            </p>
                            <div className="flex flex-wrap justify-center gap-8 text-center">
                                <div>
                                    <div className="text-4xl font-bold mb-1">85%</div>
                                    <div className="text-blue-100">Success Rate</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-bold mb-1">3 Weeks</div>
                                    <div className="text-blue-100">Avg. Time to Offer</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Career Services Section */}
                <section className="py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                                Our Career Services
                            </h2>
                            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                                Comprehensive support to help you succeed at every stage of your job search journey.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-8 mb-12">
                            {careerServices.map((service, index) => (
                                <div key={index} className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-blue-500 transition-all duration-300">
                                    <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-lg mb-6">
                                        {service.icon}
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed mb-4">
                                        {service.description}
                                    </p>
                                    <ul className="space-y-2">
                                        {service.benefits.map((benefit, idx) => (
                                            <li key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                                                <FiCheck className="text-blue-600 flex-shrink-0" size={16} />
                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>

                        {/* How It Works */}
                        <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
                            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 text-center mb-12">
                                How We Help You Get Hired
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                                <div className="text-center">
                                    <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mx-auto mb-4 text-2xl font-bold">
                                        1
                                    </div>
                                    <h4 className="font-bold text-gray-900 mb-2">Free Consultation</h4>
                                    <p className="text-gray-600 text-sm">Discuss your career goals and current challenges</p>
                                </div>
                                <div className="text-center">
                                    <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mx-auto mb-4 text-2xl font-bold">
                                        2
                                    </div>
                                    <h4 className="font-bold text-gray-900 mb-2">CV Transformation</h4>
                                    <p className="text-gray-600 text-sm">Optimize your CV to get past ATS and impress recruiters</p>
                                </div>
                                <div className="text-center">
                                    <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mx-auto mb-4 text-2xl font-bold">
                                        3
                                    </div>
                                    <h4 className="font-bold text-gray-900 mb-2">Interview Coaching</h4>
                                    <p className="text-gray-600 text-sm">Practice and perfect your interview technique</p>
                                </div>
                                <div className="text-center">
                                    <div className="flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mx-auto mb-4 text-2xl font-bold">
                                        4
                                    </div>
                                    <h4 className="font-bold text-gray-900 mb-2">Land Your Job</h4>
                                    <p className="text-gray-600 text-sm">Get hired with ongoing support until you succeed</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* UK Tax Calculator Section */}
                <UKTaxCalculator />

                {/* Call to Action */}
                <CallToAction useModal={true} />
            </div>
        </SharedLayout>
    );
};
