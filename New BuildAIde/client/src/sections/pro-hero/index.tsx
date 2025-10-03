import { Activity, Calendar, CheckCircle } from 'lucide-react'
import React from 'react'

const ProHeroSection = () => {
    return (
        <div className="bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Welcome to BuildAIde Pro
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">
                        Smart project management, scheduling, and quoting for construction professionals
                    </p>

                    {/* Key Benefits - 3 Column Layout to Match Consumer */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <CheckCircle className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Estimate Smarter</h3>
                            <p className="text-blue-100">— Fast & reliable project estimates</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Calendar className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Schedule Confidently</h3>
                            <p className="text-blue-100">— Visual timelines + crew assignments</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Activity className="w-8 h-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Manage Like a Pro</h3>
                            <p className="text-blue-100">— Track leads, permits, budgets in one place</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>)
}

export default ProHeroSection