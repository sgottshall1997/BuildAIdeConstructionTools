import React from 'react'
import { Badge } from "@/components/ui/badge";
import { Sparkles } from 'lucide-react';

const HeroHeader = () => {
    return (
        <div>
            <Badge className="mb-6 bg-blue-100 text-blue-800 border-blue-200 px-4 py-2">
                <Sparkles className="w-4 h-4 mr-2" />
                Now in Early Access
            </Badge>

            <h1 className="text-5xl md:text-7xl font-bold text-green-300 mb-4 leading-tight">
                BuildAIde
            </h1>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-700 mb-6 leading-tight text-center">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    Your AI-Powered Construction & Renovation Assistant
                </span>
            </h2>

            <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed text-center font-semibold">
                Plan smarter, estimate faster, and make informed decisions with our AI tools - whether you're a contractor or a homeowner.
            </p>
        </div>
    )
}

export default HeroHeader