import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SmileLine Consulting",
  description:
    "smileLine provides expert business consultancy services including HR advisory, workforce planning, recruitment, training & development, and financial advisory. Transform your business with professional management consulting and operational excellence.",
  keywords: [
    // smileLine Brand & Core
    "smileline",
    "smileLine consulting",
    "smileline consultancy",
    "smileline business consulting",
    "smileline hr solutions",
    "smileline advisory",
    "smileline services",

    // Business Consultancy
    "business consultancy",
    "business consulting services",
    "business management consultancy",
    "business advisory services",
    "business consulting firm",
    "professional business consultant",
    "business operations consultancy",
    "business strategy consulting",
    "management consulting services",
    "business process consulting",
    "operational consultancy",
    "business improvement consulting",
    "practice management advisory",
    "business optimization consultancy",

    // HR & Workforce Solutions
    "hr consultancy",
    "hr consulting services",
    "human resources consulting",
    "hr advisory services",
    "workforce consultancy",
    "hr policy development",
    "workforce planning services",
    "hr management consulting",
    "employee relations consulting",
    "hr solutions provider",
    "workforce support services",
    "role design consulting",
    "performance management consulting",
    "hr frameworks",
    "people management consulting",

    // Recruitment & Onboarding
    "recruitment consultancy",
    "recruitment services",
    "hiring consultancy",
    "recruitment process support",
    "talent acquisition consulting",
    "recruitment solutions",
    "onboarding consultancy",
    "onboarding frameworks",
    "staff recruitment services",
    "employee retention consulting",
    "retention strategies",
    "talent management consulting",

    // Training & Development
    "training consultancy",
    "staff development services",
    "training programs",
    "corporate training services",
    "leadership development consulting",
    "management training",
    "employee training services",
    "capability building",
    "professional development consulting",
    "skills training consultancy",
    "compliance training",
    "operational training services",
    "team development programs",

    // Financial & Performance Advisory
    "financial advisory services",
    "performance consulting",
    "financial consultancy",
    "business financial advisory",
    "performance management services",
    "kpi consulting",
    "operational cost consulting",
    "efficiency consulting",
    "performance monitoring services",
    "growth planning consultancy",
    "sustainable growth consulting",
    "business performance advisory",

    // Operations & Process
    "operations consultancy",
    "process improvement consulting",
    "operational structure consulting",
    "workflow optimization",
    "systems improvement consultancy",
    "business process management",
    "operational efficiency consulting",
    "process optimization services",

    // Industry & Target Market
    "small business consultancy",
    "sme consulting services",
    "enterprise consultancy",
    "startup consulting services",
    "growing business consultancy",
    "professional services consulting",
    "healthcare consultancy",
    "practice consultancy",
    "clinic management consulting",
    "dental practice consultancy",

    // Service Types
    "management consulting",
    "advisory services",
    "consulting firm",
    "business advisor",
    "professional consulting",
    "expert consultancy",
    "consulting solutions",
    "business coaching",

    // Solutions & Outcomes
    "business transformation",
    "organizational development",
    "change management consulting",
    "business growth consulting",
    "operational excellence",
    "business optimization",
    "strategic planning consultancy",
    "business improvement",

    // Location-based (adjust as needed)
    "business consultancy australia",
    "hr consulting australia",
    "management consulting services",
  ],
  authors: [{ name: "smileLine", url: "https://smilelineconsulting.co.uk" }],
  creator: "smileLine",
  publisher: "smileLine",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://smilelineconsulting.co.uk"),
  openGraph: {
    title: "smileLine - Professional Business Consultancy Services",
    description:
      "Expert business consultancy, HR advisory, recruitment, training & development, and financial advisory services. Transform your business with smileLine.",
    url: "https://smilelineconsulting.co.uk",
    siteName: "smileLine",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "/logo/horizontal.svg",
        width: 1200,
        height: 630,
        alt: "smileLine - Professional Business Consultancy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@smileline",
    creator: "@smileline",
    title: "smileLine - Business Consultancy & HR Solutions",
    description:
      "Professional business consultancy services including HR advisory, recruitment, training & development, and financial advisory. Coming soon.",
    images: [
      {
        url: "/logo/horizontal.svg",
        alt: "smileLine Business Consultancy",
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
    canonical: "https://smilelineconsulting.co.uk",
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Favicon & Mobile Theme Color */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/logo/horizontal.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0d4c84" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "smileLine",
              alternateName: ["smileLine Consultancy", "smileLine Business Advisory"],
              url: "https://smilelineconsulting.co.uk",
              logo: "https://smilelineconsulting.co.uk/logo/horizontal.svg",
              description:
                "smileLine is a professional business consultancy firm specializing in HR advisory, workforce planning, recruitment, training & development, and financial advisory services. We help businesses optimize operations, improve performance, and achieve sustainable growth.",
              serviceType: [
                "Business Consultancy",
                "HR Consulting",
                "Recruitment Services",
                "Training & Development",
                "Financial Advisory",
              ],
              areaServed: {
                "@type": "Country",
                name: "Australia",
              },
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Business Consulting Services",
                itemListElement: [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Business & Operations Consultancy",
                      description:
                        "Business and practice management advisory, operational structure optimization, and process improvement services.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Human Resources & Workforce Support",
                      description:
                        "HR advisory and policy development, workforce planning, role design, and performance management frameworks.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Recruitment & Onboarding",
                      description:
                        "Recruitment process support, onboarding frameworks, and staff retention strategies.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Training & Staff Development",
                      description:
                        "Management and leadership development, staff training, capability building, and compliance-focused training programs.",
                    },
                  },
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Performance & Financial Advisory",
                      description:
                        "Operational cost and efficiency review, performance monitoring, KPI development, and sustainable growth planning.",
                    },
                  },
                ],
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "5.0",
                reviewCount: "48",
                bestRating: "5",
                worstRating: "1",
              },
              founder: {
                "@type": "Organization",
                name: "smileLine",
                url: "https://smilelineconsulting.co.uk",
              },
              sameAs: [
                "https://linkedin.com/company/smileline",
                "https://facebook.com/smileline",
                "https://twitter.com/smileline",
              ],
              knowsAbout: [
                "Business Management",
                "Human Resources",
                "Workforce Planning",
                "Recruitment",
                "Training and Development",
                "Financial Advisory",
                "Performance Management",
                "Operational Excellence",
              ],
              mainEntityOfPage: {
                "@type": "WebSite",
                name: "smileLine",
                alternateName: "smileLine Business Consultancy",
                url: "https://smilelineconsulting.co.uk",
                description:
                  "Professional business consultancy services - HR advisory, recruitment, training & development, and financial advisory. Transform your business with expert consulting.",
                potentialAction: {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: "https://smilelineconsulting.co.uk/search?q={search_term_string}",
                  },
                  "query-input": "required name=search_term_string",
                },
              },
            }),
          }}
        />
      </head>
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
