import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Mail, MessageSquare } from 'lucide-react';
import { Button } from '../ui/button';

const ShareFuctionality = () => {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center">
                    <Download className="h-5 w-5 mr-2" />
                    <CardTitle className="text-lg">Export & Share</CardTitle>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                    Export your estimate as PDF or spreadsheet, or draft a professional email
                </p>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
                    <div className="flex items-start">
                        <MessageSquare className="h-4 w-4 text-yellow-600 mr-2 mt-0.5" />
                        <div className="text-sm">
                            <span className="font-medium text-yellow-800 dark:text-yellow-200">Pro Tip:</span>
                            <span className="text-yellow-700 dark:text-yellow-300 ml-1">
                                Use the buttons below to copy your estimate details, improve wording with AI, or export professional documents.
                            </span>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    <Button variant="outline" className="text-sm">
                        Copy to Clipboard
                    </Button>
                    <Button variant="outline" className="text-sm">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Improve Wording (AI)
                    </Button>
                    <Button variant="outline" className="text-sm">
                        <Mail className="h-4 w-4 mr-1" />
                        Draft Email
                    </Button>
                </div>
                <div className="space-y-3">
                    <h4 className="font-medium">Export Summary</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <div className="text-gray-600 dark:text-gray-400">Project Type</div>
                            <div className="font-medium">Basement-Waterproofing</div>
                        </div>
                        <div>
                            <div className="text-gray-600 dark:text-gray-400">Area</div>
                            <div className="font-medium">200 sq ft</div>
                        </div>
                        <div>
                            <div className="text-gray-600 dark:text-gray-400">Quality</div>
                            <div className="font-medium">Standard</div>
                        </div>
                        <div>
                            <div className="text-gray-600 dark:text-gray-400">Total Cost</div>
                            <div className="font-medium text-purple-600">$30,000</div>
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Export Format</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option value="">Choose export format</option>
                        <option value="pdf">PDF Document</option>
                        <option value="excel">Excel Spreadsheet</option>
                        <option value="csv">CSV File</option>
                    </select>
                </div>
                <Button className="w-full bg-royalBlue  hover:bg-royalBlue hover:opacity-90">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                </Button>
                <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center">
                    <span className="mr-1">⚠️</span>
                    AI beta features - Results may vary. Professional judgment recommended.
                </div>
                <div className="flex justify-between pt-4">
                    <Button variant="outline">
                        Create New Estimate
                    </Button>
                    <Button className="bg-royalBlue  hover:bg-royalBlue hover:opacity-90">
                        Return to Dashboard
                    </Button>
                </div>
            </CardContent>
        </Card>)
}

export default ShareFuctionality