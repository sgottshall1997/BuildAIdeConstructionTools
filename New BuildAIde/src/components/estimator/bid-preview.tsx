import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, MessageSquare } from 'lucide-react';
import { Button } from '../ui/button';

const BidPreview = () => {
    return (
        <Card className="border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-950/20">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <MessageSquare className="h-5 w-5 mr-2 text-blue-600" />
                        <CardTitle className="text-lg">Professional Bid Preview</CardTitle>
                    </div>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-400">
                    Each section can be enhanced with AI-powered professional language
                </p>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold">Project Proposal</h3>
                        <p className="text-gray-600 dark:text-gray-400">basement-waterproofing - sq ft</p>
                    </div>
                    <div className="text-xs bg-green-100 text-green-700 border border-green-300 px-2 py-1 rounded">
                        Ready for Client
                    </div>
                </div>
                <div className="grid grid-cols-4 gap-4 py-4">
                    <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600">$10,500</div>
                        <div className="text-sm text-gray-600">Materials</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-green-600">$9,000</div>
                        <div className="text-sm text-gray-600">Labor</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-orange-600">$1,500</div>
                        <div className="text-sm text-gray-600">Permits</div>
                    </div>
                    <div className="text-center">
                        <div className="text-2xl font-bold text-purple-600">$30,000</div>
                        <div className="text-sm text-gray-600">Total</div>
                    </div>
                </div>
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">Project Overview</h4>
                        <Button variant="ghost" size="sm">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            Improve with AI
                        </Button>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                        We will complete your basement-waterproofing with professional craftsmanship and attention to detail. This 0 square foot project will be completed using standard quality materials within the rush timeframe.
                    </p>
                </div>
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">Scope of Work</h4>
                        <Button variant="ghost" size="sm">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            Improve with AI
                        </Button>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                        Our team will handle all aspects of the project including material procurement, installation, cleanup, and final inspection. We will coordinate with local inspectors to ensure all work meets current building codes. Project includes all necessary permits and fees.
                    </p>
                </div>
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold flex items-center">
                            Timeline & Schedule
                        </h4>
                        <Button variant="ghost" size="sm">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            Improve with AI
                        </Button>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                        Project is scheduled to begin on the agreed start date and will be completed within rush. Weather delays and change orders may affect the completion date. We will provide weekly progress updates throughout the project.
                    </p>
                </div>
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold">Terms & Conditions</h4>
                        <Button variant="ghost" size="sm">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            Improve with AI
                        </Button>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm">
                        Payment is due in installments: 25% deposit to begin work, 50% at project midpoint, and 25% upon completion. All materials are warranted for one year. Labor warranty is provided for two years from project completion.
                    </p>
                </div>
                <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Contact Information</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <div className="font-medium text-blue-700 dark:text-blue-300">Shall's Construction</div>
                            <div className="text-gray-600 dark:text-gray-400">Licensed & Insured</div>
                            <div className="text-gray-600 dark:text-gray-400">License #: CON-2024-001</div>
                        </div>
                        <div className="text-right">
                            <div className="text-gray-600 dark:text-gray-400">Phone: (555) 123-4567</div>
                            <div className="text-gray-600 dark:text-gray-400">Email: info@shallsconstruction.com</div>
                            <div className="text-gray-600 dark:text-gray-400">www.shallsconstruction.com</div>
                        </div>
                    </div>
                </div>
                <div className="flex space-x-2">
                    <Button className="bg-royalBlue  hover:bg-royalBlue hover:opacity-90">
                        <Download className="h-4 w-4 mr-2" />
                        Export as PDF
                    </Button>
                    <Button variant="outline">
                        Send to Client
                    </Button>
                    <Button variant="outline">
                        Share with Team
                    </Button>
                </div>
            </CardContent>
        </Card>
    )
}

export default BidPreview