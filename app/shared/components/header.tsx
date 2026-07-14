"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { HiMenu, HiX, HiChevronDown } from "react-icons/hi";

export default function Header() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsServicesDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const navItems = [
        { href: "/", label: "Home" },
    ];

    const navItemsAfterServices = [
        { href: "/packages", label: "Packages" },
        { href: "/about-us", label: "About Us" },
        { href: "/contact-us", label: "Contact Us" },
    ];

    const servicesItems = [
        { href: "/services", label: "Core Consulting" },
        { href: "/services/workforce", label: "Career Advisory" },
        { href: "/services/project-based", label: "Project Based Advisory" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md" : "bg-transparent"
                }`}
        >
            <div className="flex justify-between items-center p-4 w-full max-w-[1600px] mx-auto">
                <Link href="/" className="flex-shrink-0">
                    <Image
                        src="/logo/horizontal.svg"
                        alt="Logo"
                        width={150}
                        height={50}
                        className="w-[120px] h-auto sm:w-[150px]"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-8 font-semibold">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={pathname === item.href ? "text-blue-600" : "text-gray-700 hover:text-blue-600 transition-colors"}
                        >
                            {item.label}
                        </Link>
                    ))}

                    {/* Services Dropdown */}
                    <div className="relative" ref={dropdownRef}>
                        <button
                            onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                            className={`flex items-center gap-1 transition-colors ${pathname.startsWith("/services") ? "text-blue-600" : "text-gray-700 hover:text-blue-600"
                                }`}
                        >
                            Services
                            <HiChevronDown className={`w-4 h-4 transition-transform ${isServicesDropdownOpen ? "rotate-180" : ""}`} />
                        </button>

                        {isServicesDropdownOpen && (
                            <div className="absolute top-full mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2">
                                {servicesItems.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setIsServicesDropdownOpen(false)}
                                        className={`block px-4 py-2 transition-colors ${pathname === item.href
                                                ? "text-blue-600 bg-blue-50"
                                                : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {navItemsAfterServices.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={pathname === item.href ? "text-blue-600" : "text-gray-700 hover:text-blue-600 transition-colors"}
                        >
                            {item.label}
                        </Link>
                    ))}

                    <Link href="/book-a-call">
                        <button className="bg-blue-600 p-2 px-6 rounded text-white font-medium hover:bg-blue-700 transition-colors">
                            Book a Call
                        </button>
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="lg:hidden text-gray-700 hover:text-blue-600 transition-colors"
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <HiX className="w-8 h-8" /> : <HiMenu className="w-8 h-8" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <nav className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
                    <div className="flex flex-col p-4 space-y-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`py-2 px-4 rounded font-semibold transition-colors ${pathname === item.href
                                    ? "text-blue-600 bg-blue-50"
                                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}

                        {/* Services Dropdown in Mobile */}
                        <div>
                            <button
                                onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                                className={`w-full flex items-center justify-between py-2 px-4 rounded font-semibold transition-colors ${pathname.startsWith("/services")
                                        ? "text-blue-600 bg-blue-50"
                                        : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                                    }`}
                            >
                                Services
                                <HiChevronDown className={`w-5 h-5 transition-transform ${isServicesDropdownOpen ? "rotate-180" : ""}`} />
                            </button>

                            {isServicesDropdownOpen && (
                                <div className="mt-2 ml-4 space-y-2">
                                    {servicesItems.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => {
                                                setIsMobileMenuOpen(false);
                                                setIsServicesDropdownOpen(false);
                                            }}
                                            className={`block py-2 px-4 rounded text-sm transition-colors ${pathname === item.href
                                                    ? "text-blue-600 bg-blue-50"
                                                    : "text-gray-600 hover:text-blue-600 hover:bg-gray-50"
                                                }`}
                                        >
                                            {item.label}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        {navItemsAfterServices.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`py-2 px-4 rounded font-semibold transition-colors ${pathname === item.href
                                    ? "text-blue-600 bg-blue-50"
                                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}

                        <Link href="/book-a-call">
                            <button className="w-full bg-blue-600 p-3 rounded text-white font-medium hover:bg-blue-700 transition-colors">
                                Book a Call
                            </button>
                        </Link>
                    </div>
                </nav>
            )}
        </header>
    );
}