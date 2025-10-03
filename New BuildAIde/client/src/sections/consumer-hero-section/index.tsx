import { DollarSign, Lightbulb, TrendingUp } from 'lucide-react'
import React from 'react'

const ConsumerHero = () => {
    return (
        <div className="bg-gradient-to-r from-green-600 via-green-700 to-green-800 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">
                        Welcome to BuildAIde — Homeowner Edition
                    </h1>
                    <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
                        Your complete renovation planning toolkit designed specifically for homeowners
                    </p>

                    {/* Key Benefits - 3 Column Layout to Match Pro */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Lightbulb className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Plan Smarter</h3>
                            <p className="text-green-100">— Explore project costs and timelines before you commit</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <DollarSign className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Budget Confidently</h3>
                            <p className="text-green-100">— Compare contractor quotes and set realistic budgets</p>
                        </div>

                        <div className="text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <TrendingUp className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-3">Manage Like a Pro</h3>
                            <p className="text-green-100">— Track permits, budgets, and timelines in one place</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>)
}

export default ConsumerHero