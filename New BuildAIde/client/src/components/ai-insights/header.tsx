import { Brain, Clock, RefreshCw } from 'lucide-react'
import React from 'react'
import { Button } from "@/components/ui/button";

const Header = ({ lastUpdated, refreshInsights, isConsumerMode }: any) => {
    return (

        <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Brain className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">
                🧠 AI Insights Dashboard
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Your centralized intelligence hub - tracking patterns, opportunities, and optimizations across all your {isConsumerMode ? 'renovation projects' : 'construction business'}
            </p>

            <div className="flex items-center justify-center gap-4 mt-6">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Clock className="w-4 h-4" />
                    Last updated: {lastUpdated}
                </div>
                <Button onClick={refreshInsights} variant="outline" size="sm">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                </Button>
            </div>
        </div>)
}

export default Header