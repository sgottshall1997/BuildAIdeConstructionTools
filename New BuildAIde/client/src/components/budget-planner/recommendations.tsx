import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Lightbulb } from 'lucide-react';
import { HelpTooltip } from '../tooltip';

const Recommendations = ({ estimate }: any) => {
    return (
        <Card className="bg-amber-50 border-amber-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-800">
                    <Lightbulb className="w-5 h-5" />
                    Recommendations
                    <HelpTooltip content="Tips to help you plan and manage your renovation budget effectively." />
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-2">
                    {estimate.recommendations.map((rec: any, index: any) => (
                        <li key={index} className="flex items-start gap-2 text-amber-700 text-sm">
                            <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            {rec}
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>)
}

export default Recommendations