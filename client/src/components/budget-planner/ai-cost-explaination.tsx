import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from 'lucide-react';
import { HelpTooltip } from '../tooltip';

const AICostExplaination = ({ isGeneratingExplanation, aiExplanation }: any) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    AI Cost Insights
                    <HelpTooltip content="AI-generated explanations of your budget and what to expect during the project." />
                </CardTitle>
            </CardHeader>
            <CardContent>
                {isGeneratingExplanation ? (
                    <div className="flex items-center gap-3 p-4">
                        <div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                        <span className="text-slate-600">Analyzing your project costs...</span>
                    </div>
                ) : aiExplanation ? (
                    <div className="bg-gray-100 p-4 rounded-md">
                        <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{aiExplanation}</p>
                    </div>
                ) : (
                    <div className="bg-gray-100 p-4 rounded-md">
                        <p className="text-sm text-slate-700 leading-relaxed">
                            Your cost estimate reflects current market rates for <strong>materials, labor, and project requirements</strong>.
                            Regional variations and specific project details may affect the final total. Consider getting multiple contractor quotes for accurate pricing.
                        </p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

export default AICostExplaination;