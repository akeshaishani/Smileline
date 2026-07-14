'use client';

import React, { useState, useEffect, FormEvent } from 'react';
import { FiX } from 'react-icons/fi';
import axios from 'axios';

interface DemoPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DemoPopup({ isOpen, onClose }: DemoPopupProps) {
    const [formData, setFormData] = useState({
        workEmail: '',
        firstName: '',
        lastName: '',
        phone: '',
        company: '',
        employeesCount: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    // Disable/enable scroll when popup opens/closes
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLoading(true);
        setSuccessMessage('');

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/v1/apps/cms/a3748abc-f77e-4c47-bfe7-126dd26f5340/records`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            setSuccessMessage('Thank you! We will contact you soon with your demo details.');
            setTimeout(() => {
                setSuccessMessage('');
                setFormData({
                    workEmail: '',
                    firstName: '',
                    lastName: '',
                    phone: '',
                    company: '',
                    employeesCount: ''
                });
                onClose();
            }, 2000);
        } catch (error) {
            console.error('Error submitting demo request:', error);
            setSuccessMessage('Failed to submit. Please try again.');
            setTimeout(() => setSuccessMessage(''), 3000);
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 sm:p-4 sm:p-6" onClick={onClose}>
            {/* Blurred background overlay */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={(e) => e.stopPropagation()}
                aria-hidden="true"
            ></div>

            {/* Close button - floating outside on desktop, inside on mobile */}
            <button
                onClick={onClose}
                className="sm:flex absolute top-6 right-6 w-10 h-10 bg-white hover:bg-gray-100 rounded-full flex items-center justify-center text-gray-600 transition-colors z-[102] shadow-lg"
                aria-label="Close dialog"
            >
                <FiX className="w-5 h-5" />
            </button>

            {/* Popup Content */}
            <div className="relative w-full h-screen sm:h-auto sm:max-w-[1100px] bg-white rounded-none sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row z-[101] max-h-screen sm:max-h-[90vh]" onClick={(e) => e.stopPropagation()}>

                {/* Left Side - Form */}
                <div className="w-full md:w-[45%] bg-blue-50 p-4 sm:p-6 md:p-8 lg:p-12 overflow-y-auto h-full max-[768px]:max-h-[100vh] min-[768px]:max-h-[90vh] md:max-h-none max-[768px]:flex max-[768px]:items-center">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5 max-w-md mx-auto">

                        <div className='min-[636px]:hidden'>
                            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-6 leading-tight">
                                Registration
                            </h2>

                            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-black/60 leading-relaxed">
                                Discover how our dental practice automation can transform your business and increase revenue on April 19, 2026.
                            </p>
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="workEmail" className="text-xs font-semibold text-gray-700">Work Email <span className="text-red-500">*</span></label>
                            <input
                                type="email"
                                id="workEmail"
                                name="workEmail"
                                required
                                value={formData.workEmail}
                                onChange={handleChange}
                                className="w-full h-11 px-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="firstName" className="text-xs font-semibold text-gray-700">First Name <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                required
                                value={formData.firstName}
                                onChange={handleChange}
                                className="w-full h-11 px-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="lastName" className="text-xs font-semibold text-gray-700">Last Name <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                required
                                value={formData.lastName}
                                onChange={handleChange}
                                className="w-full h-11 px-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="phone" className="text-xs font-semibold text-gray-700">Phone <span className="text-red-500">*</span></label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full h-11 px-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="company" className="text-xs font-semibold text-gray-700">Company <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                id="company"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                className="w-full h-11 px-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                            />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor="employeesCount" className="text-xs font-semibold text-gray-700">Number of Employees <span className="text-red-500">*</span></label>
                            <select
                                id="employeesCount"
                                name="employeesCount"
                                value={formData.employeesCount}
                                onChange={handleChange}
                                className="w-full h-11 px-3 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
                            >
                                <option value="" disabled>Select...</option>
                                <option value="1-10">1-10</option>
                                <option value="11-50">11-50</option>
                                <option value="51-200">51-200</option>
                                <option value="201-500">201-500</option>
                                <option value="501+">501+</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full py-3 mt-2 font-bold rounded-lg transition-all text-white ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                        >
                            {isLoading ? 'Submitting...' : 'Submit'}
                        </button>

                        {successMessage && (
                            <div className={`text-center text-sm py-2 px-3 rounded-md ${successMessage.includes('error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                {successMessage}
                            </div>
                        )}

                        <p className="text-xs text-gray-600 text-center leading-relaxed mt-2">
                            By submitting, I agree to the Privacy Policy and consent to be contacted about my inquiry via email, phone, or SMS.
                        </p>
                    </form>
                </div>

                {/* Right Side - Info */}
                <div className="max-[768px]:hidden w-full md:w-[55%] bg-gradient-to-br from-blue-600 to-blue-700 p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col justify-center text-white overflow-y-auto max-h-[90vh] md:max-h-none">
                    <div className="max-w-[440px]">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
                            Registration
                        </h2>

                        <p className="text-xs sm:text-sm md:text-base lg:text-lg text-blue-100 mb-6 sm:mb-8 lg:mb-12 leading-relaxed">
                            Discover how our dental practice automation can transform your business and increase revenue on April 19, 2026.
                        </p>

                        <ul className="space-y-2 sm:space-y-3 lg:space-y-4 mb-6 sm:mb-8 lg:mb-12">
                            <li className="flex items-start gap-2 sm:gap-3">
                                <svg className="w-4 sm:w-5 h-4 sm:h-5 text-blue-200 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-blue-50 text-xs sm:text-sm md:text-base">
                                    Live walkthrough of automation features for your practice
                                </span>
                            </li>
                            <li className="flex items-start gap-2 sm:gap-3">
                                <svg className="w-4 sm:w-5 h-4 sm:h-5 text-blue-200 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-blue-50 text-xs sm:text-sm md:text-base">
                                    Explore AI reception and revenue optimization strategies
                                </span>
                            </li>
                            <li className="flex items-start gap-2 sm:gap-3">
                                <svg className="w-4 sm:w-5 h-4 sm:h-5 text-blue-200 mt-1 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                <span className="text-blue-50 text-xs sm:text-sm md:text-base">
                                    Personalized recommendations for your practice
                                </span>
                            </li>
                        </ul>

                        <p className="text-xs sm:text-sm text-blue-200 border-t border-blue-500 pt-4 sm:pt-6">
                            🔒 Your information is secure and will never be shared. We respect your privacy.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}
