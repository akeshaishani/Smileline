import Image from "next/image";
import Link from "next/link";
import { FaLinkedin, FaFacebook, FaInstagram, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-slate-900 py-6 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-4">
                    {/* Logo and Social */}
                    <div>
                        <div className="mb-4">
                            <Image
                                src="/logo/horizontal-dark.svg"
                                alt="SmileLine"
                                width={120}
                                height={40}
                                className="h-8 w-auto"
                            />
                        </div>
                        <p className="text-gray-400 text-sm mb-4">
                            Guiding businesses to achieve clarity, efficiency, and sustainable growth.
                        </p>
                        <div className="flex gap-4">
                            <Link href="https://www.linkedin.com/company/smileline-consulting" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                                <FaLinkedin className="w-5 h-5" />
                            </Link>
                            <Link href="https://www.facebook.com/profile.php?id=61586031777528" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                                <FaFacebook className="w-5 h-5" />
                            </Link>
                            <Link href="https://www.instagram.com/smileline_consulting/" target="_blank" className="text-gray-400 hover:text-white transition-colors">
                                <FaInstagram className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/services" className="text-gray-400 hover:text-white text-sm transition-colors">
                                    Services
                                </Link>
                            </li>
                            <li>
                                <Link href="/packages" className="text-gray-400 hover:text-white text-sm transition-colors">
                                    Packages
                                </Link>
                            </li>
                            <li>
                                <Link href="/about-us" className="text-gray-400 hover:text-white text-sm transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact-us" className="text-gray-400 hover:text-white text-sm transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Services</h3>
                        <ul className="space-y-2">
                            <li>
                                <span className="text-gray-400 text-sm transition-colors">
                                    Business & Operations
                                </span>
                            </li>
                            <li>
                                <span className="text-gray-400 text-sm transition-colors">
                                    HR
                                </span>
                            </li>
                            <li>
                                <span className="text-gray-400 text-sm transition-colors">
                                    Recruitment
                                </span>
                            </li>
                            <li>
                                <span className="text-gray-400 text-sm transition-colors">
                                    People Management
                                </span>
                            </li>
                            <li>
                                <span className="text-gray-400 text-sm transition-colors">
                                    Financial Advisory
                                </span>
                            </li>
                            <li>
                                <span className="text-gray-400 text-sm transition-colors">
                                    Marketing
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Contact</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="mailto:info@smilelineconsulting.co.uk" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2">
                                    <FaEnvelope className="w-4 h-4" />
                                    <span>info@smilelineconsulting.co.uk</span>
                                </Link>
                            </li>
                            <li>
                                <Link href="tel:+447869617655" className="text-gray-400 hover:text-white text-sm transition-colors flex items-center gap-2">
                                    <FaPhoneAlt className="w-4 h-4" />
                                    <span>+44 (78) 6961 7655</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        Copyright © {new Date().getFullYear()} SmileLine. All Rights Reserved
                    </p>
                    <p className="text-gray-400 text-sm">
                        Design & Development by <Link href="https://fitwin.co" target="_blank" className="text-cyan-400 hover:text-cyan-300 transition-colors">Fitwin</Link> Powerd by <Link href="https://pepcut.com" target="_blank" className="text-cyan-400 hover:text-cyan-300 transition-colors">PepCut</Link>
                    </p>
                </div>
            </div>
        </footer>
    );
}