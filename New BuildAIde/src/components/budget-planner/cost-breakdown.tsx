import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart } from 'lucide-react';
import { HelpTooltip } from '../tooltip';
import { Progress } from "@/components/ui/progress";

const CostBreakdown = ({ estimate }: any) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-green-600" />
                    Cost Breakdown
                    <HelpTooltip content="Shows how your budget is split across materials, labor, permits, upgrades, and contingency." />
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {Object.entries(estimate.breakdown).map(([category, amount]: any) => {
                    const percentage = (amount / estimate.totalCost) * 100;
                    return (
                        <div key={category}>
                            <div className="flex justify-between text-sm">
                                <span className="capitalize">{category.replace(/([A-Z])/g, ' $1').trim()}</span>
                                <span className="font-medium">${amount.toLocaleString()}</span>
                            </div>
                            <Progress value={percentage} className="h-2" />
                        </div>
                    );
                })}
            </CardContent>
        </Card>
    )
}

export default CostBreakdown;