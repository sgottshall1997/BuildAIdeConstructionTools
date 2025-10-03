import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Copy, Send, Bot, FileText, Mail, Download, History, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { ChatMessage } from "@/interfaces/ai-assistant";
import AIAssistantHeader from "@/components/ai-assistant/header";
import QuickQuestion from "@/components/ai-assistant/quick-questions";
import LiveChart from "@/components/ai-assistant/live-chat";
import ChatHistory from "@/components/ai-assistant/chat-history";

export default function AIAssistant() {

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [showHistory, setShowHistory] = useState(true);
  const { toast } = useToast();

  const handlePromptClick = async (prompt: string) => {
    if (isLoading) return;

    // Set the input and immediately submit it
    setInput(prompt);
    setIsLoading(true);

    try {

      const response = await apiRequest('POST', '/api/ai-assistant', {
        message: prompt,
        context: "construction_assistant"
      });

      const data = await response.json();

      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        question: prompt,
        answer: data.response,
        timestamp: new Date()
      };

      setChatHistory(prev => [newMessage, ...prev]);

      // Auto-scroll to bottom of chat
      setTimeout(() => {
        const chatContainer = document.querySelector('.max-h-96.overflow-y-auto');
        if (chatContainer) {
          chatContainer.scrollTop = chatContainer.scrollHeight;
        }
      }, 100);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get response from AI assistant. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setInput("");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value.length > 500) {
      toast({
        title: "Limit Exceeded",
        description: "You can only enter up to 500 characters.",
        variant: "destructive",
      });
      return;
    }
    setInput(value);
  };


  const handleSubmit = async () => {
    if (!input.trim() || isLoading) return;

    setIsLoading(true);
    const currentInput = input;
    setInput("");

    try {

      const response = await apiRequest('POST', '/api/ai-assistant', {
        message: currentInput,
        context: "construction_assistant"
      });

      if (!response.ok) {
        throw new Error("Failed to generate bid");
      }
      const data = await response.json();

      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        question: currentInput,
        answer: data.response,
        timestamp: new Date()
      };

      setChatHistory(prev => [newMessage, ...prev]);

      // Auto-scroll to bottom of chat
      setTimeout(() => {
        const chatContainer = document.querySelector('.max-h-96.overflow-y-auto');
        if (chatContainer) {
          chatContainer.scrollTop = chatContainer.scrollHeight;
        }
      }, 100);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.message || "Failed to get response from AI assistant. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Response copied to clipboard",
    });
  };

  const exportToPDF = (message: ChatMessage) => {
    // This would integrate with your existing PDF export functionality
    toast({
      title: "PDF Export",
      description: "PDF export functionality would be implemented here",
    });
  };

  const emailResponse = (message: ChatMessage) => {
    const subject = `Spence the Builder Response: ${message.question.substring(0, 50)}...`;
    const body = `Question: ${message.question}\n\nAnswer: ${message.answer}`;
    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoLink);
  };

  return (
    <div className="container mx-auto p-6 max-w-4xl">

      {/* Header */}
      <AIAssistantHeader />

      {/* Quick Suggestion Chips */}
      <QuickQuestion setInput={setInput} />

      {/* Live Chat Interface */}
      <LiveChart
        chatHistory={chatHistory}
        isLoading={isLoading}
        input={input}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
      />


      {/* Chat History Toggle */}
      {chatHistory.length > 0 && (
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Recent Conversations</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowHistory(!showHistory)}
          >
            <History className="h-4 w-4 mr-2" />
            {showHistory ? 'Hide' : 'Show'} History ({chatHistory.length})
          </Button>
        </div>
      )}

      {/* Chat History */}
      {showHistory && chatHistory.length > 0 && (
        <ChatHistory
          chatHistory={chatHistory}
          copyToClipboard={copyToClipboard}
          emailResponse={emailResponse}
          exportToPDF={exportToPDF}
        />
      )}

      {/* Empty State */}
      {chatHistory.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <Bot className="h-16 w-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-slate-700 mb-2">
              Ready to Help!
            </h3>
            <p className="text-slate-500 mb-4">
              Click a quick question above or type your own construction question to get started.
            </p>
            <Badge variant="outline">
              Powered by GPT-4 for construction expertise
            </Badge>
          </CardContent>
        </Card>
      )}
    </div>
  );
}