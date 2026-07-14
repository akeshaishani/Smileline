"use client";

import { IoCheckmarkCircle, IoCloseCircle } from "react-icons/io5";
import { useState, useEffect } from "react";
import axios from "axios";
import PricingSkeleton from "../skeleton/PricingSkeleton";

interface Feature {
    name: string;
    included: boolean;
}

interface Package {
    name: string;
    description: string;
    features: Feature[];
    highlighted?: boolean;
}

interface ApiFeature {
    featureName: string;
    isValid: boolean;
    id: string;
}

interface ApiPackage {
    packageName: string;
    description: string;
    features: ApiFeature[];
    id: string;
}

interface ApiResponse {
    message: string;
    collectionId: string;
    collectionName: string;
    records: ApiPackage[];
    totalRecords: number;
}

export default function PricingSection() {
    const [packages, setPackages] = useState<Package[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchPackages = async () => {
            try {
                const response = await axios.get<ApiResponse>(
                    `${process.env.NEXT_PUBLIC_API_URL}/v1/apps/cms/d1088a0a-6bad-47ae-8df5-987aa2926282/records`,
                    {
                        headers: {
                            Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
                        },
                    }
                );

                // Transform API data to component format
                const transformedPackages: Package[] = response.data.records.map((pkg, index) => ({
                    name: pkg.packageName,
                    description: pkg.description,
                    features: pkg.features.map((feature) => ({
                        name: feature.featureName,
                        included: feature.isValid,
                    })),
                    highlighted: index === 1, // Highlight the 2nd package (Standard/Popular)
                }));

                setPackages(transformedPackages);
            } catch (err) {
                console.error("Error fetching packages:", err);
                setError("Failed to load packages. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchPackages();
    }, []);

    if (loading) {
        return <PricingSkeleton />;
    }

    if (error) {
        return (
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-3">
                            Powerful features for{" "}
                            <span className="text-blue-600">Businesses</span>
                        </h2>
                        <p className="text-gray-600">Choose a package that's right for you</p>
                    </div>

                    <div className="max-w-md mx-auto bg-red-50 border border-red-200 rounded-lg p-8 text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Unable to Load Packages</h3>
                        <p className="text-gray-600 mb-6">{error}</p>
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-3">
                        Powerful features for{" "}
                        <span className="text-blue-600">Businesses</span>
                    </h2>
                    <p className="text-gray-600">Choose a package that's right for you</p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {packages.map((pkg, index) => (
                        <div
                            key={index}
                            className={`
                border border-gray-200 p-8 rounded-lg relative
                ${pkg.highlighted ? "bg-blue-600 text-white scale-105 shadow-xl z-10" : "bg-white"}
              `}
                        >
                            {/* Popular Badge */}
                            {pkg.highlighted && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-white text-blue-600 px-4 py-1 rounded-full text-sm font-bold border border-blue-500">
                                        Most Popular
                                    </span>
                                </div>
                            )}
                            
                            {/* Package Header */}
                            <div className="mb-6 mt-2">
                                <h3 className={`text-2xl font-bold mb-2 ${pkg.highlighted ? "text-white" : "text-gray-900"}`}>
                                    {pkg.name}
                                </h3>
                                <p className={`text-sm ${pkg.highlighted ? "text-blue-100" : "text-gray-600"}`}>
                                    {pkg.description}
                                </p>
                            </div>

                            {/* Features List */}
                            <ul className="space-y-3">
                                {pkg.features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="flex items-start gap-3">
                                        {feature.included ? (
                                            <IoCheckmarkCircle
                                                className={`text-xl flex-shrink-0 mt-0.5 ${pkg.highlighted ? "text-white" : "text-blue-600"
                                                    }`}
                                            />
                                        ) : (
                                            <IoCloseCircle
                                                className={`text-xl flex-shrink-0 mt-0.5 ${pkg.highlighted ? "text-blue-300" : "text-gray-300"
                                                    }`}
                                            />
                                        )}
                                        <span
                                            className={`text-sm ${feature.included
                                                ? pkg.highlighted
                                                    ? "text-white"
                                                    : "text-gray-900"
                                                : pkg.highlighted
                                                    ? "text-blue-200"
                                                    : "text-gray-400"
                                                }`}
                                        >
                                            {feature.name}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Project Engagements */}
                <div className="mt-20 max-w-6xl mx-auto">
                    <h3 className="text-3xl font-bold text-gray-900 mb-8">Project Based Engagements</h3>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Business Launch Package */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                            <h4 className="text-lg font-bold text-gray-900 mb-2">
                                Business Launch, Branding & Foundation Programme
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                                Business set-up, brand foundations, business plan and pitch deck, website and email setup guidance, and launch readiness support.
                            </p>
                        </div>

                        {/* Business Performance Review */}
                        <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                            <h4 className="text-lg font-bold text-gray-900 mb-2">
                                Business Performance & Optimisation Review
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                                Operational, financial, procurement, HR, KPI, and marketing performance review with a detailed recommendations report.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
