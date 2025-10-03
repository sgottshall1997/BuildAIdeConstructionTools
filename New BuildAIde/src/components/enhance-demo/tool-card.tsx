import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Play, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const ToolCard = ({ tool, setHighlightedTool, handleFeedback, highlightedTool, showTooltips }: any) => {
    return (
        <Card
            key={tool.id}
            className={`relative overflow-hidden transition-all duration-300 hover:shadow-xl ${highlightedTool === tool.id ? 'ring-2 ring-blue-500 shadow-lg' : ''
                }`}
            onMouseEnter={() => setHighlightedTool(tool.id)}
            onMouseLeave={() => setHighlightedTool(null)}
        >
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-100 rounded-lg">
                            <tool.icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <CardTitle className="text-lg">{tool.title}</CardTitle>
                            <Badge variant="outline" className="mt-1 text-xs">
                                {tool.highlight}
                            </Badge>
                        </div>
                    </div>
                </div>
                <CardDescription className="mt-2">
                    {tool.description}
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
                {/* Sample Input Preview */}
                <div className="bg-gray-50 rounded-lg p-3">
                    <h4 className="font-semibold text-sm text-gray-700 mb-2">Sample Input:</h4>
                    <div className="space-y-1 text-xs text-gray-600">
                        {Object.entries(tool.sampleInput).slice(0, 3).map(([key, value]: any) => (
                            <div key={key} className="flex justify-between">
                                <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                                <span className="font-medium">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sample Output Preview */}
                <div className="bg-green-50 rounded-lg p-3">
                    <h4 className="font-semibold text-sm text-green-700 mb-2">Expected Output:</h4>
                    <div className="text-xs text-green-600">
                        {typeof tool.sampleOutput === 'object' && tool.sampleOutput.explanation ? (
                            <p>{tool.sampleOutput.explanation}</p>
                        ) : (
                            <p>Detailed analysis with actionable insights</p>
                        )}
                    </div>
                </div>

                {/* Try Tool Button */}
                <Link href={tool.path}>
                    <Button className="w-full group">
                        <Play className="w-4 h-4 mr-2" />
                        Try This Tool
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </Link>

                {/* Quick Feedback */}
                <div className="flex items-center justify-center gap-2 pt-2 border-t">
                    <span className="text-xs text-gray-500">Helpful?</span>
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleFeedback(tool.id, 'positive')}
                        className="h-8 w-8 p-0"
                    >
                        <ThumbsUp className="w-4 h-4" />
                    </Button>
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleFeedback(tool.id, 'negative')}
                        className="h-8 w-8 p-0"
                    >
                        <ThumbsDown className="w-4 h-4" />
                    </Button>
                </div>
            </CardContent>

            {/* Tooltip for highlighted tool */}
            {showTooltips && highlightedTool === tool.id && (
                <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs rounded px-2 py-1 z-10">
                    Click to explore!
                </div>
            )}
        </Card>)
}

export default ToolCard