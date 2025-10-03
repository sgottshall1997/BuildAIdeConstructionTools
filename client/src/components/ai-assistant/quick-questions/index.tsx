import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from 'lucide-react';
import { Button } from "@/components/ui/button";

const QuickQuestion = ({ setInput }: any) => {
    return (
        <Card className="mb-6">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-orange-500" />
                    Quick Questions
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                    {[
                        "🏗 How do I handle permit delays?",
                        "📅 How should I schedule subcontractors?",
                        "💰 Ways to cut material costs",
                        "📋 What's a fair markup for my work?",
                        "⚠️ Common construction red flags?",
                        "📧 How to follow up with clients?"
                    ].map((suggestion, idx) => (
                        <Button
                            key={idx}
                            variant="outline"
                            size="sm"
                            className="text-sm h-auto py-2 px-3 hover:bg-blue-50 hover:border-blue-300"
                            onClick={() => setInput(suggestion.substring(2))} // Remove emoji
                        >
                            {suggestion}
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>)
}

export default QuickQuestion;