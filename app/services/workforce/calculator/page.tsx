"use client";

import SharedLayout from "@/app/shared/layouts/Layout";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import ContactFormModal from "@/app/shared/components/ContactFormModal";

interface TaxResults {
    totalIncome: number;
    totalDeductions: number;
    netIncome: number;
    incomeTax: number;
    nationalInsurance: number;
    studentLoanDeduction: number;
    postgraduateLoanDeduction: number;
    pensionDeduction: number;
    monthlyNet: number;
    weeklyNet: number;
    personalAllowance: number;
    taxableIncome: number;
}

function TaxCalculator() {
    const searchParams = useSearchParams();

    // Employment Income
    const [salaryIncome, setSalaryIncome] = useState<string>("");
    const [otherEmploymentIncome, setOtherEmploymentIncome] = useState<string>("");

    // Investment Income
    const [interestIncome, setInterestIncome] = useState<string>("");
    const [dividendIncome, setDividendIncome] = useState<string>("");
    const [dividendType, setDividendType] = useState<"taxable" | "exempt">("taxable");
    const [otherInvestmentIncome, setOtherInvestmentIncome] = useState<string>("");

    // Business Income
    const [businessIncome, setBusinessIncome] = useState<string>("");
    const [rentalIncome, setRentalIncome] = useState<string>("");

    // Other
    const [pensionIncome, setPensionIncome] = useState<string>("");
    const [otherIncome, setOtherIncome] = useState<string>("");

    // State Pension Age
    const [isOverStatePensionAge, setIsOverStatePensionAge] = useState<boolean>(false);

    // Additional optional questions
    const [taxCode, setTaxCode] = useState<string>("");
    const [isScottishTax, setIsScottishTax] = useState<boolean>(false);
    const [pensionContributions, setPensionContributions] = useState<string>("");
    const [studentLoanPlan, setStudentLoanPlan] = useState<string>("");
    const [postgraduateLoan, setPostgraduateLoan] = useState<boolean>(false);

    // UI State
    const [currentStep, setCurrentStep] = useState<"input" | "review" | "results">("input");
    const [editingField, setEditingField] = useState<string | null>(null);

    const [error, setError] = useState<string>("");
    const [results, setResults] = useState<TaxResults | null>(null);
    const [incomeType, setIncomeType] = useState<"monthly" | "annually">("annually");
    const [resultView, setResultView] = useState<"yearly" | "monthly" | "weekly">("yearly");
    const [showContactModal, setShowContactModal] = useState(false);

    const formatNumberWithCommas = (value: string) => {
        const numericValue = value.replace(/\D/g, '');
        if (numericValue === '') return '';
        return new Intl.NumberFormat('en-GB').format(parseInt(numericValue));
    };

    // Check for salary in URL params and pre-fill
    useEffect(() => {
        const salaryParam = searchParams.get('salary');
        if (salaryParam) {
            const formattedSalary = formatNumberWithCommas(salaryParam);
            setSalaryIncome(formattedSalary);
        }
    }, [searchParams]);

    const handleInputChange = (setter: (value: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const formattedValue = formatNumberWithCommas(e.target.value);
        setter(formattedValue);
    };

    const parseInput = (value: string): number => {
        const numericValue = value.replace(/,/g, '');
        const parsed = parseFloat(numericValue);
        return isNaN(parsed) ? 0 : parsed;
    };

    const calculateTax = () => {
        // Parse all inputs
        const salary = parseInput(salaryIncome);
        const otherEmployment = parseInput(otherEmploymentIncome);
        const interest = parseInput(interestIncome);
        const dividend = parseInput(dividendIncome);
        const otherInvestment = parseInput(otherInvestmentIncome);
        const business = parseInput(businessIncome);
        const rental = parseInput(rentalIncome);
        const pension = parseInput(pensionIncome);
        const other = parseInput(otherIncome);

        // Convert monthly to annual if needed
        const multiplier = incomeType === "monthly" ? 12 : 1;

        // Calculate total income (excluding exempt dividends)
        let totalIncome = (salary + otherEmployment + interest + otherInvestment + business + rental + pension + other) * multiplier;

        if (dividendType === "taxable") {
            totalIncome += dividend * multiplier;
        }

        if (totalIncome <= 0) {
            setError("Please enter at least one income amount");
            return;
        }

        setError("");

        // UK Tax Year 2025/2026
        let personalAllowance = 12570;
        const basicRateLimit = 50270;
        const higherRateLimit = 125140;

        // Calculate pension deduction first (entered as percentage of gross income)
        const pensionPercentage = parseFloat(pensionContributions) || 0;
        const pensionDeduction = Math.round((totalIncome * (pensionPercentage / 100)) * 100) / 100;

        // Adjust income for pension contributions (reduces taxable income)
        const incomeAfterPension = totalIncome - pensionDeduction;

        // Personal allowance is reduced by £1 for every £2 earned over £100,000
        if (incomeAfterPension > 100000) {
            const reduction = Math.floor((incomeAfterPension - 100000) / 2);
            personalAllowance = Math.max(0, personalAllowance - reduction);
        }

        // Dividend allowance
        const dividendAllowance = 500;

        // Income Tax Calculation
        let incomeTax = 0;
        let nationalInsurance = 0;

        // Non-dividend income (salary, employment, interest, business, rental, pension, other)
        const nonDividendIncome = (salary + otherEmployment + interest + otherInvestment + business + rental + pension + other) * multiplier;

        // Calculate taxable income after personal allowance
        const taxableIncome = Math.max(0, incomeAfterPension - personalAllowance);

        // Calculate income tax using PAYE monthly method (matches GOV.UK exactly)
        // This method calculates tax cumulatively month by month with proper rounding
        if (taxableIncome > 0) {
            const basicRateThreshold = 37700;
            const higherRateThreshold = 125140 - personalAllowance;

            // Calculate monthly PAYE tax (cumulative method)
            let totalTax = 0;
            let previousCumulativeTax = 0;

            for (let month = 1; month <= 12; month++) {
                // Cumulative income and allowance for this month
                const cumulativeGross = (incomeAfterPension / 12) * month;
                const cumulativePA = (personalAllowance / 12) * month;
                const cumulativeTaxable = Math.max(0, cumulativeGross - cumulativePA);

                // Calculate cumulative tax for this month (before rounding)
                let cumulativeTax = 0;
                if (cumulativeTaxable <= basicRateThreshold) {
                    cumulativeTax = cumulativeTaxable * 0.20;
                } else if (cumulativeTaxable <= higherRateThreshold) {
                    cumulativeTax = basicRateThreshold * 0.20 + (cumulativeTaxable - basicRateThreshold) * 0.40;
                } else {
                    cumulativeTax = basicRateThreshold * 0.20 +
                        (higherRateThreshold - basicRateThreshold) * 0.40 +
                        (cumulativeTaxable - higherRateThreshold) * 0.45;
                }

                // Calculate this month's tax (difference from previous cumulative)
                const monthlyTax = cumulativeTax - previousCumulativeTax;

                // Round to pence (this is the key to matching GOV.UK)
                const roundedMonthlyTax = Math.round(monthlyTax * 100) / 100;
                totalTax += roundedMonthlyTax;

                // Store unrounded cumulative for next month's calculation
                previousCumulativeTax = cumulativeTax;
            }
            incomeTax = totalTax;
        }

        // Calculate dividend tax if applicable
        if (dividendType === "taxable" && dividend > 0) {
            const annualDividend = dividend * multiplier;
            const taxableDividend = Math.max(0, annualDividend - dividendAllowance);

            // Determine tax band for dividends based on total income
            if (totalIncome <= basicRateLimit) {
                incomeTax += taxableDividend * 0.0875; // 8.75% basic rate
            } else if (totalIncome <= higherRateLimit) {
                const basicRateDividend = Math.max(0, Math.min(taxableDividend, basicRateLimit - nonDividendIncome));
                const higherRateDividend = taxableDividend - basicRateDividend;
                incomeTax += basicRateDividend * 0.0875 + higherRateDividend * 0.3375; // 33.75% higher rate
            } else {
                const basicRateDividend = Math.max(0, Math.min(taxableDividend, basicRateLimit - nonDividendIncome));
                const higherRateDividend = Math.max(0, Math.min(taxableDividend - basicRateDividend, higherRateLimit - nonDividendIncome - basicRateDividend));
                const additionalRateDividend = Math.max(0, taxableDividend - basicRateDividend - higherRateDividend);
                incomeTax += basicRateDividend * 0.0875 + higherRateDividend * 0.3375 + additionalRateDividend * 0.39375; // 39.375% additional rate
            }
        }

        // National Insurance Calculation (Class 1 Employee) - only on employment income
        // No NI if over State Pension age
        const employmentIncome = (salary + otherEmployment) * multiplier;
        const niThreshold = 12570;
        const niUpperLimit = 50270;

        if (!isOverStatePensionAge && employmentIncome > niThreshold) {
            // Calculate NI using monthly PAYE method for exact GOV.UK match
            let totalNI = 0;
            let previousCumulativeNI = 0;

            for (let month = 1; month <= 12; month++) {
                const cumulativeEarnings = (employmentIncome / 12) * month;
                const cumulativeThreshold = (niThreshold / 12) * month;
                const cumulativeUpperLimit = (niUpperLimit / 12) * month;

                let cumulativeNI = 0;
                if (cumulativeEarnings > cumulativeThreshold) {
                    if (cumulativeEarnings <= cumulativeUpperLimit) {
                        cumulativeNI = (cumulativeEarnings - cumulativeThreshold) * 0.08;
                    } else {
                        cumulativeNI = (cumulativeUpperLimit - cumulativeThreshold) * 0.08 +
                            (cumulativeEarnings - cumulativeUpperLimit) * 0.02;
                    }
                }

                // Calculate this month's NI (difference from previous cumulative)
                const monthlyNI = cumulativeNI - previousCumulativeNI;

                // Round to pence
                const roundedMonthlyNI = Math.round(monthlyNI * 100) / 100;
                totalNI += roundedMonthlyNI;

                // Store unrounded cumulative for next month's calculation
                previousCumulativeNI = cumulativeNI;
            }
            nationalInsurance = totalNI;
        }

        // Final rounding
        incomeTax = Math.round(incomeTax * 100) / 100;
        nationalInsurance = Math.round(nationalInsurance * 100) / 100;

        // Student Loan Calculation (2025/26 rates)
        let studentLoanDeduction = 0;
        if (studentLoanPlan && employmentIncome > 0) {
            const studentLoanThresholds: Record<string, number> = {
                "Plan 1": 24990,
                "Plan 2": 27295,
                "Plan 4": 31395,
                "Plan 5": 25000,
            };
            const threshold = studentLoanThresholds[studentLoanPlan] || 0;
            if (employmentIncome > threshold) {
                studentLoanDeduction = Math.round((employmentIncome - threshold) * 0.09 * 100) / 100;
            }
        }

        // Postgraduate Loan Calculation (2025/26 rates)
        let postgraduateLoanDeduction = 0;
        if (postgraduateLoan && employmentIncome > 21000) {
            postgraduateLoanDeduction = Math.round((employmentIncome - 21000) * 0.06 * 100) / 100;
        }

        const totalDeductions = incomeTax + nationalInsurance + studentLoanDeduction + postgraduateLoanDeduction + pensionDeduction;
        const netIncome = totalIncome - totalDeductions;
        const monthlyNet = netIncome / 12;
        const weeklyNet = netIncome / 52;

        setResults({
            totalIncome,
            totalDeductions,
            netIncome,
            incomeTax,
            nationalInsurance,
            studentLoanDeduction,
            postgraduateLoanDeduction,
            pensionDeduction,
            monthlyNet,
            weeklyNet,
            personalAllowance,
            taxableIncome,
        });
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-GB', {
            style: 'currency',
            currency: 'GBP',
            minimumFractionDigits: 2,
        }).format(amount);
    };

    const clearAllFields = () => {
        setSalaryIncome("");
        setOtherEmploymentIncome("");
        setInterestIncome("");
        setDividendIncome("");
        setOtherInvestmentIncome("");
        setBusinessIncome("");
        setRentalIncome("");
        setPensionIncome("");
        setOtherIncome("");
        setTaxCode("");
        setIsScottishTax(false);
        setPensionContributions("");
        setStudentLoanPlan("");
        setPostgraduateLoan(false);
        setResults(null);
        setError("");
        setCurrentStep("input");
        setEditingField(null);
    };

    const proceedToReview = () => {
        const numericSalary = parseFloat(salaryIncome.replace(/,/g, "")) || 0;
        if (numericSalary <= 0) {
            setError("Please enter a valid gross income amount");
            return;
        }
        setError("");
        setCurrentStep("review");
    };

    const handleChangeField = (field: string) => {
        setEditingField(field);
        setCurrentStep("input");
    };

    const handleCalculateFromReview = () => {
        calculateTax();
        setCurrentStep("results");
    };

    return (
        <SharedLayout>
            <div className="bg-white min-h-screen">
                {/* GOV.UK Style Header */}
                <div className="bg-[#081426] text-white py-2">
                    <div className="max-w-4xl mx-auto px-4">
                        <span className="text-sm">PAYE Tax Calculator</span>
                    </div>
                </div>

                <div className="max-w-4xl mx-auto px-4 py-8">
                    {/* Title */}
                    <h1 className="text-4xl font-bold text-[#081426] mb-2">
                        Estimate your Income Tax for the current year
                    </h1>
                    <p className="text-lg text-gray-600 mb-8">
                        Use this calculator to estimate your take-home pay for tax year 2025 to 2026.
                    </p>

                    {/* Results Section - GOV.UK Style */}
                    {currentStep === "results" && results && (
                        <div className="mb-10 bg-white">
                            <h2 className="text-2xl font-bold text-[#081426] mb-6">
                                Your estimated take-home pay for 2025/26
                            </h2>

                            {/* Period Tabs */}
                            <div className="flex gap-0 mb-6">
                                <button
                                    onClick={() => setResultView("yearly")}
                                    className={`px-4 py-2 text-sm font-medium border-b-4 transition-colors ${resultView === "yearly"
                                        ? "border-[#081426] bg-[#f3f2f1] text-[#081426]"
                                        : "border-transparent bg-[#f3f2f1] text-[#505a5f] hover:text-[#081426]"
                                        }`}
                                >
                                    Yearly
                                </button>
                                <button
                                    onClick={() => setResultView("monthly")}
                                    className={`px-4 py-2 text-sm font-medium border-b-4 transition-colors ${resultView === "monthly"
                                        ? "border-[#081426] bg-[#f3f2f1] text-[#081426]"
                                        : "border-transparent bg-[#f3f2f1] text-[#505a5f] hover:text-[#081426]"
                                        }`}
                                >
                                    Monthly
                                </button>
                                <button
                                    onClick={() => setResultView("weekly")}
                                    className={`px-4 py-2 text-sm font-medium border-b-4 transition-colors ${resultView === "weekly"
                                        ? "border-[#081426] bg-[#f3f2f1] text-[#081426]"
                                        : "border-transparent bg-[#f3f2f1] text-[#505a5f] hover:text-[#081426]"
                                        }`}
                                >
                                    Weekly
                                </button>
                            </div>

                            {/* Take Home Pay Box - GOV.UK Green */}
                            <div className="bg-blue-600 text-white p-8 mb-8">
                                <p className="text-3xl sm:text-4xl font-bold text-white">
                                    {formatCurrency(
                                        resultView === "yearly"
                                            ? results.netIncome
                                            : resultView === "monthly"
                                                ? results.monthlyNet
                                                : results.weeklyNet
                                    )}
                                </p>
                                <p className="text-xl text-white mt-2">
                                    {resultView === "yearly" ? "a year" : resultView === "monthly" ? "a month" : "a week"}
                                </p>
                            </div>

                            {/* Calculation Breakdown */}
                            <h3 className="text-xl font-bold text-[#081426] mb-4">How we calculated this</h3>
                            <table className="w-full mb-8">
                                <tbody className="divide-y divide-gray-200">
                                    <tr>
                                        <td className="py-3 text-[#081426] font-bold">Gross income</td>
                                        <td className="py-3 text-right text-[#081426]">{formatCurrency(results.totalIncome)}</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3 text-[#505a5f]">Personal Allowance</td>
                                        <td className="py-3 text-right text-[#081426]">{formatCurrency(results.personalAllowance)}</td>
                                    </tr>
                                    {results.pensionDeduction > 0 && (
                                        <tr>
                                            <td className="py-3 text-[#505a5f]">Pension contributions</td>
                                            <td className="py-3 text-right text-[#081426]">-{formatCurrency(results.pensionDeduction)}</td>
                                        </tr>
                                    )}
                                    <tr>
                                        <td className="py-3 text-[#081426] font-bold">Taxable Income</td>
                                        <td className="py-3 text-right text-[#081426]">{formatCurrency(results.taxableIncome)}</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3 text-[#505a5f]">Income Tax</td>
                                        <td className="py-3 text-right text-[#081426]">-{formatCurrency(results.incomeTax)}</td>
                                    </tr>
                                    <tr>
                                        <td className="py-3 text-[#505a5f]">National Insurance</td>
                                        <td className="py-3 text-right text-[#081426]">-{formatCurrency(results.nationalInsurance)}</td>
                                    </tr>
                                    {results.studentLoanDeduction > 0 && (
                                        <tr>
                                            <td className="py-3 text-[#505a5f]">Student Loan repayment</td>
                                            <td className="py-3 text-right text-[#081426]">-{formatCurrency(results.studentLoanDeduction)}</td>
                                        </tr>
                                    )}
                                    {results.postgraduateLoanDeduction > 0 && (
                                        <tr>
                                            <td className="py-3 text-[#505a5f]">Postgraduate Loan repayment</td>
                                            <td className="py-3 text-right text-[#081426]">-{formatCurrency(results.postgraduateLoanDeduction)}</td>
                                        </tr>
                                    )}
                                    <tr className="border-t-2 border-[#081426]">
                                        <td className="py-3 text-[#081426] font-bold">Take-home pay</td>
                                        <td className="py-3 text-right text-[#081426] font-bold">{formatCurrency(results.netIncome)}</td>
                                    </tr>
                                </tbody>
                            </table>

                            <p className="text-sm text-[#505a5f] mb-8">
                                Our calculation does not account for any other deductions your employer might make before they pay you.
                            </p>

                            {/* Calculate Again Button */}
                            <button
                                onClick={clearAllFields}
                                className="px-6 py-3 bg-blue-600 text-white font-bold hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-colors shadow-[0_2px_0_#1e40af]"
                            >
                                Calculate again
                            </button>
                        </div>
                    )}

                    {/* Input Section - GOV.UK Style - Only show when on input step */}
                    {currentStep === "input" && (
                        <div className="pt-8">
                            {/* Error Message */}
                            {error && (
                                <div className="mb-6 border-l-4 border-[#d4351c] bg-[#f3f2f1] p-4">
                                    <p className="text-[#d4351c] font-bold">{error}</p>
                                </div>
                            )}

                            {/* State Pension Age Question */}
                            <fieldset className="mb-8">
                                <legend className="text-xl font-bold text-[#081426] mb-4">
                                    Are you over the State Pension age?
                                </legend>
                                <div className="space-y-3">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="pensionAge"
                                            checked={!isOverStatePensionAge}
                                            onChange={() => setIsOverStatePensionAge(false)}
                                            className="w-6 h-6 text-[#081426] border-2 border-[#081426] focus:ring-[#ffdd00] focus:ring-offset-2"
                                        />
                                        <span className="text-[#081426]">No</span>
                                    </label>
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="pensionAge"
                                            checked={isOverStatePensionAge}
                                            onChange={() => setIsOverStatePensionAge(true)}
                                            className="w-6 h-6 text-[#081426] border-2 border-[#081426] focus:ring-[#ffdd00] focus:ring-offset-2"
                                        />
                                        <span className="text-[#081426]">Yes</span>
                                    </label>
                                </div>
                                <details className="mt-3">
                                    <summary className="text-[#1d70b8] cursor-pointer hover:underline text-sm">
                                        Why we ask this
                                    </summary>
                                    <p className="mt-2 text-sm text-[#505a5f]">
                                        You do not pay National Insurance after you reach State Pension age.
                                    </p>
                                </details>
                            </fieldset>

                            {/* Gross Income */}
                            <div className="mb-8">
                                <label htmlFor="salary" className="block text-xl font-bold text-[#081426] mb-2">
                                    Gross income (£)
                                </label>
                                <p className="text-[#505a5f] mb-3 text-sm">
                                    Enter your total annual income before tax
                                </p>
                                <div className="flex items-center gap-2 max-w-xs">
                                    <span className="text-lg text-[#081426]">£</span>
                                    <input
                                        type="text"
                                        id="salary"
                                        value={salaryIncome}
                                        onChange={handleInputChange(setSalaryIncome)}
                                        placeholder="50,000"
                                        className="w-full px-3 py-2 border-2 border-[#081426] focus:outline-none focus:ring-4 focus:ring-[#ffdd00] text-lg"
                                    />
                                </div>
                            </div>

                            {/* Continue Button */}
                            <button
                                onClick={proceedToReview}
                                className="px-6 py-3 bg-blue-600 text-white font-bold hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-colors shadow-[0_2px_0_#1e40af]"
                            >
                                Continue
                            </button>
                        </div>
                    )}

                    {/* Review Step - Check your answers */}
                    {currentStep === "review" && (
                        <div className="pt-8">
                            {/* Back Link */}
                            <button
                                onClick={() => setCurrentStep("input")}
                                className="text-[#081426] hover:underline mb-6 flex items-center gap-1"
                            >
                                <span>←</span> Back
                            </button>

                            <h2 className="text-2xl font-bold text-[#081426] mb-6">
                                Check your answers
                            </h2>

                            {/* Your Income Section */}
                            <div className="mb-8">
                                <h3 className="text-lg font-bold text-[#081426] mb-4 pb-2 border-b-2 border-[#081426]">
                                    Your Income
                                </h3>
                                <dl className="divide-y divide-gray-200">
                                    {/* Gross Income */}
                                    <div className="py-3">
                                        {editingField === "salary" ? (
                                            <div className="space-y-3">
                                                <label className="block text-[#081426] font-medium">Gross income (£)</label>
                                                <p className="text-sm text-[#505a5f]">Enter your total annual income before tax</p>
                                                <div className="flex items-center gap-2 max-w-xs">
                                                    <span className="text-lg">£</span>
                                                    <input
                                                        type="text"
                                                        value={salaryIncome}
                                                        onChange={handleInputChange(setSalaryIncome)}
                                                        placeholder="50,000"
                                                        className="w-full px-3 py-2 border-2 border-[#081426] focus:outline-none focus:ring-4 focus:ring-[#ffdd00] text-lg"
                                                    />
                                                </div>
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="px-4 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 mt-2"
                                                >
                                                    Save
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex justify-between items-center">
                                                <dt className="text-[#505a5f]">Gross income</dt>
                                                <dd className="flex items-center gap-4">
                                                    <span className="text-[#081426] font-medium">£{salaryIncome || "0"}</span>
                                                    <button
                                                        onClick={() => setEditingField("salary")}
                                                        className="text-[#1d70b8] hover:underline"
                                                    >
                                                        Change
                                                    </button>
                                                </dd>
                                            </div>
                                        )}
                                    </div>

                                    {/* Over State Pension Age */}
                                    <div className="py-3">
                                        {editingField === "pensionAge" ? (
                                            <div className="space-y-3">
                                                <label className="block text-[#081426] font-medium">Are you over the State Pension age?</label>
                                                <p className="text-sm text-[#505a5f]">You do not pay National Insurance after you reach State Pension age.</p>
                                                <div className="space-y-2">
                                                    <label className="flex items-center gap-3 cursor-pointer">
                                                        <input
                                                            type="radio"
                                                            name="pensionAgeEdit"
                                                            checked={!isOverStatePensionAge}
                                                            onChange={() => setIsOverStatePensionAge(false)}
                                                            className="w-5 h-5"
                                                        />
                                                        <span>No</span>
                                                    </label>
                                                    <label className="flex items-center gap-3 cursor-pointer">
                                                        <input
                                                            type="radio"
                                                            name="pensionAgeEdit"
                                                            checked={isOverStatePensionAge}
                                                            onChange={() => setIsOverStatePensionAge(true)}
                                                            className="w-5 h-5"
                                                        />
                                                        <span>Yes</span>
                                                    </label>
                                                </div>
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="px-4 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 mt-2"
                                                >
                                                    Save
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex justify-between items-center">
                                                <dt className="text-[#505a5f]">Over State Pension age</dt>
                                                <dd className="flex items-center gap-4">
                                                    <span className="text-[#081426] font-medium">{isOverStatePensionAge ? "Yes" : "No"}</span>
                                                    <button
                                                        onClick={() => setEditingField("pensionAge")}
                                                        className="text-[#1d70b8] hover:underline"
                                                    >
                                                        Change
                                                    </button>
                                                </dd>
                                            </div>
                                        )}
                                    </div>
                                </dl>
                            </div>

                            {/* Additional Questions Section */}
                            <div className="mb-8">
                                <h3 className="text-lg font-bold text-[#081426] mb-4 pb-2 border-b-2 border-[#081426]">
                                    Additional questions (Optional)
                                </h3>
                                <dl className="divide-y divide-gray-200">
                                    {/* Tax Code */}
                                    <div className="py-3">
                                        {editingField === "taxCode" ? (
                                            <div className="bg-white py-4">
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="text-[#081426] hover:underline mb-4 flex items-center gap-1 text-sm"
                                                >
                                                    <span>‹</span> Back
                                                </button>
                                                <h3 className="text-2xl font-bold text-[#081426] mb-4">
                                                    What is your tax code? (Optional)
                                                </h3>
                                                <p className="text-[#505a5f] mb-4">
                                                    If you leave it blank we will use 1257L, which is the most common tax code.
                                                </p>
                                                <input
                                                    type="text"
                                                    value={taxCode}
                                                    onChange={(e) => setTaxCode(e.target.value.toUpperCase())}
                                                    className="px-3 py-2 border-2 border-[#081426] focus:outline-none focus:ring-4 focus:ring-[#ffdd00] text-lg w-48 mb-4"
                                                />
                                                <details className="mb-6">
                                                    <summary className="text-[#1d70b8] cursor-pointer hover:underline flex items-center gap-2">
                                                        <span className="text-xs">▼</span> I do not know my tax code
                                                    </summary>
                                                    <div className="mt-3 pl-4 border-l-4 border-[#b1b4b6]">
                                                        <p className="text-[#081426] mb-2">You can usually find your tax code:</p>
                                                        <ul className="list-disc pl-5 space-y-1 text-[#081426]">
                                                            <li>in the <a href="https://www.gov.uk/personal-tax-account" target="_blank" rel="noopener noreferrer" className="text-[#1d70b8] underline">HMRC app (opens in a new tab)</a></li>
                                                            <li>on a recent payslip</li>
                                                            <li>on a P45</li>
                                                            <li>on a &apos;Tax Code Notice&apos; letter from HMRC if you get one</li>
                                                        </ul>
                                                    </div>
                                                </details>
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="px-5 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-[0_2px_0_#1e40af]"
                                                >
                                                    Continue
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex justify-between items-center">
                                                <dt className="text-[#505a5f]">Tax Code</dt>
                                                <dd className="flex items-center gap-4">
                                                    <span className="text-[#081426] font-medium">{taxCode || "Not added"}</span>
                                                    <button
                                                        onClick={() => setEditingField("taxCode")}
                                                        className="text-[#1d70b8] hover:underline"
                                                    >
                                                        {taxCode ? "Change" : "Add"}
                                                    </button>
                                                </dd>
                                            </div>
                                        )}
                                    </div>

                                    {/* Scottish Income Tax */}
                                    <div className="py-3">
                                        {editingField === "scottishTax" ? (
                                            <div className="bg-white py-4">
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="text-[#081426] hover:underline mb-4 flex items-center gap-1 text-sm"
                                                >
                                                    <span>‹</span> Back
                                                </button>
                                                <h3 className="text-2xl font-bold text-[#081426] mb-6">
                                                    Do you pay the Scottish Income Tax? (Optional)
                                                </h3>
                                                <div className="space-y-4 mb-6">
                                                    <label className="flex items-center gap-4 cursor-pointer">
                                                        <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${isScottishTax ? 'border-[#081426] bg-[#081426]' : 'border-[#081426]'}`}>
                                                            {isScottishTax && <span className="w-3 h-3 bg-white rounded-full"></span>}
                                                        </span>
                                                        <input
                                                            type="radio"
                                                            name="scottishTaxEdit"
                                                            checked={isScottishTax}
                                                            onChange={() => setIsScottishTax(true)}
                                                            className="sr-only"
                                                        />
                                                        <span className="text-[#081426] text-lg">Yes</span>
                                                    </label>
                                                    <label className="flex items-center gap-4 cursor-pointer">
                                                        <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${!isScottishTax ? 'border-[#081426] bg-[#081426]' : 'border-[#081426]'}`}>
                                                            {!isScottishTax && <span className="w-3 h-3 bg-white rounded-full"></span>}
                                                        </span>
                                                        <input
                                                            type="radio"
                                                            name="scottishTaxEdit"
                                                            checked={!isScottishTax}
                                                            onChange={() => setIsScottishTax(false)}
                                                            className="sr-only"
                                                        />
                                                        <span className="text-[#081426] text-lg">No</span>
                                                    </label>
                                                </div>
                                                <details className="mb-6">
                                                    <summary className="text-[#1d70b8] cursor-pointer hover:underline flex items-center gap-2">
                                                        <span className="text-xs">▶</span> Check if you pay Scottish Income Tax
                                                    </summary>
                                                    <div className="mt-3 pl-4 border-l-4 border-[#b1b4b6]">
                                                        <p className="text-[#081426]">You pay Scottish Income Tax if you live in Scotland. Check your payslip or tax code - Scottish tax codes start with &apos;S&apos;.</p>
                                                    </div>
                                                </details>
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="px-5 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-[0_2px_0_#1e40af]"
                                                >
                                                    Continue
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex justify-between items-center">
                                                <dt className="text-[#505a5f]">Scottish Income Tax</dt>
                                                <dd className="flex items-center gap-4">
                                                    <span className="text-[#081426] font-medium">{isScottishTax ? "Yes" : "No"}</span>
                                                    <button
                                                        onClick={() => setEditingField("scottishTax")}
                                                        className="text-[#1d70b8] hover:underline"
                                                    >
                                                        Change
                                                    </button>
                                                </dd>
                                            </div>
                                        )}
                                    </div>

                                    {/* Pension Contributions */}
                                    <div className="py-3">
                                        {editingField === "pensionContributions" ? (
                                            <div className="bg-white py-4">
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="text-[#081426] hover:underline mb-4 flex items-center gap-1 text-sm"
                                                >
                                                    <span>‹</span> Back
                                                </button>
                                                <h3 className="text-2xl font-bold text-[#081426] mb-4">
                                                    How much are your monthly pension contributions? (Optional)
                                                </h3>
                                                <p className="text-[#505a5f] mb-4">
                                                    Enter this as a percentage of your income. Do not include any contributions from your employer.
                                                </p>
                                                <p className="text-[#081426] font-bold mb-2">Percentage amount</p>
                                                <p className="text-[#505a5f] text-sm mb-3">For example, 5% or 6.23%</p>
                                                <div className="flex items-center max-w-xs mb-4">
                                                    <input
                                                        type="text"
                                                        value={pensionContributions}
                                                        onChange={(e) => setPensionContributions(e.target.value.replace(/[^0-9.]/g, ''))}
                                                        placeholder=""
                                                        className="w-24 px-3 py-2 border-2 border-r-0 border-[#081426] focus:outline-none text-lg"
                                                    />
                                                    <span className="text-lg text-[#081426] px-3 py-2 bg-[#f3f2f1] border-2 border-[#081426]">%</span>
                                                </div>
                                                <p className="text-[#1d70b8] hover:underline cursor-pointer mb-6 text-sm">
                                                    You can tell us the amount in pounds if you prefer.
                                                </p>
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="px-5 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-[0_2px_0_#1e40af]"
                                                >
                                                    Continue
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex justify-between items-center">
                                                <dt className="text-[#505a5f]">Pension contributions</dt>
                                                <dd className="flex items-center gap-4">
                                                    <span className="text-[#081426] font-medium">{pensionContributions ? `${pensionContributions}%` : "Not added"}</span>
                                                    <button
                                                        onClick={() => setEditingField("pensionContributions")}
                                                        className="text-[#1d70b8] hover:underline"
                                                    >
                                                        {pensionContributions ? "Change" : "Add"}
                                                    </button>
                                                </dd>
                                            </div>
                                        )}
                                    </div>

                                    {/* Student Loan */}
                                    <div className="py-3">
                                        {editingField === "studentLoan" ? (
                                            <div className="bg-white py-4">
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="text-[#081426] hover:underline mb-4 flex items-center gap-1 text-sm"
                                                >
                                                    <span>‹</span> Back
                                                </button>
                                                <h3 className="text-2xl font-bold text-[#081426] mb-4">
                                                    Which student loan are you currently repaying? (Optional)
                                                </h3>
                                                <p className="text-[#505a5f] mb-6">
                                                    If you have a student loan that you need to repay, select the plan that applies to you:
                                                </p>
                                                <div className="space-y-4 mb-6">
                                                    <label className="flex items-center gap-4 cursor-pointer">
                                                        <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${studentLoanPlan === 'Plan 1' ? 'border-[#081426] bg-[#081426]' : 'border-[#081426]'}`}>
                                                            {studentLoanPlan === 'Plan 1' && <span className="w-3 h-3 bg-white rounded-full"></span>}
                                                        </span>
                                                        <input
                                                            type="radio"
                                                            name="studentLoanEdit"
                                                            checked={studentLoanPlan === 'Plan 1'}
                                                            onChange={() => setStudentLoanPlan('Plan 1')}
                                                            className="sr-only"
                                                        />
                                                        <span className="text-[#081426] text-lg">Plan 1</span>
                                                    </label>
                                                    <label className="flex items-center gap-4 cursor-pointer">
                                                        <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${studentLoanPlan === 'Plan 2' ? 'border-[#081426] bg-[#081426]' : 'border-[#081426]'}`}>
                                                            {studentLoanPlan === 'Plan 2' && <span className="w-3 h-3 bg-white rounded-full"></span>}
                                                        </span>
                                                        <input
                                                            type="radio"
                                                            name="studentLoanEdit"
                                                            checked={studentLoanPlan === 'Plan 2'}
                                                            onChange={() => setStudentLoanPlan('Plan 2')}
                                                            className="sr-only"
                                                        />
                                                        <span className="text-[#081426] text-lg">Plan 2</span>
                                                    </label>
                                                    <label className="flex items-center gap-4 cursor-pointer">
                                                        <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${studentLoanPlan === 'Plan 4' ? 'border-[#081426] bg-[#081426]' : 'border-[#081426]'}`}>
                                                            {studentLoanPlan === 'Plan 4' && <span className="w-3 h-3 bg-white rounded-full"></span>}
                                                        </span>
                                                        <input
                                                            type="radio"
                                                            name="studentLoanEdit"
                                                            checked={studentLoanPlan === 'Plan 4'}
                                                            onChange={() => setStudentLoanPlan('Plan 4')}
                                                            className="sr-only"
                                                        />
                                                        <span className="text-[#081426] text-lg">Plan 4</span>
                                                    </label>
                                                    <label className="flex items-center gap-4 cursor-pointer">
                                                        <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${studentLoanPlan === '' ? 'border-[#081426] bg-[#081426]' : 'border-[#081426]'}`}>
                                                            {studentLoanPlan === '' && <span className="w-3 h-3 bg-white rounded-full"></span>}
                                                        </span>
                                                        <input
                                                            type="radio"
                                                            name="studentLoanEdit"
                                                            checked={studentLoanPlan === ''}
                                                            onChange={() => setStudentLoanPlan('')}
                                                            className="sr-only"
                                                        />
                                                        <span className="text-[#081426] text-lg">I do not have a student loan I need to repay</span>
                                                    </label>
                                                </div>
                                                <p className="mb-6">
                                                    Find out which <a href="https://www.gov.uk/repaying-your-student-loan/which-repayment-plan-you-are-on" target="_blank" rel="noopener noreferrer" className="text-[#1d70b8] underline">repayment plan you&apos;re on (opens in a new tab)</a>
                                                </p>
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="px-5 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-[0_2px_0_#1e40af]"
                                                >
                                                    Continue
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex justify-between items-center">
                                                <dt className="text-[#505a5f]">Student loan</dt>
                                                <dd className="flex items-center gap-4">
                                                    <span className="text-[#081426] font-medium">{studentLoanPlan || "Not added"}</span>
                                                    <button
                                                        onClick={() => setEditingField("studentLoan")}
                                                        className="text-[#1d70b8] hover:underline"
                                                    >
                                                        {studentLoanPlan ? "Change" : "Add"}
                                                    </button>
                                                </dd>
                                            </div>
                                        )}
                                    </div>

                                    {/* Postgraduate Loan */}
                                    <div className="py-3">
                                        {editingField === "postgraduateLoan" ? (
                                            <div className="bg-white py-4">
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="text-[#081426] hover:underline mb-4 flex items-center gap-1 text-sm"
                                                >
                                                    <span>‹</span> Back
                                                </button>
                                                <h3 className="text-2xl font-bold text-[#081426] mb-4">
                                                    Do you have a postgraduate loan? (Optional)
                                                </h3>
                                                <p className="text-[#505a5f] mb-6">
                                                    Tell us if you have a postgraduate loan that you need to repay.
                                                </p>
                                                <div className="space-y-4 mb-6">
                                                    <label className="flex items-center gap-4 cursor-pointer">
                                                        <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${postgraduateLoan ? 'border-[#081426] bg-[#081426]' : 'border-[#081426]'}`}>
                                                            {postgraduateLoan && <span className="w-3 h-3 bg-white rounded-full"></span>}
                                                        </span>
                                                        <input
                                                            type="radio"
                                                            name="postgraduateLoanEdit"
                                                            checked={postgraduateLoan}
                                                            onChange={() => setPostgraduateLoan(true)}
                                                            className="sr-only"
                                                        />
                                                        <span className="text-[#081426] text-lg">Yes</span>
                                                    </label>
                                                    <label className="flex items-center gap-4 cursor-pointer">
                                                        <span className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${!postgraduateLoan ? 'border-[#081426] bg-[#081426]' : 'border-[#081426]'}`}>
                                                            {!postgraduateLoan && <span className="w-3 h-3 bg-white rounded-full"></span>}
                                                        </span>
                                                        <input
                                                            type="radio"
                                                            name="postgraduateLoanEdit"
                                                            checked={!postgraduateLoan}
                                                            onChange={() => setPostgraduateLoan(false)}
                                                            className="sr-only"
                                                        />
                                                        <span className="text-[#081426] text-lg">No</span>
                                                    </label>
                                                </div>
                                                <button
                                                    onClick={() => setEditingField(null)}
                                                    className="px-5 py-2 bg-blue-600 text-white font-medium hover:bg-blue-700 shadow-[0_2px_0_#1e40af]"
                                                >
                                                    Continue
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="flex justify-between items-center">
                                                <dt className="text-[#505a5f]">Postgraduate loan</dt>
                                                <dd className="flex items-center gap-4">
                                                    <span className="text-[#081426] font-medium">{postgraduateLoan ? "Yes" : "No"}</span>
                                                    <button
                                                        onClick={() => setEditingField("postgraduateLoan")}
                                                        className="text-[#1d70b8] hover:underline"
                                                    >
                                                        {postgraduateLoan ? "Change" : "Add"}
                                                    </button>
                                                </dd>
                                            </div>
                                        )}
                                    </div>
                                </dl>
                            </div>

                            {/* Calculate Button */}
                            <button
                                onClick={handleCalculateFromReview}
                                className="px-6 py-3 bg-blue-600 text-white font-bold hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-colors shadow-[0_2px_0_#1e40af]"
                            >
                                Calculate take-home pay
                            </button>
                        </div>
                    )}

                    {/* Links Section */}
                    <div className="mt-12 pt-8 border-t border-gray-200">
                        <h3 className="text-lg font-bold text-[#081426] mb-4">Related links</h3>
                        <ul className="space-y-2">
                            <li>
                                <a
                                    href="https://www.gov.uk/estimate-income-tax"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#1d70b8] hover:underline"
                                >
                                    Official GOV.UK income tax calculator
                                </a>
                            </li>
                            <li>
                                <Link href="/services/workforce" className="text-[#1d70b8] hover:underline">
                                    Career advisory services
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact-us" className="text-[#1d70b8] hover:underline">
                                    Contact us for support
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Contact Form Modal */}
                <ContactFormModal
                    isOpen={showContactModal}
                    onClose={() => setShowContactModal(false)}
                />
            </div>
        </SharedLayout>
    );
}

export default function UKPAYETaxCalculatorPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white flex items-center justify-center">Loading...</div>}>
            <TaxCalculator />
        </Suspense>
    );
}
