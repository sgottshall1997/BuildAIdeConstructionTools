import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useFreemium } from "@/hooks/use-freemium";
import EmailSignupModal from "@/components/email-signup-modal";
import FeedbackButton from "@/components/feedback-button";
import { apiRequest } from "@/lib/queryClient";
import ConsumerHero from "@/sections/consumer-hero-section";
import RenovationToolkit from "@/sections/renovation-toolkit";
import MarketTrends from "@/components/market-trends";
import { ProgressCard } from "@/components/progress-report";
import { TipsCard } from "@/components/tips-card";

export default function ConsumerDashboardEnhanced() {
  const [location, setLocation] = useLocation();
  const {
    trackToolUsage,
    showSignupModal,
    handleEmailSubmitted,
    closeSignupModal,
    remainingUses
  } = useFreemium();

  // Fetch material prices for market trends
  const { data: materialPrices } = useQuery({
    queryKey: ["/api/material-prices"],
    queryFn: async () => {
      try {
        const resp = await apiRequest('GET', '/api/material-prices');
        if (!resp.ok) throw Error('Failed to get real estate listings');
        const result = await resp.json();
        return result
      } catch (error) {
        console.log("🚀 ~ queryFn: ~ error:", error)
      }
    }
  });

  // Get user's location and progress from session storage
  const [userLocation, setUserLocation] = useState("");
  const [userProgress, setUserProgress] = useState<{ completed: number, total: number } | null>(null);

  useEffect(() => {
    // Check for stored location data
    const storedLocation = sessionStorage.getItem('userLocation');
    if (storedLocation) {
      setUserLocation(storedLocation);
    }

    // Check for progress data (from previous wizard completion)
    const wizardProgress = sessionStorage.getItem('wizardProgress');
    if (wizardProgress) {
      try {
        const progress = JSON.parse(wizardProgress);
        setUserProgress(progress);
      } catch (error) {
        console.error('Error parsing progress data:', error);
      }
    }
  }, []);

  const handleToolClick = (toolPath: string) => {
    trackToolUsage("");
    setLocation(toolPath);
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      {/* Hero Section */}
      <ConsumerHero />

      <div className="container mx-auto px-4 py-8 bg-white dark:bg-slate-900 min-h-screen">
        {/* Main Tools Grid */}
        <RenovationToolkit handleToolClick={handleToolClick} />

        {/* Market Insights Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">

          {/* Market Trends */}
          <MarketTrends />

          {/* Progress Tracker */}
          <ProgressCard userProgress={userProgress} />
        </div>

        {/* Pro Tips Section */}

        <TipsCard

          leftTips={[
            "Always budget 15-20% extra for unexpected costs",
            "Best time to renovate: Fall/Winter for better contractor rates",
            "Get 3+ quotes and check references before hiring"
          ]}

          rightTips={[
            "Research permits early - they can take 2-8 weeks",
            "Order materials 10% extra to account for waste",
            "Document everything with photos for insurance"
          ]} />

        {/* Email Signup Modal */}
        {showSignupModal && (
          <EmailSignupModal
            isOpen={showSignupModal}
            onClose={closeSignupModal}
            onEmailSubmitted={handleEmailSubmitted}
            remainingUses={remainingUses}
          />
        )}
      </div>

      {/* Feedback Button */}
      <FeedbackButton toolName="Consumer Dashboard" />
    </div>
  );
}