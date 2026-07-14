export default function FAQSkeleton() {
    return (
        <div className="divide-y divide-gray-200 max-w-2xl mx-auto animate-pulse">
            {[...Array(6)].map((_, index) => (
                <div key={index} className="py-5">
                    <div className="flex items-start justify-between">
                        <div className="flex-1 pr-8">
                            <div className="h-5 bg-gray-200 rounded w-3/4 mb-2"></div>
                        </div>
                        <div className="w-6 h-6 bg-gray-200 rounded-full flex-shrink-0"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}
