import { marketTrends } from '@/mock-data';
import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from 'lucide-react';

const MarketTrends = () => {
    return (
        <Card className="shadow-lg border-0 bg-white dark:bg-slate-700">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                    <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    Material Price Trends
                </CardTitle>
                <CardDescription className="dark:text-slate-300">
                    Stay informed about current market conditions
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {marketTrends.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-600">
                            <span className="font-medium text-slate-900 dark:text-white">{item.material}</span>
                            <div className="flex items-center gap-2">
                                <span className={`text-sm font-semibold ${item.trend === 'up' ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
                                    }`}>
                                    {item.change}
                                </span>
                                <div className={`w-2 h-2 rounded-full ${item.trend === 'up' ? 'bg-red-500' : 'bg-green-500'
                                    }`}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>)
}

export default MarketTrends;