import React from 'react'
import { Card } from "@/components/ui/card";
import { Bot, Calculator, CalendarCheck, TrendingUp } from 'lucide-react';

const ToolOverview = () => {
    return (
        < div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8" >
            <Card className="text-center p-4 hover:shadow-md transition-shadow">
                <Calculator className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-900">Bid Estimator</h3>
                <p className="text-sm text-slate-600">Professional project estimates</p>
            </Card>
            <Card className="text-center p-4 hover:shadow-md transition-shadow">
                <CalendarCheck className="h-8 w-8 text-amber-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-900">Scheduler</h3>
                <p className="text-sm text-slate-600">Permit & inspection tracking</p>
            </Card>
            <Card className="text-center p-4 hover:shadow-md transition-shadow">
                <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-900">New Business</h3>
                <p className="text-sm text-slate-600">Lead & opportunity management</p>
            </Card>
            <Card className="text-center p-4 hover:shadow-md transition-shadow">
                <Bot className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
                <h3 className="font-semibold text-slate-900">AI Assistant</h3>
                <p className="text-sm text-slate-600">Smart construction advisor</p>
            </Card>
        </div >)
}

export default ToolOverview