export interface MaterialPrice {
    id: string;
    name: string;
    category: string;
    currentPrice: number;
    previousPrice: number;
    unit: string;
    source: string;
    lastUpdated: string;
    trend: 'up' | 'down' | 'stable';
    changePercent: number;
}

export interface MarketInsight {
    summary: string;
    forecast: string;
    recommendations: string[];
    updatedAt: string;
}

export interface MaterialSearchResult {
    materialName: string;
    priceRange: {
        low: number;
        average: number;
        high: number;
        unit: string;
    };
    specifications: string;
    suppliers: string[];
    installationCost: {
        pricePerUnit: number;
        unit: string;
        notes: string;
    };
    marketTrends: string;
    alternatives: Array<{
        name: string;
        priceRange: string;
        notes: string;
    }>;
    availability: string;
    lastUpdated: string;
}