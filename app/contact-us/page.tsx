"use client";

import Image from "next/image";
import SharedLayout from "../shared/layouts/Layout";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import { useState, FormEvent } from "react";
import axios from "axios";

export default function ContactUsPage() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        companyName: "",
        email: "",
        phoneNumber: "",
        postCode: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<{
        type: "success" | "error" | null;
        message: string;
    }>({ type: null, message: "" });

    const handleInputChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ type: null, message: "" });

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/v1/apps/cms/282b8b03-fbff-4c61-8d20-8f2a00e0046c/records`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
                        "Content-Type": "application/json",
                    },
                }
            );

            setSubmitStatus({
                type: "success",
                message: "Thank you! Your message has been sent successfully.",
            });
            setFormData({
                firstName: "",
                lastName: "",
                companyName: "",
                email: "",
                phoneNumber: "",
                postCode: "",
                message: "",
            });
        } catch (error) {
            setSubmitStatus({
                type: "error",
                message: "Failed to send message. Please try again later.",
            });
            console.error("Form submission error:", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <SharedLayout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Left Side - Hero */}
                    <div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
                            Love to hear from you,
                            <span className="block">Get in touch</span>
                        </h1>

                        <p className="text-gray-600 text-sm mb-8">
                            Guiding businesses to achieve clarity, efficiency, and sustainable growth.
                        </p>

                        <div className="rounded-2xl overflow-hidden">
                            <Image
                                src="/images/contact.png"
                                alt="Contact us"
                                width={600}
                                height={400}
                                className="w-full h-auto object-cover"
                            />
                        </div>
                    </div>

                    {/* Right Side - Form */}
                    <div>
                        <div className="mb-6">
                            <p className="text-blue-600 font-semibold text-sm mb-2">Contact us</p>
                            <h2 className="text-3xl font-bold text-gray-900 mb-2">Get in touch</h2>
                            <p className="text-gray-600 text-sm">
                                We'd love to hear from you. Please fill out this form.
                            </p>
                        </div>

                        <form className="space-y-6" onSubmit={handleSubmit}>
                            {/* Success/Error Message */}
                            {submitStatus.type && (
                                <div
                                    className={`p-4 rounded-lg ${submitStatus.type === "success"
                                            ? "bg-green-50 text-green-800 border border-green-200"
                                            : "bg-red-50 text-red-800 border border-red-200"
                                        }`}
                                >
                                    {submitStatus.message}
                                </div>
                            )}

                            {/* Name Fields */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                                        First name
                                    </label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        placeholder="First name"
                                        required
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                                        Last name
                                    </label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        placeholder="Last name"
                                        required
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                                    />
                                </div>
                            </div>

                            {/* Company Name */}
                            <div>
                                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700 mb-2">
                                    Company name
                                </label>
                                <input
                                    type="text"
                                    id="companyName"
                                    name="companyName"
                                    value={formData.companyName}
                                    onChange={handleInputChange}
                                    placeholder="Company name"
                                    required
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    placeholder="you@company.com"
                                    required
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                                />
                            </div>

                            {/* Phone Number and Post Code */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phoneNumber"
                                        value={formData.phoneNumber}
                                        onChange={handleInputChange}
                                        placeholder="+44 (78) 0000 0000"
                                        required
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="postCode" className="block text-sm font-medium text-gray-700 mb-2">
                                        Postcode
                                    </label>
                                    <input
                                        type="text"
                                        id="postCode"
                                        name="postCode"
                                        value={formData.postCode}
                                        onChange={handleInputChange}
                                        placeholder="Postcode"
                                        required
                                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                                    />
                                </div>
                            </div>

                            {/* Message */}
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                                    Brief Description of Enquiry
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={4}
                                    required
                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none bg-white"
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                            >
                                {isSubmitting ? "Sending..." : "Send message"}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Contact Info Section */}
                <div className="mt-20 bg-slate-900 text-white py-16 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 rounded-2xl">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                            {/* Email Address */}
                            <div className="text-center md:text-left">
                                <div className="inline-flex items-center justify-center w-12 h-12 mb-4">
                                    <FaEnvelope className="w-6 h-6 text-blue-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-3">Email Address</h3>
                                <div className="space-y-1 text-gray-400 text-sm">
                                    <p>info@smilelineconsulting.co.uk</p>
                                </div>
                            </div>

                            {/* Call Us */}
                            <div className="text-center md:text-left md:border-l md:border-r md:border-gray-700 md:px-8">
                                <div className="inline-flex items-center justify-center w-12 h-12 mb-4">
                                    <FaPhoneAlt className="w-6 h-6 text-blue-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-3">Call Us</h3>
                                <div className="space-y-1 text-gray-400 text-sm">
                                    <p>+44 (78) 6961-7655</p>
                                </div>
                            </div>

                            {/* Location */}
                            <div className="text-center md:text-left">
                                <div className="inline-flex items-center justify-center w-12 h-12 mb-4">
                                    <FaMapMarkerAlt className="w-6 h-6 text-blue-400" />
                                </div>
                                <h3 className="text-lg font-semibold mb-3">United Kingdom - HQ</h3>
                                <div className="space-y-1 text-gray-400 text-sm">
                                    <p>Aylesbury, Buckinghamshire,</p>
                                    <p>HP21 8UJ</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </SharedLayout>
    );
}