import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign } from 'lucide-react';
import { HelpTooltip } from '../tooltip';

const TotalCost = ({ estimate }: any) => {
    return (
        <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-800">
                    <DollarSign className="w-5 h-5" />
                    Total Project Cost
                    <HelpTooltip content="The total estimated cost for your project, including materials, labor, permits, and upgrades." />
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-center">
                    <div className="text-4xl font-bold text-blue-900 mb-2">
                        ${estimate.totalCost.toLocaleString()}
                    </div>
                    <div className="text-sm text-blue-600">
                        {estimate.timeline} week timeline
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default TotalCost;