import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "UK PAYE Tax Calculator 2024/2025 - Calculate Take-Home Pay & Income Tax | United Kingdom",
    description:
        "Free UK PAYE tax calculator for 2024/2025. Calculate your income tax, National Insurance, and take-home pay from employment, investment, business, and rental income. Accurate tax calculations with monthly and weekly breakdowns for UK residents.",
    keywords: [
        "UK PAYE tax calculator",
        "UK tax calculator 2024/2025",
        "income tax calculator UK",
        "National Insurance calculator",
        "take home pay calculator UK",
        "salary calculator UK",
        "net pay calculator",
        "gross to net salary UK",
        "UK tax rates 2024",
        "PAYE calculator",
        "tax liability calculator UK",
        "employment income tax",
        "dividend tax calculator UK",
        "self employment tax calculator",
        "rental income tax UK",
        "investment income tax",
        "pension tax calculator",
        "business income tax UK",
        "UK tax bands 2024",
        "personal allowance calculator",
        "effective tax rate calculator",
        "monthly salary calculator UK",
        "weekly pay calculator UK",
        "tax deductions calculator UK",
        "comprehensive tax calculator",
        "UK PAYE tax calculator",
        "UK net salary calculator",
        "Take home pay calculator UK",
        "Gross to net salary UK",
        "PAYE salary calculator UK",
        "Net pay calculator UK",
        "United Kingdom tax calculator",
        "England tax calculator",
        "Scotland tax calculator",
        "Wales tax calculator",
        "Northern Ireland tax calculator",
        "London tax calculator",
        "UK income tax estimator",
    ],
    authors: [{ name: "smileLine", url: "https://smilelineconsulting.co.uk" }],
    creator: "smileLine",
    publisher: "smileLine",
    formatDetection: {
        email: false,
        address: false,
        telephone: false,
    },
    other: {
        "geo.region": "GB",
        "geo.placename": "United Kingdom",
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
    openGraph: {
        title: "UK PAYE Tax Calculator 2024/2025 - Free Income Tax & NI Calculator",
        description:
            "Calculate your UK tax liability and take-home pay for 2024/2025. Comprehensive calculator for employment, investment, business, and rental income with instant results. For UK residents.",
        url: "https://smilelineconsulting.co.uk/services/workforce/calculator",
        siteName: "smileLine",
        type: "website",
        locale: "en_GB",
        countryName: "United Kingdom",
        images: [
            {
                url: "/logo/horizontal.svg",
                width: 1200,
                height: 630,
                alt: "smileLine UK PAYE Tax Calculator",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "UK PAYE Tax Calculator 2024/2025",
        description:
            "Free UK tax calculator for employment, investment, business and rental income. Calculate take-home pay instantly.",
        images: ["/logo/horizontal.svg"],
        creator: "@smileLine",
    },
    alternates: {
        canonical: "https://smilelineconsulting.co.uk/services/workforce/calculator",
    },
    category: "Finance & Tax",
};

export default function CalculatorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
