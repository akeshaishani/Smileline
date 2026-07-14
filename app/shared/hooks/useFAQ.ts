"use client";

import { useState, useEffect } from "react";
import axios from "axios";

interface FAQItem {
    question: string;
    description: string;
    id: string;
}

interface FAQResponse {
    message: string;
    collectionId: string;
    collectionName: string;
    records: FAQItem[];
    totalRecords: number;
}

interface UseFAQReturn {
    faqs: FAQItem[];
    loading: boolean;
    error: string | null;
}

// In-memory cache
let cachedData: FAQItem[] | null = null;
let cacheTimestamp: number | null = null;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export function useFAQ(): UseFAQReturn {
    const [faqs, setFaqs] = useState<FAQItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchFAQs = async () => {
            // Check if cache is valid
            const now = Date.now();
            if (cachedData && cacheTimestamp && now - cacheTimestamp < CACHE_DURATION) {
                setFaqs(cachedData);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);

                const response = await axios.get<FAQResponse>(
                    `${process.env.NEXT_PUBLIC_API_URL}/v1/apps/cms/3b475494-4e50-454c-ae5d-49992dcdc7e8/records`,
                    {
                        headers: {
                            Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_KEY}`,
                        },
                    }
                );

                const faqData = response.data.records;

                // Update cache
                cachedData = faqData;
                cacheTimestamp = Date.now();

                setFaqs(faqData);
            } catch (err) {
                console.error("Error fetching FAQs:", err);
                setError("Failed to load FAQs");

                // If cache exists, use it even if expired
                if (cachedData) {
                    setFaqs(cachedData);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchFAQs();
    }, []);

    return { faqs, loading, error };
}
