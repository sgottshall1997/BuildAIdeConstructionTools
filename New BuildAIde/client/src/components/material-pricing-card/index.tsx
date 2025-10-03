import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, Minus, TrendingDown, TrendingUp } from 'lucide-react';

const MaterialPricing = ({ material, categories }: any) => {

    const getTrendIcon = (trend: string) => {
        switch (trend) {
            case 'up': return <TrendingUp className="h-4 w-4 text-red-500" />;
            case 'down': return <TrendingDown className="h-4 w-4 text-green-500" />;
            default: return <Minus className="h-4 w-4 text-slate-500" />;
        }
    };

    const getTrendColor = (trend: string) => {
        switch (trend) {
            case 'up': return 'text-red-600 bg-red-50';
            case 'down': return 'text-green-600 bg-green-50';
            default: return 'text-slate-600 bg-slate-50';
        }
    };


    // Calculate 7-day price change delta
    const calculatePriceChange = (material: any) => {
        const currentPrice = material?.currentPrice;
        const changePercent = material?.changePercent;

        return {
            changePercent: changePercent.toFixed(1),
            currentPrice: currentPrice.toFixed(2),
            isPositive: changePercent > 0,
            isNegative: changePercent < 0
        };
    };


    return (
        <Card key={material.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                        <h3 className="font-semibold text-slate-900 mb-1">{material.name}</h3>
                        <p className="text-sm text-slate-500">
                            {categories.find((c: any) => c.id === material.category)?.name}
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        {(() => {
                            const priceChange = calculatePriceChange(material);
                            return (
                                <>
                                    <Badge
                                        variant="secondary"
                                        className={`${getTrendColor(material.trend)} flex items-center gap-1`}
                                    >
                                        {priceChange.isPositive && <TrendingUp className="h-3 w-3" />}
                                        {priceChange.isNegative && <TrendingDown className="h-3 w-3" />}
                                        {priceChange.isPositive ? '+' : ''}
                                        {priceChange.changePercent}%
                                    </Badge>
                                    <span className="text-xs text-slate-500">
                                        (${priceChange.isPositive ? '+' : ''}
                                        {priceChange.currentPrice})
                                    </span>
                                </>
                            );
                        })()}
                    </div>
                </div>

                <div className="space-y-3">
                    <div>
                        <div className="flex items-center justify-between">
                            <span className="text-2xl font-bold text-slate-900">
                                ${material.currentPrice.toFixed(2)}
                            </span>
                            <span className="text-sm text-slate-500">per {material.unit}</span>
                        </div>
                        {material.previousPrice && material.previousPrice !== material.currentPrice && (
                            <div className="text-sm text-slate-500">
                                Previous: ${material.previousPrice.toFixed(2)}
                            </div>
                        )}
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Source:</span>
                        <span className="font-medium text-slate-700">{material.source}</span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-500">Updated:</span>
                        <span className="text-slate-700">
                            {new Date(material.lastUpdated).toLocaleDateString()}
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>)
}

export default MaterialPricing