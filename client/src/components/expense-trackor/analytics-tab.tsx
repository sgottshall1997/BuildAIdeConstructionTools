import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, PieChart } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const AnalyticsTab = ({ summary, categoryIcons }: any) => {
    return (
        <>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Category Breakdown */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <PieChart className="w-5 h-5" />
                            Category Breakdown
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {summary && Object.entries(summary.categoryBreakdown).map(([category, amount]: any) => {
                                const percentage = summary.totalSpent > 0 ? (amount / summary.totalSpent) * 100 : 0;
                                const CategoryIcon = categoryIcons[category as keyof typeof categoryIcons];
                                return (
                                    <div key={category} className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <CategoryIcon className="w-4 h-4 text-gray-600" />
                                            <span className="font-medium">{category}</span>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-semibold">${amount?.toLocaleString() || 0}</div>
                                            <div className="text-sm text-gray-500">{percentage.toFixed(1)}%</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Monthly Trend */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <BarChart3 className="w-5 h-5" />
                            Monthly Spending Trend
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {summary?.monthlyTrend?.map((month: any) => (
                                <div key={month.month} className="flex items-center justify-between">
                                    <span className="font-medium">{month.month}</span>
                                    <div className="flex items-center gap-2">
                                        <div className="w-32 bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-blue-600 h-2 rounded-full"
                                                style={{
                                                    width: `${summary.monthlyTrend.length > 0 ? (month.amount / Math.max(...summary.monthlyTrend.map((m: any) => m.amount))) * 100 : 0}%`
                                                }}
                                            />
                                        </div>
                                        <span className="font-semibold">${month?.amount?.toLocaleString() || 0}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Top Vendors */}
            <Card>
                <CardHeader>
                    <CardTitle>Top Vendors</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {summary?.topVendors?.map((vendor: any, index: number) => (
                            <div key={vendor.vendor} className="p-4 bg-gray-50 rounded-lg">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-medium">{vendor.vendor}</span>
                                    <Badge variant="secondary">#{index + 1}</Badge>
                                </div>
                                <div className="text-sm text-gray-600">
                                    ${vendor?.amount?.toLocaleString() || 0} • {vendor.count} transactions
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </>)
}

export default AnalyticsTab