import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact Us - smileLine Business Consultancy | Get in Touch",
    description:
        "Get in touch with smileLine for expert business consultancy services. Contact us for HR advisory, operations consulting, financial advisory, and more. Let's discuss how we can help transform your business.",
    keywords: [
        "contact business consultant",
        "get in touch smileline",
        "business consultancy enquiry",
        "consulting services contact",
        "HR consulting contact",
        "business advisory contact",
        "request consultation",
        "consulting firm contact",
        "business consulting enquiry",
        "professional consulting contact",
        "speak to business advisor",
        "consulting services Australia",
        "business transformation contact",
        "management consulting enquiry",
    ],
    openGraph: {
        title: "Contact smileLine - Business Consultancy Services",
        description:
            "Get in touch with smileLine for expert business consultancy. Let's discuss how we can help transform your business with our advisory services.",
        url: "https://smilelineconsulting.co.uk/contact-us",
        siteName: "smileLine",
        type: "website",
        locale: "en_GB",
        images: [
            {
                url: "/logo/horizontal.svg",
                width: 1200,
                height: 630,
                alt: "Contact smileLine Business Consultancy",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Contact smileLine - Expert Business Consultancy",
        description:
            "Get in touch for expert business consultancy services. Let's discuss how we can help transform your business.",
        images: ["/logo/horizontal.svg"],
    },
    alternates: {
        canonical: "https://smilelineconsulting.co.uk/contact-us",
    },
};

export default function ContactUsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
