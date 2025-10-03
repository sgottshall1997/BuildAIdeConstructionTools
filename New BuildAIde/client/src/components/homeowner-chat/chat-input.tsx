import React from 'react'
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Send } from 'lucide-react';

const ChatInput = ({ handleSubmit, question, setQuestion, isLoading }: any) => {
    return (
        <Card className="shadow-lg border-0 bg-white/90 backdrop-blur">
            <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Textarea
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Ask a question, e.g. 'How do I remodel a small bathroom?'"
                        className="min-h-[100px] resize-none"
                        disabled={isLoading}
                    />
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-500">
                            {question.length}/500 characters
                        </span>
                        <Button
                            type="submit"
                            disabled={!question.trim() || isLoading}
                            className="bg-green-600 hover:bg-green-700"
                        >
                            {isLoading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                    Thinking...
                                </>
                            ) : (
                                <>
                                    <Send className="w-4 h-4 mr-2" />
                                    Ask Question
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>)
}

export default ChatInput