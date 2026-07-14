import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Dental Business Consulting - Practice Launch & Growth Support | smileLine",
    description:
        "Specialized consulting for dental practices. Expert guidance on practice setup, NHS/private contracts, CQC compliance, equipment procurement, and business planning for dentists launching or growing their practice. HTM 01-05 compliance support.",
    keywords: [
        "dental business consulting",
        "dental practice setup UK",
        "dentist business advisor",
        "dental practice launch support",
        "NHS dental contract support",
        "private dental practice setup",
        "CQC registration dental",
        "dental equipment procurement",
        "dental practice business plan",
        "dentist startup consultancy",
        "dental clinic setup UK",
        "dental practice management consulting",
        "new dental practice support",
        "dental business planning",
        "dentist entrepreneur support",
        "dental practice compliance",
        "dental surgery setup",
        "HTM 01-05 compliance",
        "dental practice financing",
        "dental practice advisory services",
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
        title: "Dental Business Consulting - Practice Launch & Growth Support",
        description:
            "Specialized consulting for dental practices. Expert guidance on practice setup, NHS/private contracts, CQC compliance, HTM 01-05, and equipment procurement for dentists.",
        url: "https://smilelineconsulting.co.uk/services/project-based",
        siteName: "smileLine",
        type: "website",
        locale: "en_GB",
        images: [
            {
                url: "/logo/horizontal.svg",
                width: 1200,
                height: 630,
                alt: "smileLine Dental Practice Consulting",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        site: "@smileline",
        creator: "@smileline",
        title: "Dental Practice Consulting - smileLine",
        description:
            "Specialized consulting for dental practices. CQC registration, NHS contracts, HTM 01-05 compliance, and practice launch support.",
        images: [
            {
                url: "/logo/horizontal.svg",
                alt: "smileLine Dental Consulting",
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
        canonical: "https://smilelineconsulting.co.uk/services/project-based",
    },
};

export default function ProjectBasedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
