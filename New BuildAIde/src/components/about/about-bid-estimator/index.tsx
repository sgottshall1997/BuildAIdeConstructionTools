import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Calculator, Clock, FileText, Shield, TrendingUp } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';
const BidEstimator = () => {

    const [, setLocation] = useLocation();

    return (
        <Card className="border-blue-200 bg-blue-50/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                    <Calculator className="h-6 w-6 text-blue-600" />
                    Project Bid Estimator
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">Core Tool</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-slate-700 leading-relaxed">
                    Create accurate, professional project estimates in just a few minutes. Walk through a comprehensive form and generate complete bid packages including:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <Calculator className="h-5 w-5 text-blue-600" />
                        <span className="text-slate-700">Detailed cost estimates by category</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <TrendingUp className="h-5 w-5 text-green-600" />
                        <span className="text-slate-700">Labor and material breakdowns</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <Clock className="h-5 w-5 text-orange-600" />
                        <span className="text-slate-700">Timeline and complexity analysis</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <FileText className="h-5 w-5 text-purple-600" />
                        <span className="text-slate-700">Professional PDF proposals</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <Shield className="h-5 w-5 text-red-600" />
                        <span className="text-slate-700">Risk assessment and mitigation</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <Brain className="h-5 w-5 text-indigo-600" />
                        <span className="text-slate-700">AI-powered cost insights</span>
                    </div>
                </div>

                <div className="flex gap-4 mt-6">
                    <Button
                        onClick={() => setLocation("/estimator")}
                        className="bg-blue-600 hover:bg-blue-700"
                    >
                        <Calculator className="h-4 w-4 mr-2" />
                        Create Estimate
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default BidEstimator