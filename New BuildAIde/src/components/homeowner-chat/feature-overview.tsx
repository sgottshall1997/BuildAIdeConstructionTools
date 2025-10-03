import { DollarSign, FileText, Home } from 'lucide-react'
import React from 'react'
import { Card } from "@/components/ui/card";

const FeatureOverview = () => {
    return (
        <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Card className="text-center p-6 bg-white/60 backdrop-blur">
                <Home className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-900 mb-2">Project Planning</h3>
                <p className="text-sm text-slate-600">Get advice on renovation scope, timelines, and priorities</p>
            </Card>
            <Card className="text-center p-6 bg-white/60 backdrop-blur">
                <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-900 mb-2">Cost Guidance</h3>
                <p className="text-sm text-slate-600">Understand typical costs and budgeting strategies</p>
            </Card>
            <Card className="text-center p-6 bg-white/60 backdrop-blur">
                <FileText className="w-8 h-8 text-green-600 mx-auto mb-3" />
                <h3 className="font-semibold text-slate-900 mb-2">Permits & Codes</h3>
                <p className="text-sm text-slate-600">Learn about permit requirements and building codes</p>
            </Card>
        </div>)
}

export default FeatureOverview