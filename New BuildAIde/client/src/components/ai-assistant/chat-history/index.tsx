import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Copy, Download, Mail } from 'lucide-react';

const ChatHistory = ({ chatHistory, copyToClipboard, emailResponse, exportToPDF }: any) => {
    return (
        <div className="space-y-4 mb-6">
            {chatHistory.map((message: any) => (
                <Card key={message.id} id={`message-${message.id}`} className="border-l-4 border-l-blue-500">
                    <CardContent className="p-6">
                        {/* Question */}
                        <div className="mb-4">
                            <Badge variant="secondary" className="mb-2">Question</Badge>
                            <p className="text-slate-700 font-medium">{message.question}</p>
                        </div>

                        <Separator className="my-4" />

                        {/* Answer */}
                        <div className="mb-4">
                            <Badge variant="default" className="mb-2">Spence the Builder Answer</Badge>
                            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                                <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                                    {message.answer}
                                </p>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-2 pt-4 border-t">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => copyToClipboard(message.answer)}
                            >
                                <Copy className="h-4 w-4 mr-2" />
                                Copy
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => emailResponse(message)}
                            >
                                <Mail className="h-4 w-4 mr-2" />
                                Email
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => exportToPDF(message)}
                            >
                                <Download className="h-4 w-4 mr-2" />
                                Export PDF
                            </Button>
                            <div className="ml-auto text-sm text-slate-500">
                                {message.timestamp.toLocaleString()}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}

export default ChatHistory;