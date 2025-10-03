import React from 'react'
import { Card, CardContent } from "@/components/ui/card";

const PricingCardSkeleton = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-slate-900">📊 Material Prices</h1>
                <div className="animate-pulse flex items-center space-x-2">
                    <div className="h-10 w-32 bg-slate-200 rounded"></div>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <Card key={i} className="animate-pulse">
                        <CardContent className="p-6">
                            <div className="h-4 bg-slate-200 rounded mb-2"></div>
                            <div className="h-8 bg-slate-200 rounded mb-2"></div>
                            <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default PricingCardSkeleton