export interface Quote {
    id: number;
    contractorName: string;
    amount: number;
    projectDescription: string;
    estimatedDuration: number;
    durationType: 'days' | 'weeks';
    notes?: string;
}

export interface ComparisonResult {
    analysis: string;
    recommendedQuote: number;
    quoteInsights: Array<{
        quoteId: number;
        rating: 'excellent' | 'good' | 'caution' | 'warning';
        notes: string[];
    }>;
    marketInsights: string;
}