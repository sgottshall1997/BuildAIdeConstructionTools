import { ModeToggle } from '@/components/mode-toggle'
import ToolCard from '@/components/tool-card'
import { tools } from '@/mock-data'
import React from 'react'

const RenovationToolkit = ({ handleToolClick }: any) => {
    return (
        <div className="w-full max-w-6xl mx-auto px-4 mb-12">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-green-900 dark:text-green-100">Your Renovation Toolkit</h1>
                <ModeToggle />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {tools.map((tool) => (
                    <div key={tool.id} className="h-full">
                        <ToolCard
                            tool={tool}
                            categoryColor="green"
                            onToolClick={() => handleToolClick(tool.href)}
                        />
                    </div>
                ))}
            </div>
        </div>)
}

export default RenovationToolkit