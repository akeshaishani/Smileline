import Link from "next/link";

interface Service {
  title: string;
  description: string;
  link?: string;
}

interface ServicesSectionProps {
  services: Service[];
  sectionLabel?: string;
  title: string;
  subtitle?: string;
  columns?: 2 | 3 | 4;
}

export default function ServicesSection({ services, sectionLabel = "Services", title, subtitle, columns = 3 }: ServicesSectionProps) {
  const gridColsClass = columns === 4 ? "lg:grid-cols-4" : columns === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold mb-2">{sectionLabel}</p>
          <h2 className="text-4xl font-bold mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-gray-600 max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Service Cards */}
        <div className={`grid md:grid-cols-2 ${gridColsClass} gap-8`}>
          {services.map((service, index) => (
            <div key={index} className="text-center p-6">
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                {service.description}
              </p>
              {service.link && (
                <Link href={service.link} className="text-blue-600 hover:text-blue-700 font-semibold text-sm">
                  Learn More
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
