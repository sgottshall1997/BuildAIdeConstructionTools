import { HomeownerToolsSection } from '@/components/homeowner-tools'
import { ProfessionalToolsSection } from '@/components/professional-tools'
import React from 'react'

const FeatureOverview = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                    🧰 What You Can Do with BuildAIde
                </h2>
                <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                    Comprehensive tools for every stage of your construction or renovation project
                </p>
            </div>

            {/* Professional/Contractor Tools */}
            <ProfessionalToolsSection />

            {/* Homeowner/Consumer Tools */}
            <HomeownerToolsSection />
        </div>)
}

export default FeatureOverview;