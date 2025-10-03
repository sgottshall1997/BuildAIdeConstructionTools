import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, CheckCircle } from 'lucide-react';

const MarketInsights = ({ marketInsights }: any) => {
    return (
        <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
                <CardTitle className="flex items-center text-blue-900">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    Market Intelligence
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <h4 className="font-semibold text-blue-900 mb-2">Market Summary</h4>
                    <p className="text-blue-800">{marketInsights.summary}</p>
                </div>

                <div>
                    <h4 className="font-semibold text-blue-900 mb-2">Price Forecast</h4>
                    <p className="text-blue-800">{marketInsights.forecast}</p>
                </div>

                {marketInsights.recommendations && marketInsights.recommendations.length > 0 && (
                    <div>
                        <h4 className="font-semibold text-blue-900 mb-2">Recommendations</h4>
                        <ul className="space-y-1">
                            {marketInsights.recommendations.map((rec: any, index: number) => (
                                <li key={index} className="flex items-start text-blue-800">
                                    <CheckCircle className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                                    {rec}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </CardContent>
        </Card>)
}

export default MarketInsights