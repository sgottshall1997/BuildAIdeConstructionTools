import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageCircle } from 'lucide-react';

const ContinueConversation = () => {
    return (
        <Card className="border border-[#DEE8FD80] rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
            <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                <MessageCircle className="h-5 w-5 mr-2" />
                <CardTitle className="text-lg">Continue the Conversation</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border-l-4 border-blue-500">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Your Original Request:</div>
                    <div className="text-blue-700 dark:text-blue-300 font-medium">"Interior waterproofing and block wall repairs with steel column installation"</div>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                    Have questions about your estimate? Ask Spence the Builder!
                </p>
            </CardContent>
        </Card>)
}

export default ContinueConversation;