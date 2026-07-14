'use client';

import SharedLayout from "../shared/layouts/Layout";
import { useState, useEffect } from "react";
import { FiCheck, FiZap, FiUsers, FiCalendar, FiTrendingUp, FiMonitor, FiSmile } from "react-icons/fi";
import { FaBrain, } from "react-icons/fa6";
import { IoLocationSharp } from "react-icons/io5";
import { FaArrowRightLong } from "react-icons/fa6";
import Link from "next/link";
import ContactFormModal from "../shared/components/ContactFormModal";
import DemoPopup from "./DemoPopup";

// Competitor Popup Component
function CompetitorPopup({ isOpen, onClose, onOpenDemo }: { isOpen: boolean; onClose: () => void; onOpenDemo: () => void }) {
    const [spotsLeft, setSpotsLeft] = useState(0);

    useEffect(() => {
        if (isOpen) {
            const savedSpots = localStorage.getItem('webinar_spotsLeft');
            if (savedSpots) {
                setSpotsLeft(parseInt(savedSpots, 10));
            }
        }
    }, [isOpen]);

    // Update spots when localStorage changes
    useEffect(() => {
        const interval = setInterval(() => {
            const savedSpots = localStorage.getItem('webinar_spotsLeft');
            if (savedSpots) {
                setSpotsLeft(parseInt(savedSpots, 10));
            }
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    if (!isOpen) return null;

    const handleSignUp = () => {
        onOpenDemo();
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm bg-opacity-50 z-[999] flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-pop-in p-3 sm:p-4 lg:p-8 space-y-4 sm:space-y-4 lg:space-y-6 relative max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-black/20 rounded-full text-white/60 text-sm hover:text-white text-xl sm:text-2xl w-7 sm:w-8 h-7 sm:h-8 flex items-center justify-center flex-shrink-0"
                >
                    ✕
                </button>

                {/* Icon/Badge */}
                <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto shadow-lg flex-shrink-0">
                    <span className="text-2xl sm:text-3xl">🔥</span>
                </div>

                {/* Heading */}
                <div className="text-center space-y-1 sm:space-y-3">
                    <h3 className="text-lg sm:text-2xl lg:text-2xl font-black text-gray-900">Don't Fall Behind!</h3>
                    <p className="text-gray-700 font-semibold text-xs sm:text-sm lg:text-base">Your competitors are already registering for the webinar</p>
                </div>

                <div className="flex justify-center gap-2">
                    <div className="border p-2 sm:p-4 w-fit h-fit rounded bg-blue-600 text-white font-boldrelative">
                        <p className="text-center w-full text-2xl sm:text-4xl">{spotsLeft}</p>
                        <p className="text-center w-full text-xs sm:text-sm">Spots Left</p>
                    </div>
                </div>

                {/* Body Text */}
                <div className="bg-blue-50 rounded-lg p-4 sm:p-3 lg:p-4 space-y-1 sm:space-y-2 text-center">
                    <p className="text-gray-800 font-semibold text-xs sm:text-sm">They're finding out what automation can do for your practice:</p>
                    <ul className="text-xs sm:text-sm text-gray-700 space-y-1 mt-2 sm:mt-3">
                        <li>✓ Increase practice sales and revenue</li>
                        <li>✓ Discover hidden growth opportunities</li>
                        <li>✓ Learn AI-powered transformation strategies</li>
                    </ul>
                </div>

                {/* CTA Button */}
                <button
                    onClick={handleSignUp}
                    className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-bold py-2 sm:py-4 px-4 sm:px-6 rounded-full transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
                >
                    Sign Up Now
                </button>

                {/* Footer Text */}
                <p className="text-xs text-center text-gray-500">
                    Webinar starts April 19, 2026 at 7:00 PM EST
                </p>
            </div>

            <style jsx>{`
                @keyframes popIn {
                    from {
                        opacity: 0;
                        transform: scale(0.8) translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }
                .animate-pop-in {
                    animation: popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
            `}</style>
        </div>
    );
}

// Type definitions
interface Notification {
    id: number;
    businessName: string;
    city: string;
}

interface Business {
    businessName: string;
    publicLogoUrl: string;
    city: string;
}

// Countdown Timer Component
function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            // Webinar date: Sunday, April 19, 2026 at 7:00 PM UK time
            const targetDate = new Date('2026-04-19T19:00:00').getTime();
            const now = new Date().getTime();
            const difference = targetDate - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex gap-2 sm:gap-4 lg:gap-8 items-center justify-center flex-wrap">
            <div>
                <div className="flex justify-center items-center border p-4 sm:p-6 lg:p-10 font-bold text-2xl sm:text-3xl lg:text-5xl text-blue-600 rounded bg-white">
                    <p>{String(timeLeft.days).padStart(2, '0')}</p>
                </div>
                <p className="text-gray-600 font-bold w-full text-center mt-1 sm:mt-2 text-xs sm:text-sm">Days</p>
            </div>

            <div>
                <div className="flex justify-center items-center border p-4 sm:p-6 lg:p-10 font-bold text-2xl sm:text-3xl lg:text-5xl text-blue-600 rounded bg-white">
                    <p>{String(timeLeft.hours).padStart(2, '0')}</p>
                </div>
                <p className="text-gray-600 font-bold w-full text-center mt-1 sm:mt-2 text-xs sm:text-sm">Hours</p>
            </div>

            <div>
                <div className="flex justify-center items-center border p-4 sm:p-6 lg:p-10 font-bold text-2xl sm:text-3xl lg:text-5xl text-blue-600 rounded bg-white">
                    <p>{String(timeLeft.minutes).padStart(2, '0')}</p>
                </div>
                <p className="text-gray-600 font-bold w-full text-center mt-1 sm:mt-2 text-xs sm:text-sm">Minutes</p>
            </div>

            <div>
                <div className="flex justify-center items-center border p-4 sm:p-6 lg:p-10 font-bold text-2xl sm:text-3xl lg:text-5xl text-blue-600 rounded bg-white">
                    <p>{String(timeLeft.seconds).padStart(2, '0')}</p>
                </div>
                <p className="text-gray-600 font-bold w-full text-center mt-1 sm:mt-2 text-xs sm:text-sm">Seconds</p>
            </div>
        </div>
    );
}

// Spots Left & Reservation Notifications Component (with existing UI)
function SpotsNotificationSystem({ businesses, onOpenDemo }: { businesses: Business[], onOpenDemo: () => void }) {
    const [spotsLeft, setSpotsLeft] = useState(0);
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [initialized, setInitialized] = useState(false);
    const [systemStartTime, setSystemStartTime] = useState<number | null>(null);
    const [randomTimeSeconds, setRandomTimeSeconds] = useState<number>(0);
    const [intervalPerSpot, setIntervalPerSpot] = useState<number>(0);
    const [firstIntervalDelay, setFirstIntervalDelay] = useState<number>(0);

    // Save spots to localStorage
    useEffect(() => {
        if (initialized && spotsLeft >= 1) {
            localStorage.setItem('webinar_spotsLeft', String(spotsLeft));
        }
    }, [spotsLeft, initialized]);

    // Save notifications to localStorage
    useEffect(() => {
        if (initialized) {
            localStorage.setItem('webinar_notifications', JSON.stringify(notifications));
        }
    }, [notifications, initialized]);

    // Save system timing info to localStorage
    useEffect(() => {
        if (initialized && systemStartTime && randomTimeSeconds && intervalPerSpot && firstIntervalDelay) {
            localStorage.setItem('webinar_systemStartTime', String(systemStartTime));
            localStorage.setItem('webinar_randomTimeSeconds', String(randomTimeSeconds));
            localStorage.setItem('webinar_intervalPerSpot', String(intervalPerSpot));
            localStorage.setItem('webinar_firstIntervalDelay', String(firstIntervalDelay));
        }
    }, [systemStartTime, randomTimeSeconds, intervalPerSpot, firstIntervalDelay, initialized]);

    useEffect(() => {
        // Check localStorage first
        const savedSpots = localStorage.getItem('webinar_spotsLeft');
        const savedNotifications = localStorage.getItem('webinar_notifications');
        const savedStartTime = localStorage.getItem('webinar_systemStartTime');
        const savedTimeSeconds = localStorage.getItem('webinar_randomTimeSeconds');
        const savedIntervalPerSpot = localStorage.getItem('webinar_intervalPerSpot');
        const savedFirstIntervalDelay = localStorage.getItem('webinar_firstIntervalDelay');

        let randomSpots: number;
        let timeSeconds: number;
        let startTime: number;
        let newIntervalPerSpot: number;
        let newFirstIntervalDelay: number;

        if (savedSpots && savedStartTime && savedTimeSeconds && savedIntervalPerSpot && savedFirstIntervalDelay) {
            // Use saved data
            randomSpots = parseInt(savedSpots, 10);
            timeSeconds = parseInt(savedTimeSeconds, 10);
            startTime = parseInt(savedStartTime, 10);
            newIntervalPerSpot = parseInt(savedIntervalPerSpot, 10);
            newFirstIntervalDelay = parseInt(savedFirstIntervalDelay, 10);

            if (savedNotifications) {
                const parsed = JSON.parse(savedNotifications);
                setNotifications(parsed);
            }
        } else {
            // Initialize new session
            randomSpots = Math.floor(Math.random() * 6) + 10; // 10-15 spots
            timeSeconds = Math.floor(Math.random() * 541) + 60; // 60-600 seconds (1m-10m)
            startTime = Date.now();

            // First spot reduces in 2-5 seconds
            newFirstIntervalDelay = Math.floor(Math.random() * 3001) + 2000; // 2-5 seconds

            // Calculate interval for remaining spots
            // Remaining time after first interval, divided by remaining spots
            const remainingTimeMs = (timeSeconds * 1000) - newFirstIntervalDelay;
            const remainingSpots = randomSpots - 1;
            newIntervalPerSpot = remainingSpots > 0 ? remainingTimeMs / remainingSpots : 0;
        }

        setSpotsLeft(randomSpots);
        setSystemStartTime(startTime);
        setRandomTimeSeconds(timeSeconds);
        setIntervalPerSpot(newIntervalPerSpot);
        setFirstIntervalDelay(newFirstIntervalDelay);
        setInitialized(true);
    }, []);

    // Interval to decrease spots and show notifications
    useEffect(() => {
        if (!initialized || firstIntervalDelay === 0 || intervalPerSpot === 0 || spotsLeft <= 1) return;

        let isFirstSpot = true;

        const interval = setInterval(() => {
            setSpotsLeft((prev) => {
                // Stop decreasing when we reach 1 spot
                if (prev <= 1) {
                    return prev;
                }

                const newCount = prev - 1;

                // Add a random business notification
                const randomBusiness = businesses[Math.floor(Math.random() * businesses.length)];
                const newNotification = {
                    id: Date.now(),
                    businessName: randomBusiness.businessName,
                    city: randomBusiness.city,
                };

                setNotifications((prev) => {
                    const updated = [...prev, newNotification];
                    // Keep only last 4 notifications visible
                    return updated.slice(-4);
                });

                return newCount;
            });
        }, firstIntervalDelay);

        // Change interval after first spot
        const firstTimeout = setTimeout(() => {
            clearInterval(interval);

            // Start regular interval for remaining spots
            const regularInterval = setInterval(() => {
                setSpotsLeft((prev) => {
                    if (prev <= 1) {
                        return prev;
                    }

                    const newCount = prev - 1;

                    const randomBusiness = businesses[Math.floor(Math.random() * businesses.length)];
                    const newNotification = {
                        id: Date.now(),
                        businessName: randomBusiness.businessName,
                        city: randomBusiness.city,
                    };

                    setNotifications((prev) => {
                        const updated = [...prev, newNotification];
                        return updated.slice(-4);
                    });

                    return newCount;
                });
            }, intervalPerSpot);

            return () => clearInterval(regularInterval);
        }, firstIntervalDelay);

        return () => {
            clearInterval(interval);
            clearTimeout(firstTimeout);
        };
    }, [businesses, initialized, firstIntervalDelay, intervalPerSpot]);

    if (!initialized) return null;

    return (
        <div className="fixed bottom-4 right-4 space-y-4 z-50">
            {/* Notification - secured a Spot */}
            <div className="max-[1408px]:hidden max-h-[281px] max-w-[350px] overflow-hidden space-y-4">
                {notifications.map((notification, index) => (
                    <div
                        key={notification.id}
                        className="bg-white border border-gray-300 rounded p-2 px-4 animate-fade-in"
                        style={{
                            animationDelay: `${index * 0.2}s`,
                        }}
                    >
                        <p className="text-sm"><span className="font-bold">{notification.businessName}</span> secured a Spot</p>
                        <p className="flex items-center gap-1 text-sm text-gray-600 ml-[-2px]"><IoLocationSharp /> {notification.city}</p>
                    </div>
                ))}
            </div>

            {/* Spots Left Counter */}
            <div className="flex justify-end gap-2">
                <div className="border p-3 sm:p-4 w-fit h-fit rounded bg-blue-600 text-white font-bold shadow-lg relative">
                    <p className="text-center w-full text-2xl sm:text-3xl lg:text-4xl">{spotsLeft}</p>
                    <p className="text-center w-full text-xs sm:text-sm">Spots Left</p>

                    {spotsLeft === 1 && (
                        <div className="max-[1408px]:hidden flex items-center gap-2 sm:gap-3 absolute left-[-260px] sm:left-[-280px] top-[20px] sm:top-[24px]">
                            <button
                                onClick={onOpenDemo}
                                className="w-[200px] sm:w-[220px] py-2 sm:py-3 rounded-full font-bold text-white text-sm sm:text-base bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 duration-300 font-roboto animate-pop-out shadow-lg hover:shadow-2xl"
                            >
                                Claim Your Last Spot
                            </button>
                            <FaArrowRightLong className="text-blue-600 text-2xl sm:text-3xl lg:text-4xl animate-pulse-arrow" />
                        </div>
                    )}
                </div>
            </div>

            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fadeIn 0.3s ease-out;
                }

                @keyframes popOut {
                    0% {
                        opacity: 0;
                        transform: scale(0.5) translateY(-10px);
                    }
                    50% {
                        transform: scale(1.05) translateY(0);
                    }
                    100% {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }
                .animate-pop-out {
                    animation: popOut 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
                }

                @keyframes pulseArrow {
                    0%, 100% {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    50% {
                        transform: translateX(8px);
                        opacity: 0.7;
                    }
                }
                .animate-pulse-arrow {
                    animation: pulseArrow 1.5s ease-in-out infinite;
                }
            `}</style>
        </div>
    );
}

export default function WebinarPage() {
    const [showModal, setShowModal] = useState(false);
    const [showCompetitorPopup, setShowCompetitorPopup] = useState(false);
    const [showDemoPopup, setShowDemoPopup] = useState(false);

    // Check for signup query parameter and open demo popup
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const searchParams = new URLSearchParams(window.location.search);
            if (searchParams.get('signup') === 'true') {
                setShowDemoPopup(true);
            }
        }
    }, []);

    // Auto-trigger competitor popup after page load delay (only if demo popup not open)
    useEffect(() => {
        const timer = setTimeout(() => {
            if (!showDemoPopup) {
                setShowCompetitorPopup(true);
            }
        }, 5000); // 5 second delay

        return () => clearTimeout(timer);
    }, [showDemoPopup]);

    const business = [
        { "businessName": "Zental Dental", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Alkali Dental Studios Putney", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Forest & Ray Dental Practice", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Smile Clinic Group", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Condor Dent", "publicLogoUrl": "", "city": "London" },
        { "businessName": "1A Orthodontics", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Anna House Dental Clinic", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Apple Dental Care", "publicLogoUrl": "", "city": "London" },
        { "businessName": "UK Smile", "publicLogoUrl": "", "city": "London" },
        { "businessName": "UK Dental Specialists", "publicLogoUrl": "", "city": "London" },

        { "businessName": "Pure Dental Center", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Elite Dental Surgery", "publicLogoUrl": "", "city": "London" },
        { "businessName": "The Kensington Clinic", "publicLogoUrl": "", "city": "London" },
        { "businessName": "One To One Dental Clinic", "publicLogoUrl": "", "city": "London" },
        { "businessName": "EndoCare", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Gardens Dental Centre", "publicLogoUrl": "", "city": "Richmond" },
        { "businessName": "Harley Street Dental Studio", "publicLogoUrl": "", "city": "London" },
        { "businessName": "London Smile Clinic", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Smilepod", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Baker Street Dental Clinic", "publicLogoUrl": "", "city": "London" },

        { "businessName": "Hermes London Dental Clinic", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Bow Lane Dental Group", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Pearl Smile Dental Group", "publicLogoUrl": "", "city": "Manchester" },
        { "businessName": "Bespoke Dental", "publicLogoUrl": "", "city": "Reading" },
        { "businessName": "iCare Dental", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Smileworks", "publicLogoUrl": "", "city": "Liverpool" },
        { "businessName": "3 Step Smiles Dental Practice", "publicLogoUrl": "", "city": "Liverpool" },
        { "businessName": "Eden Dental", "publicLogoUrl": "", "city": "Doncaster" },
        { "businessName": "London Centre for Implant and Aesthetic Dentistry", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Ware Centre of Dental Excellence", "publicLogoUrl": "", "city": "Ware" },

        { "businessName": "Regency House Dental Clinic", "publicLogoUrl": "", "city": "St Albans" },
        { "businessName": "Three Shires Hospital Dental", "publicLogoUrl": "", "city": "Northampton" },
        { "businessName": "Manchester Dental Care", "publicLogoUrl": "", "city": "Manchester" },
        { "businessName": "Birmingham Smile Clinic", "publicLogoUrl": "", "city": "Birmingham" },
        { "businessName": "Leeds City Dental Care", "publicLogoUrl": "", "city": "Leeds" },
        { "businessName": "Glasgow Dental Centre", "publicLogoUrl": "", "city": "Glasgow" },
        { "businessName": "Cardiff Dental Clinic", "publicLogoUrl": "", "city": "Cardiff" },
        { "businessName": "Bristol Dental Practice", "publicLogoUrl": "", "city": "Bristol" },
        { "businessName": "Sheffield Dental Care", "publicLogoUrl": "", "city": "Sheffield" },
        { "businessName": "Nottingham Dental Clinic", "publicLogoUrl": "", "city": "Nottingham" },

        { "businessName": "Leicester Dental Practice", "publicLogoUrl": "", "city": "Leicester" },
        { "businessName": "Coventry Dental Centre", "publicLogoUrl": "", "city": "Coventry" },
        { "businessName": "Derby Dental Care", "publicLogoUrl": "", "city": "Derby" },
        { "businessName": "Brighton Dental Clinic", "publicLogoUrl": "", "city": "Brighton" },
        { "businessName": "Oxford Dental Practice", "publicLogoUrl": "", "city": "Oxford" },
        { "businessName": "Cambridge Dental Centre", "publicLogoUrl": "", "city": "Cambridge" },
        { "businessName": "Reading Dental Care", "publicLogoUrl": "", "city": "Reading" },
        { "businessName": "Milton Keynes Dental Practice", "publicLogoUrl": "", "city": "Milton Keynes" },
        { "businessName": "Luton Dental Clinic", "publicLogoUrl": "", "city": "Luton" },
        { "businessName": "Slough Dental Care", "publicLogoUrl": "", "city": "Slough" },

        { "businessName": "Watford Dental Centre", "publicLogoUrl": "", "city": "Watford" },
        { "businessName": "Guildford Dental Practice", "publicLogoUrl": "", "city": "Guildford" },
        { "businessName": "Woking Dental Care", "publicLogoUrl": "", "city": "Woking" },
        { "businessName": "Croydon Dental Clinic", "publicLogoUrl": "", "city": "Croydon" },
        { "businessName": "Kingston Dental Practice", "publicLogoUrl": "", "city": "Kingston" },
        { "businessName": "Romford Dental Care", "publicLogoUrl": "", "city": "Romford" },
        { "businessName": "Ilford Dental Centre", "publicLogoUrl": "", "city": "Ilford" },
        { "businessName": "Harrow Dental Practice", "publicLogoUrl": "", "city": "Harrow" },
        { "businessName": "Ealing Dental Clinic", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Hammersmith Dental Care", "publicLogoUrl": "", "city": "London" },

        { "businessName": "Chelsea Dental Studio", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Kensington Dental Care", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Fulham Dental Clinic", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Clapham Dental Practice", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Wimbledon Dental Care", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Richmond Dental Centre", "publicLogoUrl": "", "city": "Richmond" },
        { "businessName": "Twickenham Dental Clinic", "publicLogoUrl": "", "city": "Twickenham" },
        { "businessName": "Barnet Dental Practice", "publicLogoUrl": "", "city": "London" },
        { "businessName": "Enfield Dental Care", "publicLogoUrl": "", "city": "Enfield" },
        { "businessName": "Hounslow Dental Clinic", "publicLogoUrl": "", "city": "Hounslow" },

        { "businessName": "Southampton Dental Practice", "publicLogoUrl": "", "city": "Southampton" },
        { "businessName": "Portsmouth Dental Care", "publicLogoUrl": "", "city": "Portsmouth" },
        { "businessName": "Bournemouth Dental Clinic", "publicLogoUrl": "", "city": "Bournemouth" },
        { "businessName": "Plymouth Dental Care", "publicLogoUrl": "", "city": "Plymouth" },
        { "businessName": "Exeter Dental Practice", "publicLogoUrl": "", "city": "Exeter" },
        { "businessName": "Norwich Dental Clinic", "publicLogoUrl": "", "city": "Norwich" },
        { "businessName": "Ipswich Dental Care", "publicLogoUrl": "", "city": "Ipswich" },
        { "businessName": "Colchester Dental Centre", "publicLogoUrl": "", "city": "Colchester" },
        { "businessName": "Chelmsford Dental Practice", "publicLogoUrl": "", "city": "Chelmsford" },
        { "businessName": "Peterborough Dental Clinic", "publicLogoUrl": "", "city": "Peterborough" },

        { "businessName": "Hull Dental Care", "publicLogoUrl": "", "city": "Hull" },
        { "businessName": "York Dental Practice", "publicLogoUrl": "", "city": "York" },
        { "businessName": "Newcastle Dental Clinic", "publicLogoUrl": "", "city": "Newcastle" },
        { "businessName": "Sunderland Dental Care", "publicLogoUrl": "", "city": "Sunderland" },
        { "businessName": "Durham Dental Practice", "publicLogoUrl": "", "city": "Durham" },
        { "businessName": "Middlesbrough Dental Clinic", "publicLogoUrl": "", "city": "Middlesbrough" },
        { "businessName": "Blackpool Dental Care", "publicLogoUrl": "", "city": "Blackpool" },
        { "businessName": "Preston Dental Practice", "publicLogoUrl": "", "city": "Preston" },
        { "businessName": "Bolton Dental Clinic", "publicLogoUrl": "", "city": "Bolton" },
        { "businessName": "Wigan Dental Care", "publicLogoUrl": "", "city": "Wigan" }
    ]

    const automationBenefits = [
        {
            icon: <FiZap className="w-8 h-8" />,
            title: "Reduce Administrative Hours",
            description: "Eliminate 60%+ of manual scheduling and paperwork with AI-powered automation"
        },
        {
            icon: <FaBrain className="w-8 h-8" />,
            title: "AI Reception",
            description: "24/7 intelligent appointment booking, patient inquiries, and reminders—no staff required"
        },
        {
            icon: <FiCalendar className="w-8 h-8" />,
            title: "Zero Missed Appointments",
            description: "Automated confirmations and reminders reduce no-shows by up to 80%"
        },
        {
            icon: <FiUsers className="w-8 h-8" />,
            title: "Improved Patient Experience",
            description: "Instant booking availability, personalized communications, and seamless check-in"
        },
        {
            icon: <FiTrendingUp className="w-8 h-8" />,
            title: "Increase Revenue with Existing Clients",
            description: "Smart follow-ups and treatment recommendations boost revenue by 25-40%"
        },
        {
            icon: <FiMonitor className="w-8 h-8" />,
            title: "Website Optimization",
            description: "AI-enhanced website drives higher patient conversion rates with smart CTAs and forms"
        }
    ];

    const practiceImprovements = [
        {
            category: "Practice Efficiency",
            items: [
                "Automated appointment scheduling & rescheduling",
                "Digital form & consent management",
                "Instant patient recall system",
                "Automatic treatment reminders"
            ]
        },
        {
            category: "Appointment Optimization",
            items: [
                "Double-booking elimination & smart slots",
                "Patient prep time optimization",
                "Treatment plan automation",
                "Follow-up scheduling"
            ]
        },
        {
            category: "Revenue Growth",
            items: [
                "Upsell treatment packages automatically",
                "Retention & patient lifetime value tracking",
                "Referral management system",
                "Dynamic pricing optimization"
            ]
        },
        {
            category: "AI Reception & Engagement",
            items: [
                "Natural language processing for patient queries",
                "Multi-language support for diverse patients",
                "Instant insurance verification",
                "Personalized patient communications"
            ]
        }
    ];

    const websiteOptimizations = [
        "Smart chatbots for patient questions (no patient waits)",
        "Auto-detection of patient needs triggers personalized offers",
        "Strategic CTA placement increases bookings by 40%+",
        "Mobile-optimized forms reduce friction",
        "Real-time visitor tracking & behavior insights",
        "A/B testing for maximum conversion rates"
    ];

    const revenueStrategies = [
        {
            title: "Reminder & Re-engagement",
            value: "20%",
            description: "Automated recall for overdue treatments"
        },
        {
            title: "Treatment Upsells",
            value: "30%",
            description: "AI recommends complementary treatments"
        },
        {
            title: "Patient Retention",
            value: "35%",
            description: "Personalized follow-ups keep patients engaged"
        },
        {
            title: "Appointment Fill Rate",
            value: "50%",
            description: "Fewer cancellations, better scheduling"
        }
    ];

    return (
        <SharedLayout>
            {/* Competitor Popup - Auto-triggered */}
            <CompetitorPopup
                isOpen={showCompetitorPopup}
                onClose={() => setShowCompetitorPopup(false)}
                onOpenDemo={() => setShowDemoPopup(true)}
            />

            {/* Demo Popup */}
            <DemoPopup isOpen={showDemoPopup} onClose={() => setShowDemoPopup(false)} />

            {/* Spots Left Notifications System */}
            <SpotsNotificationSystem businesses={business} onOpenDemo={() => setShowDemoPopup(true)} />

            <main className="px-4 sm:px-6 lg:px-8">
                {/* Hero Section - Enhanced */}
                <div className="pt-2 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-5xl mx-auto">
                        {/* New Badge */}
                        <div className="flex justify-center mb-8">
                            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-3 py-2 rounded-full text-sm font-medium">
                                <span className="bg-white text-black px-2 py-0.5 rounded-full text-xs font-bold">New</span>
                                <span>Free Live Webinar</span>
                            </div>
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-center text-5xl sm:text-6xl lg:text-[90px]/24 font-bold text-slate-900 font-plus-jakarta tracking-tight">
                            Transform Your Dental
                            <br className="hidden sm:block" />
                            with{' '}
                            <span className="relative inline-block">
                                <span className="text-blue-600">Automation</span>
                                <svg
                                    className="absolute bottom-[-42px] left-0 w-full h-6 sm:h-8"
                                    viewBox="0 0 250 30"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                    style={{ overflow: 'visible' }}
                                >
                                    <defs>
                                        <linearGradient id="autopilotGradient" x1="0" y1="0" x2="1" y2="0">
                                            <stop offset="0%" stopColor="#2563eb" />
                                            <stop offset="100%" stopColor="#7c3aed" />
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M10,25 Q125,5 230,15"
                                        stroke="url(#autopilotGradient)"
                                        strokeWidth="5"
                                        strokeLinecap="round"
                                    />
                                    <circle cx="245" cy="17" r="3.5" fill="url(#autopilotGradient)" />
                                </svg>
                            </span>
                        </h1>

                        {/* Subheading */}
                        <p className="text-center text-lg sm:text-xl text-slate-600 mb-10 max-w-[800px] mx-auto leading-relaxed font-roboto pt-16">
                            Learn how top dental practices are automating scheduling, <span className="font-bold text-gray-900">increasing revenue by 40%</span>, and freeing up <span className="font-bold text-gray-900">20+ hours per week</span> without hiring more staff
                        </p>

                        {/* CTA Button */}
                        <div className="flex justify-center mb-8">
                            <button
                                onClick={() => setShowDemoPopup(true)}
                                className="px-8 py-3 sm:px-12 sm:py-4 rounded-full text-base sm:text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl flex items-center gap-2 font-roboto"
                            >
                                Claim Your Spot
                            </button>
                        </div>

                        <p className="text-center capitalize text-gray-600">on 19 April 2026 7:00 PM BST</p>

                        <div className="flex justify-center w-full my-8">
                            <CountdownTimer />
                        </div>
                    </div>
                </div>

                {/* What You'll Learn - Enhanced */}
                <section className="max-w-6xl mx-auto py-20 border-t border-gray-200">
                    <div className="text-center mb-16 space-y-3">
                        <span className="inline-block text-sm font-bold text-blue-600 uppercase tracking-wider">Transform Your Practice</span>
                        <h2 className="text-4xl sm:text-5xl font-black text-gray-900">What You'll Discover</h2>
                        <p className="text-gray-700 text-lg max-w-2xl mx-auto">
                            See exactly how automation unlocks your practice's full potential
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {automationBenefits.map((benefit, index) => (
                            <div key={index} className="group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-blue-400 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                                {/* Gradient overlay on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                                <div className="text-4xl text-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {benefit.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                                <p className="text-gray-700 group-hover:text-gray-900 transition-colors">{benefit.description}</p>

                                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-200 to-indigo-200 opacity-0 group-hover:opacity-10 rounded-full -mr-10 -mt-10 transition-opacity duration-300"></div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Practice Improvements - Enhanced */}
                <section className="max-w-6xl mx-auto py-6 sm:py-12 lg:py-20 min-[600px]:px-3 sm:px-4 lg:px-0">
                    <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl sm:rounded-3xl px-4 sm:px-8 lg:px-12 py-6 sm:py-12 lg:py-20 relative overflow-hidden shadow-2xl">
                        {/* Decorative elements */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -mr-48 -mt-48 hidden sm:block"></div>
                        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-5 rounded-full -ml-48 -mb-48 hidden sm:block"></div>

                        <div className="relative z-10 text-center mb-8 sm:mb-16 space-y-2 sm:space-y-3">
                            <span className="inline-block text-xs sm:text-sm font-bold text-blue-200 uppercase tracking-wider">Implementation Ready</span>
                            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white">How Automation Impacts Your Practice</h2>
                            <p className="text-blue-100 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed">
                                Concrete solutions you can implement immediately to transform operations
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 relative z-10">
                            {practiceImprovements.map((section, index) => (
                                <div key={index} className="bg-white bg-opacity-95 hover:bg-opacity-100 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg sm:shadow-xl hover:shadow-2xl transition-all duration-300 group">
                                    <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                                        <div className="w-10 sm:w-12 h-10 sm:h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg sm:rounded-xl flex-shrink-0 flex items-center justify-center text-white text-lg sm:text-xl font-bold">
                                            {index + 1}
                                        </div>
                                        <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">
                                            {section.category}
                                        </h3>
                                    </div>
                                    <ul className="space-y-2 sm:space-y-3">
                                        {section.items.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-2 sm:gap-3">
                                                <FiCheck className="w-4 sm:w-5 h-4 sm:h-5 text-green-500 flex-shrink-0 mt-0.5 sm:mt-1 font-bold" />
                                                <span className="text-xs sm:text-sm lg:text-base text-gray-700 group-hover:text-gray-900 transition-colors leading-snug">
                                                    {item}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Revenue Impact - Enhanced */}
                <section className="max-w-6xl mx-auto py-6 sm:py-12 lg:py-20">
                    <div className="text-center mb-6 sm:mb-12 lg:mb-16 space-y-2 sm:space-y-3">
                        <span className="inline-block text-xs sm:text-sm font-bold text-blue-600 uppercase tracking-wider">Proven Results</span>
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-900">Real Revenue Growth Numbers</h2>
                        <p className="text-gray-700 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
                            What forward-thinking practices are achieving right now
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                        {revenueStrategies.map((strategy, index) => (
                            <div key={index} className="group relative bg-gradient-to-br from-white to-gray-50 p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border-2 border-gray-200 hover:border-blue-500 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                                {/* Animated gradient on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>

                                <div className="relative z-10">
                                    <div className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2 sm:mb-3 leading-none">
                                        {strategy.value}
                                    </div>
                                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2">{strategy.title}</h3>
                                    <p className="text-xs sm:text-sm text-gray-600 group-hover:text-gray-700">{strategy.description}</p>

                                    <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200 group-hover:border-blue-300 transition-colors">
                                        <p className="text-xs font-semibold text-blue-600 group-hover:text-blue-700">📈 Average Client Results</p>
                                    </div>
                                </div>

                                {/* Decorative corner accent */}
                                <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-blue-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-tl-full"></div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Website Optimization - Enhanced */}
                <section className="max-w-6xl mx-auto py-6 sm:py-12 lg:py-20 px-3 sm:px-4 lg:px-0">
                    <div className="bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 rounded-2xl sm:rounded-3xl px-4 sm:px-8 lg:px-12 py-6 sm:py-12 lg:py-20 border-2 border-indigo-200">
                        <div className="text-center mb-6 sm:mb-12 lg:mb-16 space-y-2 sm:space-y-3">
                            <span className="inline-block text-xs sm:text-sm font-bold text-indigo-600 uppercase tracking-wider">Conversion Mastery</span>
                            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-900">Website Optimization for More Conversions</h2>
                            <p className="text-gray-700 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
                                Transform your website into an unstoppable appointment-booking machine
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
                            {websiteOptimizations.map((optimization, index) => (
                                <div key={index} className="group flex items-start gap-3 sm:gap-4 bg-white p-4 sm:p-6 rounded-lg sm:rounded-xl border-2 border-gray-200 hover:border-indigo-400 hover:shadow-lg hover:bg-gradient-to-br hover:from-white hover:to-indigo-50 transition-all duration-300">
                                    <div className="flex-shrink-0 mt-0.5">
                                        <div className="flex items-center justify-center h-8 sm:h-10 w-8 sm:w-10 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 group-hover:shadow-lg transition-shadow">
                                            <FiCheck className="text-white w-4 sm:w-6 h-4 sm:h-6 font-bold" />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-sm sm:text-base text-gray-900 font-semibold group-hover:text-indigo-700 transition-colors leading-snug">{optimization}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* AI Reception Deep Dive - Enhanced */}
                <section className="max-w-6xl mx-auto py-6 sm:py-12 lg:py-20 px-3 sm:px-4 lg:px-0">
                    <div className="text-center mb-6 sm:mb-12 lg:mb-16 space-y-2 sm:space-y-3">
                        <span className="inline-block text-xs sm:text-sm font-bold text-blue-600 uppercase tracking-wider">AI Innovation</span>
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-gray-900">The Future of Dental Reception</h2>
                        <p className="text-gray-700 text-sm sm:text-base lg:text-lg">AI that works 24/7, never sleeps, never complains, always converts</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-12 items-center">
                        <div className="space-y-3 sm:space-y-5 lg:space-y-8">
                            <div className="group flex gap-3 sm:gap-5 cursor-pointer">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-10 sm:h-14 w-10 sm:w-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 group-hover:shadow-lg transition-shadow shadow-md">
                                        <FaBrain className="text-white w-5 sm:w-7 h-5 sm:h-7" />
                                    </div>
                                </div>
                                <div className="group-hover:translate-x-2 transition-transform">
                                    <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1 sm:mb-2">Understand Patient Intent</h3>
                                    <p className="text-xs sm:text-sm text-gray-600 group-hover:text-gray-700 transition-colors leading-snug">AI analyzes patient messages to determine urgency and route appropriately. No lost context.</p>
                                </div>
                            </div>

                            <div className="group flex gap-3 sm:gap-5 cursor-pointer">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-10 sm:h-14 w-10 sm:w-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 group-hover:shadow-lg transition-shadow shadow-md">
                                        <FiCalendar className="text-white w-5 sm:w-7 h-5 sm:h-7" />
                                    </div>
                                </div>
                                <div className="group-hover:translate-x-2 transition-transform">
                                    <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1 sm:mb-2">Smart Availability Matching</h3>
                                    <p className="text-xs sm:text-sm text-gray-600 group-hover:text-gray-700 transition-colors leading-snug">Instant booking suggestions based on patient needs and open slots. Perfect scheduling every time.</p>
                                </div>
                            </div>

                            <div className="group flex gap-3 sm:gap-5 cursor-pointer">
                                <div className="flex-shrink-0">
                                    <div className="flex items-center justify-center h-10 sm:h-14 w-10 sm:w-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 group-hover:shadow-lg transition-shadow shadow-md">
                                        <FiUsers className="text-white w-5 sm:w-7 h-5 sm:h-7" />
                                    </div>
                                </div>
                                <div className="group-hover:translate-x-2 transition-transform">
                                    <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-1 sm:mb-2">Never Miss a Lead</h3>
                                    <p className="text-xs sm:text-sm text-gray-600 group-hover:text-gray-700 transition-colors leading-snug">Patients get instant responses, no more waiting. Watch your show-up rates skyrocket.</p>
                                </div>
                            </div>
                        </div>

                        <div className="relative mt-6 lg:mt-0">
                            <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl sm:rounded-3xl p-1 shadow-2xl">
                                <div className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 space-y-4 sm:space-y-6">
                                    {/* Patient Message */}
                                    <div className="space-y-2">
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">📱 Patient Message</p>
                                        <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-lg sm:rounded-2xl p-3 sm:p-4 border border-gray-200">
                                            <p className="text-xs sm:text-sm text-gray-900 font-semibold">"I have a painful toothache and need to see someone ASAP"</p>
                                        </div>
                                    </div>

                                    {/* Animation Arrow */}
                                    <div className="flex justify-center">
                                        <div className="text-center">
                                            <div className="text-blue-600 animate-bounce text-lg">↓</div>
                                            <p className="text-xs text-gray-500 mt-1">AI Analysis</p>
                                        </div>
                                    </div>

                                    {/* AI Response */}
                                    <div className="space-y-2">
                                        <p className="text-xs font-bold text-green-600 uppercase tracking-wider">🤖 AI Response - Instant</p>
                                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg sm:rounded-2xl p-3 sm:p-4 border-2 border-green-200">
                                            <p className="text-xs sm:text-sm text-gray-900 font-semibold mb-2 sm:mb-3">"I understand you're experiencing pain. I have urgent slots available:</p>
                                            <ul className="space-y-1 sm:space-y-2 mb-2 sm:mb-3">
                                                <li className="text-xs sm:text-sm text-gray-700 flex items-center gap-2">
                                                    <span className="text-green-600">✓</span> Today at 2:00 PM
                                                </li>
                                                <li className="text-xs sm:text-sm text-gray-700 flex items-center gap-2">
                                                    <span className="text-green-600">✓</span> Tomorrow at 9:00 AM
                                                </li>
                                            </ul>
                                            <p className="text-xs sm:text-sm text-gray-900 font-semibold">Which works best for you?"</p>
                                            <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-green-200 text-xs text-green-700 font-semibold">
                                                ✅ Appointment Booked in 2 Minutes
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl sm:rounded-3xl opacity-20 blur-2xl -z-10"></div>
                        </div>
                    </div>
                </section>

                {/* Key Takeaways - Enhanced */}
                <section className="max-w-6xl mx-auto my-6 sm:my-12 lg:my-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl px-4 sm:px-8 lg:px-12 py-6 sm:py-12 lg:py-24 relative overflow-hidden shadow-2xl">
                    {/* Animated background elements */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 opacity-10 rounded-full -mr-48 -mt-48 blur-3xl hidden sm:block"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500 opacity-10 rounded-full -ml-48 -mb-48 blur-3xl hidden sm:block"></div>

                    <div className="relative z-10 text-center mb-6 sm:mb-12 lg:mb-16 space-y-2 sm:space-y-3">
                        <span className="inline-block text-xs sm:text-sm font-bold text-blue-400 uppercase tracking-wider">Action Plan</span>
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white">You'll Learn Exactly How To</h2>
                        <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
                            Step-by-step strategies you can implement immediately
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 lg:gap-6 relative z-10">
                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-6 bg-white bg-opacity-5 hover:bg-opacity-10 rounded-lg sm:rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 backdrop-blur-sm">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg sm:rounded-full bg-gradient-to-br from-blue-400 to-blue-500 text-slate-900 font-bold text-sm sm:text-lg text-white">1</div>
                            </div>
                            <div className="transition-transform">
                                <h3 className="text-base sm:text-lg font-bold text-slate-600 mb-1 sm:mb-2  transition-colors">Eliminate Scheduling Chaos</h3>
                                <p className="text-slate-400 text-slate-600 transition-colors text-xs sm:text-sm">Step-by-step strategy to automate 70% of appointment management</p>
                            </div>
                        </div>

                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-6 bg-white bg-opacity-5 hover:bg-opacity-10 rounded-lg sm:rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 backdrop-blur-sm">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg sm:rounded-full bg-gradient-to-br from-indigo-400 to-indigo-500 text-slate-900 font-bold text-sm sm:text-lg text-white">2</div>
                            </div>
                            <div className="transition-transform">
                                <h3 className="text-base sm:text-lg font-bold text-slate-600 mb-1 sm:mb-2  transition-colors">Reduce No-Shows to 10%</h3>
                                <p className="text-slate-400 text-slate-600 transition-colors text-xs sm:text-sm">Proven confirmation and reminder sequences that actually work</p>
                            </div>
                        </div>

                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-6 bg-white bg-opacity-5 hover:bg-opacity-10 rounded-lg sm:rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 backdrop-blur-sm">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg sm:rounded-full bg-gradient-to-br from-cyan-400 to-cyan-500 text-slate-900 font-bold text-sm sm:text-lg text-white">3</div>
                            </div>
                            <div className="transition-transform">
                                <h3 className="text-sm sm:text-lg font-bold text-slate-600 mb-1 sm:mb-2 transition-colors">Boost Revenue from Existing Patients</h3>
                                <p className="text-slate-600 transition-colors text-xs sm:text-sm">Smart follow-up strategies that increase treatment acceptance</p>
                            </div>
                        </div>

                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-6 bg-white bg-opacity-5 hover:bg-opacity-10 rounded-lg sm:rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 backdrop-blur-sm">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg sm:rounded-full bg-gradient-to-br from-purple-400 to-purple-500 text-slate-900 font-bold text-sm sm:text-lg text-white">4</div>
                            </div>
                            <div className="transition-transform">
                                <h3 className="text-sm sm:text-lg font-bold text-slate-600 mb-1 sm:mb-2 transition-colors">Implement AI Reception</h3>
                                <p className="text-slate-600 transition-colors text-xs sm:text-sm">From setup to going live in under 2 weeks—comprehensive guide included</p>
                            </div>
                        </div>

                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-6 bg-white bg-opacity-5 hover:bg-opacity-10 rounded-lg sm:rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 backdrop-blur-sm">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg sm:rounded-full bg-gradient-to-br from-pink-400 to-pink-500 text-slate-900 font-bold text-sm sm:text-lg text-white">5</div>
                            </div>
                            <div className="transition-transform">
                                <h3 className="text-sm sm:text-lg font-bold text-slate-600 mb-1 sm:mb-2 transition-colors">Optimize for Conversions</h3>
                                <p className="text-slate-600 transition-colors text-xs sm:text-sm">Website changes that drive 40%+ more appointment requests</p>
                            </div>
                        </div>

                        <div className="group flex gap-3 sm:gap-4 p-4 sm:p-6 bg-white bg-opacity-5 hover:bg-opacity-10 rounded-lg sm:rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 backdrop-blur-sm">
                            <div className="flex-shrink-0">
                                <div className="flex items-center justify-center h-10 sm:h-12 w-10 sm:w-12 rounded-lg sm:rounded-full bg-gradient-to-br from-orange-400 to-orange-500 text-slate-900 font-bold text-sm sm:text-lg text-white">6</div>
                            </div>
                            <div className="transition-transform">
                                <h3 className="text-sm sm:text-lg font-bold text-slate-600 mb-1 sm:mb-2 transition-colors">Track & Scale Results</h3>
                                <p className="text-slate-600 transition-colors text-xs sm:text-sm">Dashboard metrics that show your ROI month-by-month</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section - Enhanced */}
                <section className="max-w-4xl mx-auto py-6 sm:py-12 lg:py-24 text-center">
                    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
                        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
                            Ready to Transform Your Practice?
                        </h2>
                        <p className="text-sm sm:text-base lg:text-xl text-gray-700 max-w-2xl mx-auto">
                            This free webinar is packed with actionable strategies designed specifically for dental practice owners and managers who want to work smarter, not harder.
                        </p>

                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-2xl p-4 sm:p-6 lg:p-8 inline-block">
                            <p className="text-xs sm:text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">✨ What's Included:</p>
                            <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:gap-4 text-left">
                                <p className="text-xs sm:text-sm text-gray-700">💡 Live Strategy Session</p>
                                <p className="text-xs sm:text-sm text-gray-700">🎯 Case Study Breakdown</p>
                                <p className="text-xs sm:text-sm text-gray-700">📋 Implementation Checklist</p>
                                <p className="text-xs sm:text-sm text-gray-700">💬 Live Q&A with Experts</p>
                            </div>
                        </div>

                        <div className="space-y-3 sm:space-y-4">
                            <button
                                onClick={() => setShowDemoPopup(true)}
                                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-5 rounded-xl font-bold text-sm sm:text-base lg:text-lg transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
                            >
                                Claim Your Free Spot Now
                            </button>
                            <p className="text-gray-600 text-xs sm:text-sm">⏳ Limited spots remaining • No credit card required • 100% value guaranteed</p>
                        </div>
                    </div>
                </section>

                {/* Trust Indicators - Enhanced */}
                <section className="max-w-6xl mx-auto py-6 sm:py-12 lg:py-20 border-t-2 border-gray-300">
                    <div className="text-center mb-6 sm:mb-12">
                        <span className="inline-block text-xs sm:text-sm font-bold text-blue-600 uppercase tracking-wider">Real Impact</span>
                        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 mt-2">Trusted by Hundreds of Practices</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-12">
                        <div className="group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 sm:p-6 lg:p-8 border-2 border-blue-100 hover:border-blue-400 hover:shadow-2xl transition-all text-center hover:scale-105">
                            <div className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2 sm:mb-3">500+</div>
                            <p className="text-gray-900 font-bold text-sm sm:text-base lg:text-lg">Dental Practices Transformed</p>
                            <p className="text-gray-600 text-xs sm:text-sm mt-1 sm:mt-2">Currently using AI automation</p>
                        </div>

                        <div className="group bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-4 sm:p-6 lg:p-8 border-2 border-emerald-100 hover:border-emerald-400 hover:shadow-2xl transition-all text-center hover:scale-105">
                            <div className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2 sm:mb-3">$2M+</div>
                            <p className="text-gray-900 font-bold text-sm sm:text-base lg:text-lg">Revenue Increased for Clients</p>
                            <p className="text-gray-600 text-xs sm:text-sm mt-1 sm:mt-2">In the last 12 months</p>
                        </div>

                        <div className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-4 sm:p-6 lg:p-8 border-2 border-purple-100 hover:border-purple-400 hover:shadow-2xl transition-all text-center hover:scale-105">
                            <div className="text-3xl sm:text-4xl lg:text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 sm:mb-3">1000+</div>
                            <p className="text-gray-900 font-bold text-sm sm:text-base lg:text-lg">Hours Saved Per Practice</p>
                            <p className="text-gray-600 text-sm mt-2">Every single month</p>
                        </div>
                    </div>
                </section>
            </main>

            {/* Contact Form Modal */}
            <ContactFormModal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
            />
        </SharedLayout>
    );
};