import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Calendar, Home, MessageSquare } from 'lucide-react';

const SummaryCard = ({ trendInsights, flipInsights, scheduleInsights, chatInsights }: any) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                <CardContent className="p-4 text-center">
                    <Home className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-green-800">{flipInsights.length}</div>
                    <div className="text-sm text-green-600">Property Analyses</div>
                </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
                <CardContent className="p-4 text-center">
                    <Calendar className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-blue-800">{scheduleInsights.length}</div>
                    <div className="text-sm text-blue-600">Schedule Insights</div>
                </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-violet-50 border-purple-200">
                <CardContent className="p-4 text-center">
                    <MessageSquare className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-purple-800">{chatInsights.reduce((sum: any, insight: any) => sum + insight.frequency, 0)}</div>
                    <div className="text-sm text-purple-600">AI Questions</div>
                </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-50 to-red-50 border-orange-200">
                <CardContent className="p-4 text-center">
                    <AlertTriangle className="h-6 w-6 text-orange-600 mx-auto mb-2" />
                    <div className="text-2xl font-bold text-orange-800">{trendInsights.filter((t: any) => t.severity === 'high').length}</div>
                    <div className="text-sm text-orange-600">High Priority Alerts</div>
                </CardContent>
            </Card>
        </div>

    )
}

export default SummaryCard