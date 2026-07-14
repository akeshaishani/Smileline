import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Career Growth & Job Search Support - CV Optimization & Interview Coaching",
    description:
        "Professional career advisory services to help you get hired. Expert CV optimization, interview preparation, career guidance, and workshops. UK tax calculator included. Get the support you need to land your dream job.",
    keywords: [
        "career advisory services",
        "CV optimization UK",
        "CV writing services",
        "interview preparation",
        "interview coaching",
        "career guidance UK",
        "job search help",
        "get hired faster",
        "career coaching",
        "professional development",
        "role readiness coaching",
        "career progression support",
        "job application help",
        "career workshops",
        "career webinars",
        "UK tax calculator",
        "salary calculator UK",
        "take home pay calculator",
        "career change support",
        "job hunting tips",
        "UK PAYE tax calculator",
        "UK net salary calculator",
        "Take home pay calculator UK",
        "Gross to net salary UK",
        "PAYE salary calculator UK",
        "Net pay calculator UK",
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
        title: "Career Growth & Job Search Support - smileLine",
        description:
            "Professional career advisory services to help you get hired. Expert CV optimization, interview preparation, and career guidance. Get the support you need to land your dream job.",
        url: "https://smilelineconsulting.co.uk/services/workforce",
        siteName: "smileLine",
        type: "website",
        locale: "en_GB",
        images: [
            {
                url: "/logo/horizontal.svg",
                width: 1200,
                height: 630,
                alt: "smileLine Career Growth Support",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        site: "@smileline",
        creator: "@smileline",
        title: "Career Growth & Job Search Support - smileLine",
        description:
            "Professional career advisory services. CV optimization, interview preparation, and career guidance to help you get hired faster.",
        images: [
            {
                url: "/logo/horizontal.svg",
                alt: "smileLine Career Support",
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
        canonical: "https://smilelineconsulting.co.uk/services/workforce",
    },
};

export default function WorkforceLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
