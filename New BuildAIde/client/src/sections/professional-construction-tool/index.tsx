import ToolCard from '@/components/tool-card'
import { proTools } from '@/mock-data'
import React from 'react'
import { useLocation } from 'wouter';

const ProfessionalConstructionTools = () => {
    const [, setLocation] = useLocation();

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Professional Construction Tools */}
            <div className="w-full max-w-6xl mx-auto px-4 mb-12">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold text-blue-900 dark:text-blue-100">Professional Construction Tools</h1>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {proTools.map((tool) => (
                        <div key={tool.id} className="h-full">
                            <ToolCard
                                tool={tool}
                                categoryColor="blue"
                                onToolClick={() => setLocation(tool.href)}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>)
}

export default ProfessionalConstructionTools