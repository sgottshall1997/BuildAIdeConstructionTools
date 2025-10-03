import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from 'lucide-react';
import { HelpTooltip } from '../tooltip';

const MonthlyForecast = ({ estimate }: any) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-purple-600" />
                    Monthly Budget Forecast
                    <HelpTooltip content="A month-by-month breakdown of your project costs over the timeline." />
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {estimate.monthlyForecast.map((month: any) => (
                    <div key={month.month} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                        <div>
                            <div className="font-medium">Month {month.month}</div>
                            <div className="text-sm text-slate-600">{month.description}</div>
                        </div>
                        <div className="text-right">
                            <div className="font-bold">${month.cost.toLocaleString()}</div>
                            <div className="text-xs text-slate-500">
                                Total: ${month.cumulative.toLocaleString()}
                            </div>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>)
}

export default MonthlyForecast;