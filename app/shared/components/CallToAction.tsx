"use client";

import Link from "next/link";
import { useState } from "react";
import ContactFormModal from "./ContactFormModal";

interface CallToActionProps {
    useModal?: boolean;
}

export default function CallToAction({ useModal = false }: CallToActionProps) {
    const [showModal, setShowModal] = useState(false);

    const handleClick = () => {
        if (useModal) {
            setShowModal(true);
        }
    };

    return (
        <>
            <section className="py-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-[#0a1628] rounded-2xl p-12 text-center text-white">
                        <h2 className="text-4xl font-bold mb-4">Free Discovery Call</h2>
                        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
                            A focused conversation to understand your priorities, challenges, and practical next steps — with no obligation.
                        </p>
                        {useModal ? (
                            <button 
                                onClick={handleClick}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                            >
                                Book a Free Call
                            </button>
                        ) : (
                            <Link href="/contact-us">
                                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                                    Book a Free Call
                                </button>
                            </Link>
                        )}
                        <p className="text-gray-500 text-sm mt-4">No Credit Card Required</p>
                    </div>
                </div>
            </section>

            {useModal && (
                <ContactFormModal 
                    isOpen={showModal} 
                    onClose={() => setShowModal(false)} 
                />
            )}
        </>
    );
}
