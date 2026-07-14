interface Step {
    number: number;
    title: string;
    subtitle: string;
    highlightWord: string;
}

const steps: Step[] = [
    {
        number: 1,
        title: "Discovery And Deep-Dive Review",
        subtitle: "And Deep-Dive Review",
        highlightWord: "Discovery"
    },
    {
        number: 2,
        title: "Clear objectives and KPI definition",
        subtitle: "and KPI definition",
        highlightWord: "Clear objectives"
    },
    {
        number: 3,
        title: "Hands-On Support And Implementation",
        subtitle: "and implementation",
        highlightWord: "Hands-On support"
    },
    {
        number: 4,
        title: "Regular Review, Insight, And Refinement",
        subtitle: "Insight, and refinement",
        highlightWord: "Regular review"
    }
];

export default function HowWeWork() {
    return (
        <section className="bg-slate-900 py-20 w-full">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">
                        How We Work
                    </h2>
                    <p className="text-gray-400 max-w-3xl mx-auto">
                        Learn how startups and enterprises thrive with Allon's world-class engineering teams, dedicated support and flexible scaling.
                    </p>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 min-[450px]:grid-cols-2 lg:grid-cols-4 gap-6">
                    {steps.map((step, index) => (
                        <div key={step.number} className="relative flex flex-col">
                            {/* Card */}
                            <div className="relative bg-slate-800 rounded-lg p-8 text-center flex-1 z-10">
                                <div className="text-3xl font-medium text-white mb-4">{step.number}</div>
                                <div className="text-cyan-400 font-semibold mb-2">{step.highlightWord}</div>
                                <div className="text-gray-300 text-sm">{step.subtitle}</div>
                            </div>

                            {/* Dotted Line Connector - only visible on lg screens with 4 cols */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-12 -right-3 w-6 h-0.5 border-t-2 border-dotted border-gray-600 z-0"></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
