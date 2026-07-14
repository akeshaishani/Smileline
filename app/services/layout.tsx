import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Business Consulting Services - Strategy, Operations & Growth | smileLine",
    description:
        "Comprehensive business consulting services including operations, HR, financial advisory, accounting, technology, and marketing strategy. Expert guidance for startups and established businesses to boost efficiency, performance, and sustainable growth.",
    keywords: [
        "business consulting services",
        "business advisory UK",
        "operations consulting",
        "HR consulting services",
        "financial advisory services",
        "business strategy consulting",
        "management consulting UK",
        "startup consulting",
        "SME business consulting",
        "business efficiency consulting",
        "workforce planning services",
        "accounting services UK",
        "payroll services",
        "technology consulting",
        "IT advisory services",
        "marketing strategy consulting",
        "business growth consulting",
        "operational efficiency",
        "business performance consulting",
        "professional business services",
    ],
    authors: [{ name: "smileLine", url: "https://smilelineconsulting.co.uk" }],
    creator: "smileLine",
    publisher: "smileLine",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    openGraph: {
        title: "Business Consulting Services - Strategy, Operations & Growth",
        description:
            "Comprehensive consulting services for businesses. Expert guidance in operations, HR, finance, technology, and marketing. Helping startups and established businesses achieve sustainable growth.",
        url: "https://smilelineconsulting.co.uk/services",
        siteName: "smileLine",
        type: "website",
        locale: "en_GB",
        images: [
            {
                url: "/logo/horizontal.svg",
                width: 1200,
                height: 630,
                alt: "smileLine Business Consulting Services",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        site: "@smileline",
        creator: "@smileline",
        title: "Business Consulting Services - smileLine",
        description:
            "Comprehensive consulting services in operations, HR, finance, technology, and marketing. Expert guidance for business growth and efficiency.",
        images: [
            {
                url: "/logo/horizontal.svg",
                alt: "smileLine Consulting Services",
            },
        ],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    alternates: {
        canonical: "https://smilelineconsulting.co.uk/services",
    },
};

export default function ServicesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
