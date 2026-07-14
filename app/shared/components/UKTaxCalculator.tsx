"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FiInfo, FiX } from "react-icons/fi";

export default function UKTaxCalculator() {
    const [salary, setSalary] = useState<string>("");
    const [error, setError] = useState<string>("");
    const router = useRouter();

    const formatNumberWithCommas = (value: string) => {
        // Remove all non-digit characters
        const numericValue = value.replace(/\D/g, '');

        // Add commas
        if (numericValue === '') return '';
        return new Intl.NumberFormat('en-GB').format(parseInt(numericValue));
    };

    const handleSalaryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        const formattedValue = formatNumberWithCommas(inputValue);
        setSalary(formattedValue);
    };

    const handleCalculate = () => {
        // Remove commas before parsing
        const numericSalary = salary.replace(/,/g, '');
        const grossSalary = parseFloat(numericSalary);

        if (isNaN(grossSalary) || grossSalary <= 0) {
            setError("Please enter a valid salary amount");
            return;
        }

        setError("");
        
        // Navigate to calculator page with salary as query parameter
        router.push(`/services/workforce/calculator?salary=${numericSalary}`);
    };

    return (
        <section className="py-16 max-md:pb-0 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                        PAYE Tax Calculator
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Calculate your take-home pay after income tax and National Insurance contributions
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-lg p-8">
                        {/* Error Message */}
                        {error && (
                            <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start justify-between">
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mt-0.5">
                                        <span className="text-red-600 text-xs font-bold">!</span>
                                    </div>
                                    <p className="text-sm text-red-800 font-medium">{error}</p>
                                </div>
                                <button
                                    onClick={() => setError("")}
                                    className="text-red-400 hover:text-red-600 transition-colors"
                                >
                                    <FiX size={18} />
                                </button>
                            </div>
                        )}

                        {/* Input Section */}
                        <div className="mb-8">
                            <label htmlFor="salary" className="block text-sm font-semibold text-gray-700 mb-2">
                                Annual Gross Salary (£)
                            </label>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <input
                                    type="text"
                                    id="salary"
                                    value={salary}
                                    onChange={handleSalaryChange}
                                    placeholder="e.g., 45,000"
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg"
                                    onKeyPress={(e) => e.key === 'Enter' && handleCalculate()}
                                />
                                <button
                                    onClick={handleCalculate}
                                    className="w-full sm:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
                                >
                                    Calculate
                                </button>
                            </div>
                        </div>

                        {/* Info Banner */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                            <FiInfo className="text-blue-600 flex-shrink-0 mt-0.5" size={20} />
                            <div className="flex-1">
                                <p className="text-sm text-blue-800">
                                    This calculator uses UK tax rates for the 2025/2026 tax year. Personal allowance: £12,570.
                                    Rates: 20% (basic), 40% (higher), 45% (additional).
                                </p>
                                <a
                                    href="https://www.gov.uk/estimate-income-tax"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 font-medium mt-2 underline"
                                >
                                    Visit official UK Government tax calculator
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
