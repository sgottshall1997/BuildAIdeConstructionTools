import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Send } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const LiveChart = ({ chatHistory, isLoading, input, handleInputChange, handleSubmit }: any) => {
    return (
        <Card className="mb-6">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-blue-600" />
                    Chat with Virtual Assistant
                    <Badge variant="secondary" className="text-xs">Powered by GPT-4</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {/* Chat Messages */}
                <div className="max-h-96 overflow-y-auto space-y-3 p-4 bg-gray-50 rounded-lg border">
                    {chatHistory.length === 0 && (
                        <div className="text-center py-8">
                            <Bot className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                            <h3 className="text-lg font-semibold text-slate-800 mb-2">
                                👋 Hi! I'm your Virtual Construction Assistant
                            </h3>
                            <p className="text-slate-600 mb-3">
                                Ask me anything about construction, estimates, permits, or project management!
                            </p>
                            <Badge variant="outline" className="text-xs text-blue-600 border-blue-300">
                                🧠 Powered by GPT-4 AI
                            </Badge>
                        </div>
                    )}
                    {chatHistory.slice().reverse().map((message: any) => (
                        <div key={message.id} className="space-y-3">
                            {/* User Question */}
                            <div className="flex justify-end">
                                <div className="bg-blue-600 text-white p-3 rounded-lg max-w-xs">
                                    <p className="text-sm">{message.question}</p>
                                </div>
                            </div>
                            {/* AI Response */}
                            <div className="flex justify-start">
                                <div className="bg-white border p-3 rounded-lg max-w-md">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Bot className="h-4 w-4 text-blue-600" />
                                        <span className="text-xs font-medium text-blue-600">Virtual Assistant</span>
                                    </div>
                                    <p className="text-sm text-slate-700 whitespace-pre-wrap">{message.answer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-white border p-3 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <Bot className="h-4 w-4 text-blue-600 animate-pulse" />
                                    <div className="flex items-center gap-1">
                                        <span className="text-sm text-slate-600">🤖 AI is thinking</span>
                                        <div className="flex space-x-1">
                                            <div className="w-1 h-1 bg-blue-600 rounded-full animate-bounce"></div>
                                            <div className="w-1 h-1 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                            <div className="w-1 h-1 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div className="flex gap-2">
                    <Textarea
                        value={input}
                        onChange={handleInputChange}
                        placeholder="Ask about a project, client email, permit, cost, timeline, or any construction question..."
                        className="flex-1 min-h-[60px]"
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                                handleSubmit();
                            }
                        }}
                    />
                    <Button
                        onClick={handleSubmit}
                        disabled={!input.trim() || isLoading}
                        className="flex items-center gap-2"
                    >
                        {isLoading ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        ) : (
                            <Send className="h-4 w-4" />
                        )}
                    </Button>
                </div>
                <p className="text-xs text-slate-500 text-center">
                    Tip: Use Ctrl+Enter to submit quickly
                </p>
            </CardContent>
        </Card>)
}

export default LiveChart