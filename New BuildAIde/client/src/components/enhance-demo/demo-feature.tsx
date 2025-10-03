import { CheckCircle, Info, Sparkles, Target, Users } from 'lucide-react'
import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";


const DemoFeatures = () => {
    return (
        <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200 mb-8">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-800">
                    <Info className="w-5 h-5" />
                    Demo Experience Features
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="text-center">
                        <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                        <h4 className="font-semibold text-gray-900">Realistic Data</h4>
                        <p className="text-sm text-gray-600">All tools pre-filled with authentic project scenarios</p>
                    </div>
                    <div className="text-center">
                        <Sparkles className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                        <h4 className="font-semibold text-gray-900">AI Responses</h4>
                        <p className="text-sm text-gray-600">Mock AI insights show platform capabilities</p>
                    </div>
                    <div className="text-center">
                        <Target className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                        <h4 className="font-semibold text-gray-900">User Journey</h4>
                        <p className="text-sm text-gray-600">Experience complete workflows end-to-end</p>
                    </div>
                    <div className="text-center">
                        <Users className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                        <h4 className="font-semibold text-gray-900">Dual Modes</h4>
                        <p className="text-sm text-gray-600">Switch between homeowner and professional views</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default DemoFeatures