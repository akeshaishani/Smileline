import SharedLayout from "./shared/layouts/Layout";
import Hero from "./shared/components/Hero";
import StatsSection from "./shared/components/StatsSection";
import ServicesSection from "./shared/components/ServicesSection";
import CaseStudy from "./shared/components/CaseStudy";
import WhyUs from "./shared/components/WhyUs";
import CallToAction from "./shared/components/CallToAction";
import FAQ from "./shared/components/FAQ";

export default function Home() {
  const services = [
    {
        title: "Business & Operations",
        description: "Improving operational structure, efficiency, and execution. We help businesses run smarter and scale sustainably."
    },
    {
        title: "HR & Workforce",
        description: "Supporting people management, workforce planning, and leadership capability. We help build strong, effective teams."
    },
    {
        title: "Financial Advisory",
        description: "Strengthening financial insight, profitability, and performance. Our advice supports confident business decisions."
    },
    {
        title: "Accounting & Payroll Services",
        description: "Trusted accounting and payroll services with single point of contact. We ensure compliance, accuracy, and simplicity."
    },
    {
        title: "Technology & IT Advisory",
        description: "Strategic technology guidance aligned with business goals. We ensure systems support growth and efficiency."
    },
    {
        title: "Marketing Strategy & Visibility",
        description: "Clarifying market positioning and aligning marketing activity with growth goals. We help drive visibility and results."
    },
    {
        title: "Bespoke Project-Based Engagements",
        description: "Focused support for business set-up, launches, and performance reviews. Each project is carefully tailored to meet specific goals."
    },
    {
        title: "Workforce & Career Advisory",
        description: "Career guidance and professional development support. Helping individuals progress with clarity and confidence."
    }
  ];

  return (
    <SharedLayout>
      <Hero />
      <StatsSection />
      <ServicesSection
        services={services}
        title="Analytics that feels like it's from the future"
        subtitle="We support businesses at every stage — from launch through growth and optimisation — through flexible consultancy, project-based engagements, and professional advisory services."
        columns={4}
      />
      <CaseStudy />
      <WhyUs />
      <CallToAction />
      <FAQ />
    </SharedLayout>
  );
}
