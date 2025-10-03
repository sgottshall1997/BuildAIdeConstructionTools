import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from 'lucide-react';
import { Button } from '../ui/button';

const ClientFeedback = () => {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    <CardTitle className="text-lg">How was your estimate experience?</CardTitle>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Help us improve our service by sharing your feedback
                </p>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <label className="text-sm font-medium mb-2 block">Was this estimate helpful?</label>
                    <div className="flex space-x-4">
                        <Button variant="outline" size="sm">
                            👍 Yes, helpful
                        </Button>
                        <Button variant="outline" size="sm">
                            Not helpful
                        </Button>
                    </div>
                </div>
                <div>
                    <label className="text-sm font-medium mb-2 block">Rate your overall experience</label>
                    <div className="flex space-x-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                className="text-2xl text-gray-300 hover:text-yellow-400 cursor-pointer transition-colors"
                            >
                                ⭐
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="text-sm font-medium mb-2 block">Additional comments (optional)</label>
                    <textarea
                        placeholder="Tell us what you liked or how we can improve..."
                        rows={3}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <Button className="w-full bg-royalBlue  hover:bg-royalBlue hover:opacity-90">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Submit Feedback
                </Button>
            </CardContent>
        </Card>)
}

export default ClientFeedback;