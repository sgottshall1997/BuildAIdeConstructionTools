import { MaterialPrice } from '@server/interfaces/data-refresh/dataRefresh.interface.js';
import { MarketData } from '../../interfaces/market/market.interface.js';
import { generateFreshMarketData } from '../../utils/generate-market-fresh-data.js';

const REFRESH_INTERVAL_DAYS = Number(process.env.REFRESH_INTERVAL_DAYS);


export async function getMarketData({ category }: { category: string }): Promise<MaterialPrice[]> {
    try {
        const params = new URLSearchParams({
            engine: "google_shopping",
            q: category,
            location: "United State",
            api_key: process.env.MATERIAL_PRICING_API_KEY || "",
        });

        const serpUrl = `https://serpapi.com/search.json?${params.toString()}`;
        const response = await fetch(serpUrl);
        const data: any = await response.json();

        const items = data.shopping_results || [];

        const marketData: MaterialPrice[] = items?.map((item: any, index: number) => {
            const currentPrice = parseFloat(item.price?.replace(/[^0-9.]/g, "") || "0");
            const previousPrice = parseFloat((currentPrice * (0.95 + Math.random() * 0.1)).toFixed(2)); // ±5%
            const changePercent = parseFloat(((currentPrice - previousPrice) / previousPrice * 100).toFixed(2));

            let trend: 'up' | 'down' | 'stable' = 'stable';
            if (changePercent > 1) trend = 'up';
            else if (changePercent < -1) trend = 'down';

            return {
                id: item.product_id || `item-${index}`,
                name: item.title || "Unnamed Item",
                category: category,
                currentPrice,
                previousPrice,
                unit: "each", // You can customize this if unit is known
                source: item.source || "Unknown",
                lastUpdated: new Date().toISOString(),
                trend,
                changePercent,
            };
        });

        return marketData;
    } catch (error: any) {
        console.error("Error fetching market data:", error);
        throw Error(error)
    }
}
