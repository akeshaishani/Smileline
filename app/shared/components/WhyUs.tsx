export default function WhyUs() {
    const features = [
        {
            title: "We believe clarity leads to better decisions and stronger businesses.",
            description: "Our team is built on trust, transparency, and accountability. We help your business succeed.",
            image: "/images/why/first.png"
        },
        {
            title: "Our solutions are grounded in real-world application, not theory.",
            description: "We understand your challenges and provide practical strategies that work in your business.",
            image: "/images/why/second.png"
        },
        {
            title: "We work as an extension of your team, not just consultants.",
            description: "We partner with you to create sustainable solutions and help you achieve lasting success.",
            image: "/images/why/third.png"
        }
    ];

    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <h2 className="text-4xl font-bold text-center mb-16">Why You Come To Us</h2>

                {/* Feature Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-gray-100 rounded-lg p-6">
                            <div className="mb-6">
                                <p className="text-gray-800 font-bold text-lg leading-relaxed mb-3">
                                    {feature.title}
                                </p>
                            </div>
                            {/* Image Placeholder */}
                            <div className="relative h-52 rounded-lg overflow-hidden bg-gray-200">
                                <img src={feature.image} alt={feature.title} className="object-cover w-full h-full" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
