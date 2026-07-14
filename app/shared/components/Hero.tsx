"use client";

import Image from "next/image";
import { useState } from "react";
import axios from "axios";

export default function Hero() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleBookCall = async () => {
        // Clear previous messages
        setMessage("");

        // Validation
        if (!email.trim()) {
            setMessage("Please enter your email address");
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setMessage("Please enter a valid email address");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/v1/apps/cms/9cad9c64-b139-4857-9dc8-bfb0d27d83f3/records`,
                {
                    email: email.trim(),
                    isContacted: false
                },
                {
                    headers: {
                        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
                        "Content-Type": "application/json"
                    },
                    timeout: 10000 // 10 second timeout
                }
            );

            // Success
            if (response.status === 200 || response.status === 201) {
                setMessage("Success! We'll contact you soon.");
                setEmail("");

                // Clear success message after 5 seconds
                setTimeout(() => {
                    setMessage("");
                }, 5000);
            }
        } catch (error) {
            console.error("Error booking call:", error);

            // Handle different error types
            if (axios.isAxiosError(error)) {
                if (error.response) {
                    // Server responded with error status
                    const status = error.response.status;

                    switch (status) {
                        case 400:
                            setMessage("Invalid email format. Please check and try again.");
                            break;
                        case 401:
                            setMessage("Authentication failed. Please contact support.");
                            break;
                        case 409:
                            setMessage("This email is already registered. We'll contact you soon.");
                            break;
                        case 429:
                            setMessage("Too many requests. Please try again later.");
                            break;
                        case 500:
                        case 502:
                        case 503:
                            setMessage("Server error. Please try again in a few moments.");
                            break;
                        default:
                            setMessage("Something went wrong. Please try again later.");
                    }
                } else if (error.request) {
                    // Request made but no response received
                    setMessage("Network error. Please check your connection and try again.");
                } else {
                    // Error in request setup
                    setMessage("Failed to send request. Please try again.");
                }
            } else {
                // Non-axios error
                setMessage("An unexpected error occurred. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    // Clear error message when user starts typing
    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (message && !message.includes("Success")) {
            setMessage("");
        }
    };

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-6 sm:space-y-8">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                        Hands-On Business & Operational Consultancy
                    </h1>

                    <p className="text-gray-600 text-base sm:text-lg">
                        Supporting start-ups and growing organisations to improve efficiency, performance, and leadership capability.
                    </p>

                    {/* Email Input */}
                    <div className="space-y-2">
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-2 max-w-md">
                            <input
                                type="email"
                                placeholder="Enter email to get started"
                                value={email}
                                onChange={handleEmailChange}
                                onKeyDown={(e) => e.key === "Enter" && handleBookCall()}
                                disabled={loading}
                                className="w-full sm:flex-1 px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
                            />
                            <button
                                onClick={handleBookCall}
                                disabled={loading}
                                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
                            >
                                {loading ? "Sending..." : "Book a Free Call"}
                            </button>
                        </div>
                        {message && (
                            <p className={`text-sm ${message.includes("Success") ? "text-green-600" : "text-red-600"}`}>
                                {message}
                            </p>
                        )}
                    </div>

                    {/* Stats */}
                    {/* <div className="flex gap-12 pt-4">
                        <div>
                            <div className="text-3xl font-bold">6,000+</div>
                            <div className="text-gray-600 text-sm mt-1">
                                Clients are using & it's<br />growing everyday
                            </div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold">240+</div>
                            <div className="text-gray-600 text-sm mt-1">
                                Businesses we are<br />consulting
                            </div>
                        </div>
                    </div> */}
                </div>

                {/* Right Image */}
                <div className="relative order-first lg:order-last">
                    <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] w-full rounded-lg overflow-hidden bg-gradient-to-br from-blue-50 to-slate-100">
                        {/* Placeholder for the business people image */}
                        <img src="/images/hero.png" alt="Business People" className="object-cover w-full h-full" />
                    </div>
                </div>
            </div>
        </section>
    );
}
