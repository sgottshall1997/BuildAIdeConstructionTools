import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import FeedbackButton from "@/components/feedback-button";
import { useLocation } from "wouter";
import {
  MessageSquare,
  Send,
  Sparkles,
  Home,
  DollarSign,
  Calendar,
  FileText,
  CheckCircle,
  Clock
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import FeatureOverview from "@/components/homeowner-chat/feature-overview";
import ChatInput from "@/components/homeowner-chat/chat-input";
import ChatMessages from "@/components/homeowner-chat/chat-messages";

export default function HomeownerChat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Array<{ id: string, type: 'user' | 'assistant', content: string, loadTime?: string }>>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [testResult, setTestResult] = useState("");
  const [isTesting, setIsTesting] = useState(false);
  const [, navigate] = useLocation();

  // Convert phrases to smart links
  const linkifyAIResponse = (text: string) => {
    let linkedText = text.replace(/search your local city site/i, '<a href="https://www.google.com/search?q=city+permit+office" target="_blank" class="text-blue-600 underline">search your local city site</a>');
    linkedText = linkedText.replace(/permit office/i, '<a href="https://www.google.com/search?q=local+permit+office" target="_blank" class="text-blue-600 underline">permit office</a>');
    return linkedText;
  };

  const starterPrompts = [
    "🛁 Best ROI renovation?",
    "🧱 Is it safe to DIY tile?",
    "💡 Budget under $15K?",
    "🔧 How to choose a general contractor?",
    "📋 Do I need permits for bathroom work?",
    "⏰ How long does flooring take?"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isLoading) return;

    const userMessage = { id: Date.now().toString(), type: 'user' as const, content: question };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const response = await apiRequest('POST', '/api/homeowner-chat', { question: question.trim() });

      if (response.ok) {
        const data = await response.json();
        const aiMessage = {
          id: (Date.now() + 1).toString(),
          type: 'assistant' as const,
          content: data.response
        };
        setMessages(prev => [...prev, aiMessage]);

        // Easter egg: Check if AI mentions Permit Tool
        if (data.response.includes("permit") || data.response.includes("Permit")) {
          setTimeout(() => {
            const toolSuggestion = {
              id: (Date.now() + 2).toString(),
              type: 'assistant' as const,
              content: "💡 Want me to open the Permit Research Tool? It can help you find specific permit requirements for your city!"
            };
            setMessages(prev => [...prev, toolSuggestion]);
          }, 2000);
        }
      } else {
        throw new Error('Failed to get response');
      }
    } catch (error) {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant' as const,
        content: "I'm sorry, I'm having trouble connecting right now. Please try again later or contact support if the issue persists."
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setQuestion("");
    }
  };

  const handleExampleClick = async (prompt: string) => {
    if (isLoading) return;

    // Set the question and immediately submit it
    setQuestion(prompt);

    const userMessage = { id: Date.now().toString(), type: 'user' as const, content: prompt };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const startTime = Date.now();

    try {
      const response = await apiRequest('POST', '/api/ai/homeowner-chat', { question: prompt });

      const data = await response.json();
      const endTime = Date.now();
      const loadTime = `${((endTime - startTime) / 1000).toFixed(1)}s`;

      if (response.ok) {
        const assistantMessage = {
          id: (Date.now() + 1).toString(),
          type: 'assistant' as const,
          content: data.response,
          loadTime
        };
        setMessages(prev => [...prev, assistantMessage]);

        // Auto-scroll to response
        setTimeout(() => {
          const lastMessage = document.querySelector('[data-last-message]');
          if (lastMessage) {
            lastMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } else {
        throw new Error('Failed to get response');
      }
    } catch (error) {
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        type: 'assistant' as const,
        content: "I'm sorry, I'm having trouble connecting right now. Please try again later or contact support if the issue persists."
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setQuestion("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            🏠 Home Renovation Assistant
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Get instant answers to all your renovation questions. From permits to best practices, ask anything!
          </p>

          {/* AI Beta Disclaimer */}
          <div className="mt-6 p-3 bg-amber-50 border border-amber-200 rounded-lg inline-block">
            <p className="text-sm text-amber-700 italic">
              ⚡ AI beta - responses may vary. For complex projects, consider consulting a professional.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* First-time Greeting & Starter Prompts */}
          {messages.length === 0 && (
            <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Sparkles className="w-5 h-5 text-green-600" />
                  Welcome! Let's get started
                </CardTitle>
                <div className="text-slate-600 mb-3 p-3 bg-green-50 rounded-lg border border-green-200">
                  👋 Hi! I'm your home renovation assistant. Ask me anything — from budgeting tips to finding the right contractor.
                </div>
                <CardDescription>
                  Click any example below or type your own question
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2 flex-wrap mb-4">
                  {starterPrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => handleExampleClick(prompt)}
                      className="text-sm px-3 py-2 rounded-lg border border-green-300 hover:bg-green-50 transition-colors text-green-700 hover:text-green-800"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Chat Messages */}
          {messages.length > 0 && (
            <ChatMessages isLoading={isLoading} messages={messages} linkifyAIResponse={linkifyAIResponse} navigate={navigate} />
          )}

          {/* Chat Input */}
          <ChatInput handleSubmit={handleSubmit} question={question} setQuestion={setQuestion} isLoading={isLoading} />

          {/* Features Overview */}
          <FeatureOverview />
        </div>
      </div>

      {/* Feedback Button */}
      <FeedbackButton toolName="Homeowner Chat Assistant" />
    </div>
  );
}