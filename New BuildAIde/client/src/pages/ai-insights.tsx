import { useState, useEffect } from "react";
import {
  TrendingUp,
  TrendingDown,
  Target,
} from "lucide-react";
import { useLocation } from "wouter";
import FeedbackButton from "@/components/feedback-button";
import { ChatInsight, FlipInsight, ScheduleInsight, TrendInsight } from "@/interfaces";
import { mockChatInsights, mockFlipInsights, mockScheduleInsights, mockTrendInsights } from "@/mock-data";
import Header from "@/components/ai-insights/header";
import SummaryCard from "@/components/ai-insights/summary-cards";
import DetailedInsights from "@/components/ai-insights/detailed-insights";



export default function AIInsights() {
  const [location] = useLocation();
  const isConsumerMode = sessionStorage.getItem('userMode') === 'consumer' || location.includes('consumer');

  const [flipInsights, setFlipInsights] = useState<FlipInsight[]>([]);
  const [scheduleInsights, setScheduleInsights] = useState<ScheduleInsight[]>([]);
  const [chatInsights, setChatInsights] = useState<ChatInsight[]>([]);
  const [trendInsights, setTrendInsights] = useState<TrendInsight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');


  useEffect(() => {
    // Simulate loading insights
    setIsLoading(true);
    setTimeout(() => {
      setFlipInsights(mockFlipInsights);
      setScheduleInsights(mockScheduleInsights);
      setChatInsights(mockChatInsights);
      setTrendInsights(mockTrendInsights);
      setLastUpdated(new Date().toLocaleString());
      setIsLoading(false);
    }, 1500);
  }, []);


  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800 border-green-200';
      case 'good': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'caution': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'warning': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-red-600" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-green-600" />;
      default: return <Target className="w-4 h-4 text-blue-600" />;
    }
  };

  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case 'flip': return '🏠';
      case 'permits': return '📋';
      case 'materials': return '🔨';
      case 'scheduling': return '📅';
      default: return '💬';
    }
  };

  const refreshInsights = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date().toLocaleString());
      setIsLoading(false);
    }, 1000);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <h2 className="text-xl font-semibold text-slate-700">Analyzing AI Insights...</h2>
          <p className="text-slate-500">Gathering intelligence from across your projects</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <Header
          lastUpdated={lastUpdated}
          refreshInsights={refreshInsights}
          isConsumerMode={isConsumerMode}
        />

        {/* Summary Cards */}
        <SummaryCard
          trendInsights={trendInsights}
          flipInsights={flipInsights}
          scheduleInsights={scheduleInsights}
          chatInsights={chatInsights}
        />

        {/* Detailed Insights */}
        <DetailedInsights
          flipInsights={flipInsights}
          getStatusColor={getStatusColor}
          getStatusIcon={getStatusColor}
          getTrendIcon={getTrendIcon}
          getCategoryEmoji={getCategoryEmoji}
          scheduleInsights={scheduleInsights}
          chatInsights={chatInsights}
          trendInsights={trendInsights}
        />

        {/* AI Beta Disclaimer */}
        <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm text-amber-700 italic text-center">
            ⚡ AI Insights are in beta. Data is analyzed from your project interactions and may vary in accuracy.
          </p>
        </div>

        {/* Feedback Button */}
        <FeedbackButton toolName="AI Insights Dashboard" />
      </div>
    </div>
  );
}