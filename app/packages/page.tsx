import SharedLayout from "../shared/layouts/Layout"
import PricingSection from "../shared/components/PricingSection";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Packages & Pricing - smileLine Business Consultancy Services",
    description:
        "Explore smileLine's flexible consultancy packages designed for businesses of all sizes. Choose from Starter, Growth, or Enterprise packages with tailored solutions for HR, operations, financial advisory, and more. Transparent pricing with scalable support.",
    keywords: [
        "business consultancy packages",
        "consulting service pricing",
        "business advisory packages",
        "SME consulting packages",
        "enterprise consulting services",
        "startup consultancy packages",
        "HR consulting pricing",
        "business consulting rates",
        "flexible consulting packages",
        "scalable business advisory",
        "consulting service plans",
        "professional consulting pricing",
        "business growth packages",
        "management consulting packages",
        "consulting service tiers",
    ],
    openGraph: {
        title: "Packages & Pricing - smileLine Consultancy Services",
        description:
            "Flexible consultancy packages for businesses of all sizes. From Starter to Enterprise - find the perfect solution for your business needs with transparent pricing.",
        url: "https://smilelineconsulting.co.uk/packages",
        siteName: "smileLine",
        type: "website",
        locale: "en_GB",
        images: [
            {
                url: "/logo/horizontal.svg",
                width: 1200,
                height: 630,
                alt: "smileLine Consultancy Packages & Pricing",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "smileLine Packages - Flexible Consultancy Solutions",
        description:
            "Explore our flexible consultancy packages designed for businesses of all sizes. Transparent pricing with scalable support.",
        images: ["/logo/horizontal.svg"],
    },
    alternates: {
        canonical: "https://smilelineconsulting.co.uk/packages",
    },
};

export default function PackagesPage() {
    return (
        <SharedLayout>
            <PricingSection />
        </SharedLayout>
    );
};