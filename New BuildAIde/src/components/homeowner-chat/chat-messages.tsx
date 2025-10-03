import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare } from 'lucide-react';
import { Button } from '../ui/button';

const ChatMessages = ({ messages, linkifyAIResponse, navigate, isLoading }: any) => {
    return (
        <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                    <MessageSquare className="w-5 h-5 text-green-600" />
                    Conversation
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-96 overflow-y-auto">
                {messages.map((message: any) => (
                    <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${message.type === 'user'
                            ? 'bg-green-600 text-white'
                            : 'bg-slate-100 text-slate-900'
                            }`}>
                            {message.type === 'assistant' ? (
                                <div
                                    className="text-sm whitespace-pre-wrap"
                                    dangerouslySetInnerHTML={{ __html: linkifyAIResponse(message.content) }}
                                />
                            ) : (
                                <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            )}

                            {/* Easter egg: Permit Tool button */}
                            {message.content.includes("Want me to open the Permit Research Tool?") && (
                                <Button
                                    onClick={() => navigate("/permit-research")}
                                    size="sm"
                                    className="mt-3 bg-blue-600 hover:bg-blue-700 text-white w-full"
                                >
                                    Open Permit Research Tool
                                </Button>
                            )}
                        </div>
                    </div>
                ))}
                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-slate-100 text-slate-900 px-4 py-2 rounded-lg">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                                <div className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>)
}

export default ChatMessages