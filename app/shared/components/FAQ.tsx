"use client";

import { useState } from "react";
import { IoAddCircleOutline, IoRemoveCircleOutline } from "react-icons/io5";
import { BiError } from "react-icons/bi";
import { MdRefresh } from "react-icons/md";
import Image from "next/image";
import Link from "next/link";
import { useFAQ } from "../hooks/useFAQ";
import FAQSkeleton from "../skeleton/FAQSkeleton";

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const { faqs, loading, error } = useFAQ();

    return (
        <section className="py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>

                {/* Loading Skeleton */}
                {loading && <FAQSkeleton />}

                {/* Error State */}
                {error && !loading && (
                    <div className="max-w-2xl mx-auto">
                        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
                            <div className="flex justify-center mb-4">
                                <div className="bg-red-100 rounded-full p-3">
                                    <BiError className="w-8 h-8 text-red-600" />
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                Failed to Load FAQs
                            </h3>
                            <p className="text-gray-600 mb-6">
                                We couldn't load the frequently asked questions. Please check your connection and try again.
                            </p>
                            <button
                                onClick={() => window.location.reload()}
                                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                            >
                                <MdRefresh className="w-5 h-5" />
                                Try Again
                            </button>
                        </div>
                    </div>
                )}

                {/* FAQ Items */}
                {!loading && !error && faqs.length > 0 && (
                    <div className="divide-y divide-gray-200 max-w-2xl mx-auto">
                        {faqs.map((faq, index) => (
                            <div key={faq.id} className="py-5">
                                <button
                                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                    className="w-full flex items-start justify-between text-left group"
                                >
                                    <span className="font-semibold pr-8 flex-1">{faq.question}</span>
                                    <div className="flex-shrink-0 text-blue-600 text-2xl">
                                        {openIndex === index ? <IoRemoveCircleOutline /> : <IoAddCircleOutline />}
                                    </div>
                                </button>
                                {openIndex === index && (
                                    <div className="mt-3 pr-8 text-gray-600 text-sm leading-relaxed">
                                        {faq.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* Bottom CTA */}
                <div className="mt-16 text-center bg-gray-100 py-12 rounded-2xl max-w-4xl mx-auto">
                    <div className="flex justify-center items-center gap-4 mb-6">
                        {/* Avatar Placeholders */}
                        <div className="flex -space-x-2">
                            <div className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-gray-300">
                                <Image
                                    src="/images/profile-1.png"
                                    alt="Team member 1"
                                    width={48}
                                    height={48}
                                    className="object-cover"
                                />
                            </div>
                            <div className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-gray-400">
                                <Image
                                    src="/images/profile-2.png"
                                    alt="Team member 2"
                                    width={48}
                                    height={48}
                                    className="object-cover"
                                />
                            </div>
                            <div className="w-12 h-12 rounded-full border-4 border-white overflow-hidden bg-gray-500">
                                <Image
                                    src="/images/profile-3.png"
                                    alt="Team member 3"
                                    width={48}
                                    height={48}
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                    <h1 className="mb-2 font-bold capitalize text-lg">Still have questions?</h1>
                    <p className="text-gray-600 mb-6">
                        Can't find the answer you're looking for? Please chat to our friendly team.
                    </p>
                    <Link href="/contact-us">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                            Get in touch
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
