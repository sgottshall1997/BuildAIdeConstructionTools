import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
const AICostAdvisor = ({ costSavingTips, getPriorityColor }: any) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-yellow-500" />
                    Smart Cost-Saving Tips
                </CardTitle>
                <CardDescription>
                    AI-powered recommendations to optimize your project budget
                </CardDescription>
            </CardHeader>
            <CardContent>
                {costSavingTips.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <Lightbulb className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p>No cost-saving recommendations available yet</p>
                        <p className="text-sm text-gray-400 mt-2">
                            Add more expenses to get personalized AI suggestions
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {costSavingTips.map((tip: any, index: number) => (
                            <div key={index} className="p-4 border rounded-lg">
                                <div className="flex items-center gap-3 mb-3">
                                    <Badge className={getPriorityColor(tip.priority)}>
                                        {tip.priority} priority
                                    </Badge>
                                    <span className="font-medium text-gray-700">{tip.category}</span>
                                </div>
                                <p className="text-gray-900 mb-2">{tip.tip}</p>
                                <p className="text-sm text-green-600 font-medium">
                                    💰 Potential savings: {tip.potentialSavings}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>)
}

export default AICostAdvisor