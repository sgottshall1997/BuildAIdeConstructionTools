"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  FileText,
  Calculator,
  Calendar,
  Users,
  Shield,
  Sparkles,
  CheckCircle,
  Clock,
  Lightbulb,
} from "lucide-react";
import { robot } from "@/assets/svg";
import { useFieldValidation } from "@/components/ui/form-validation";
import DemoFeedback from "@/components/demo-feedback";
import { useDemoMode } from "@/hooks/useDemoMode";
import { apiRequest } from "@/lib/queryClient";

const RenovationConcierge = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isJoiningWaitlist, setIsJoiningWaitlist] = useState(false);
  const [recommendations, setRecommendations] = useState<any>(null);
  const [loadTime, setLoadTime] = useState<string | null>(null);
  const { toast } = useToast();
  const { isDemoMode } = useDemoMode();

  // Demo values
  const demoValues = isDemoMode
    ? {
        projectDescription: "I want to renovate my kitchen with new cabinets, countertops, and appliances. The space is about 200 sq ft and I'm looking for a modern design.",
        budgetRange: "25000",
        timeline: "3",
        topPriority: "Quality",
      }
    : {
        projectDescription: "",
        budgetRange: "",
        timeline: "",
        topPriority: "",
      };

  const {
    values: formData,
    updateField,
    reset,
  } = useFieldValidation(demoValues);

  const handleUseExample = () => {
    updateField("projectDescription", "I want to renovate my kitchen with new cabinets, countertops, and appliances. The space is about 200 sq ft and I'm looking for a modern design.");
    updateField("budgetRange", "25000");
    updateField("timeline", "3");
    updateField("topPriority", "Quality");
  };

  const handleGetRecommendations = async () => {
    if (!formData.projectDescription) {
      toast({
        title: "Project Description Required",
        description: "Please describe your renovation project to get AI recommendations.",
        variant: "destructive",
      });
      return;
    }

    setIsGenerating(true);
    const startTime = Date.now();

    try {
      const response = await apiRequest('POST', '/api/renovation-recommendations', {
        projectDetails: formData.projectDescription,
        budget: formData.budgetRange,
        timeline: formData.timeline,
        priorities: formData.topPriority
      });

      if (response.ok) {
        const data = await response.json();
        const endTime = Date.now();
        setLoadTime(((endTime - startTime) / 1000).toFixed(1));
        
        try {
          const parseRecommendation = JSON.parse(data.recommendations);
          setRecommendations(parseRecommendation.recommendations);
        } catch (parseError) {
          // If JSON parsing fails, use the raw response
          setRecommendations(data.recommendations);
        }

        // Scroll to recommendations after a brief delay
    setTimeout(() => {
          const recommendationsElement = document.getElementById('ai-recommendations');
          if (recommendationsElement) {
            recommendationsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);

      toast({
        title: "AI Recommendations Generated!",
        description: "Your personalized renovation guidance is ready.",
      });
      } else {
        throw new Error('Failed to get recommendations');
      }
    } catch (error: any) {
      console.error('🚀 Renovation Concierge Error:', error);
      
      // Fallback mock response if API is not available
      const mockRecommendations = {
        keyPriorities: [
          {
            title: "Kitchen Cabinets",
            budgetRange: "$8,000 - $15,000",
            goal: "Modern, durable storage solution",
            recommendation: "Consider semi-custom cabinets with soft-close hinges and full-extension drawers for optimal functionality."
          },
          {
            title: "Countertops",
            budgetRange: "$3,000 - $8,000",
            goal: "Beautiful, low-maintenance surface",
            recommendation: "Quartz countertops offer the best balance of durability, aesthetics, and maintenance for your budget."
          }
        ],
        budgetBreakdown: [
          { category: "Cabinets", range: "$8,000 - $15,000" },
          { category: "Countertops", range: "$3,000 - $8,000" },
          { category: "Appliances", range: "$4,000 - $10,000" },
          { category: "Labor", range: "$5,000 - $12,000" }
        ],
        timeline: [
          {
            phase: "Week 1-2: Planning & Permits",
            tasks: ["Finalize design", "Obtain permits", "Order materials"]
          },
          {
            phase: "Week 3-4: Demolition & Prep",
            tasks: ["Remove old cabinets", "Update electrical/plumbing", "Prepare surfaces"]
          },
          {
            phase: "Week 5-6: Installation",
            tasks: ["Install cabinets", "Install countertops", "Install appliances"]
          }
        ],
        note: "This is a mock response. Connect to the AI API for personalized recommendations based on your specific project details."
      };

      setRecommendations(mockRecommendations);
      
      toast({
        title: "Mock Recommendations Provided",
        description: "Using fallback data - API may be unavailable",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleJoinWaitlist = () => {
    setIsJoiningWaitlist(true);

    setTimeout(() => {
      toast({
        title: "Welcome to Early Access!",
        description: "You've been added to our renovation concierge waitlist.",
      });
      setIsJoiningWaitlist(false);
    }, 1500);
  };

  const features = [
    {
      icon: Calculator,
      title: "Smart Budget Breakdown",
      description: "Detailed cost estimates with material and labor pricing.",
    },
    {
      icon: Calculator,
      title: "Project Timeline",
      description: "Week-by-week schedule with critical milestones.",
    },
    {
      icon: Calculator,
      title: "Contractor Matching",
      description: "Recommendations for qualified local professionals.",
    },
    {
      icon: Calculator,
      title: "Permit Guidance",
      description: "Required permits and approval processes.",
    },
  ];

  return (
    <div className="w-full px-2 sm:px-4 py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-[24px] mt-1 font-semibold text-[#2A2A2A] mb-2">
          Renovation Concierge
        </h2>
        <p className="text-sm sm:text-[16px] text-[#696969] max-w-full font-[400] leading-[18px] sm:leading-[20px]">
          Your personal AI assistant for planning, budgeting, and managing home renovation projects from start to finish.
        </p>
      </div>

      <div className="space-y-6">
        {/* Tell Us About Your Project */}
        <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#1D3679' }} />
              Tell Us About Your Project
            </CardTitle>
            <CardDescription className="text-[#696969] text-sm sm:text-[16px] font-[400] leading-[18px] sm:leading-[20px]">
              Describe your renovation plans and get personalized AI recommendations.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6">
            {/* Project Description */}
            <div>
              <Label className="text-sm sm:text-[14px] text-[#2A2A2A] mb-2 block">Project Description</Label>
              <Textarea
                placeholder="Describe your renovation project in detail..."
                value={formData.projectDescription}
                onChange={(e) => updateField("projectDescription", e.target.value)}
                className="w-full min-h-[100px] sm:min-h-[120px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059] resize-none"
                style={{ outline: 'none', boxShadow: 'none' }}
              />
            </div>

            {/* Use Example Button */}
            <div className="flex justify-start">
              <Button
                onClick={handleUseExample}
                variant="outline"
                className="h-[44px] sm:h-[54px] px-4 sm:px-6 rounded-[12px] sm:rounded-[14px] border-[#1D3679] bg-[#1D3679] text-white text-sm sm:text-base"
              >
                Use Example Project
              </Button>
            </div>

            {/* Additional Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div>
                <Label className="text-sm sm:text-[14px] text-[#2A2A2A] mb-2 block">Budget Range</Label>
                <Input
                  type="text"
                  placeholder="e.g., $25,000"
                  value={formData.budgetRange}
                  onChange={(e) => updateField("budgetRange", e.target.value)}
                  className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                />
              </div>
              <div>
                <Label className="text-sm sm:text-[14px] text-[#2A2A2A] mb-2 block">Timeline</Label>
                <Input
                  type="text"
                  placeholder="e.g., 3 months"
                  value={formData.timeline}
                  onChange={(e) => updateField("timeline", e.target.value)}
                  className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                />
              </div>
              <div>
                <Label className="text-sm sm:text-[14px] text-[#2A2A2A] mb-2 block">Top Priority</Label>
                <Input
                  type="text"
                  placeholder="e.g., Quality"
                  value={formData.topPriority}
                  onChange={(e) => updateField("topPriority", e.target.value)}
                  className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                />
              </div>
            </div>

            {/* Get AI Recommendations Button */}
            <div className="flex justify-end">
              <Button
                onClick={handleGetRecommendations}
                disabled={isGenerating}
                className="w-full sm:w-auto h-[48px] sm:h-[54px] px-4 sm:px-6 bg-[#1D3679] text-white rounded-[12px] sm:rounded-[14px] hover:bg-[#1D3679] active:bg-[#1D3679] focus:bg-[#1D3679] text-sm sm:text-base"
              >
                {isGenerating ? "Generating..." : "Get AI Recommendations"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* What You'll Get */}
        <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#1D3679' }} />
              What You'll Get
            </CardTitle>
            <CardDescription className="text-[#696969] text-sm sm:text-[16px] font-[400] leading-[18px] sm:leading-[20px]">
              Comprehensive AI-powered renovation guidance.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:gap-6 mt-4 sm:mt-6">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-start gap-3 sm:gap-4">
                    <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 text-[#1D3679] flex-shrink-0" />
                    <div>
                      <h3 className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A] mb-1 sm:mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-xs sm:text-[14px] text-[#696969] leading-[16px] sm:leading-[20px]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* AI Recommendations Results */}
        {recommendations && (
          <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]" id="ai-recommendations">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#1D3679' }} />
                Your AI Renovation Recommendations
              </CardTitle>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                <CardDescription className="text-[#696969] text-sm sm:text-[16px] font-[400] leading-[18px] sm:leading-[20px]">
                  Personalized guidance based on your project details
                </CardDescription>
                {loadTime && (
                  <Badge className="bg-[#1D3679] text-white text-[10px] sm:text-xs px-2 py-1 rounded-[6px]">
                    Generated in {loadTime}s
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {/* Navigation Links */}
              <div className="text-xs sm:text-sm mb-4 sm:mb-6 p-3 sm:p-4 bg-[#F8F9FA] rounded-[8px] sm:rounded-[10px] border border-[#E5E5E5]">
                <span className="font-medium text-[#2A2A2A] mr-2 sm:mr-3">Jump to:</span>
                <a href="#budget" className="text-[#1D3679] hover:text-[#1D3679] underline mr-2 sm:mr-4 font-medium">💰 Budget</a>
                <a href="#timeline" className="text-[#1D3679] hover:text-[#1D3679] underline mr-2 sm:mr-4 font-medium">📅 Timeline</a>
                <a href="#priorities" className="text-[#1D3679] hover:text-[#1D3679] underline font-medium">🏗️ Priorities</a>
              </div>

              <div className="space-y-4 sm:space-y-6">
                {/* Key Priorities */}
                {recommendations.keyPriorities && (
                  <div id="priorities">
                    <h3 className="font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A] mb-3 sm:mb-4">🏗️ Key Priorities</h3>
                    <div className="space-y-3 sm:space-y-4">
                      {recommendations.keyPriorities.map((item: any, idx: number) => (
                        <div key={idx} className="p-3 sm:p-5 bg-[#F8F9FA] rounded-[8px] sm:rounded-[10px] border border-[#E5E5E5]">
                          <h4 className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A] mb-2 sm:mb-3">{item.title}</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm text-[#696969] mb-2 sm:mb-3">
                            <p><strong className="text-[#2A2A2A]">Budget:</strong> {item.budgetRange}</p>
                            <p><strong className="text-[#2A2A2A]">Goal:</strong> {item.goal}</p>
                          </div>
                          <p className="text-[#2A2A2A] text-xs sm:text-[14px] leading-[16px] sm:leading-[20px]">{item.recommendation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Budget Breakdown */}
                {recommendations.budgetBreakdown && (
                  <div id="budget">
                    <h3 className="font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A] mb-3 sm:mb-4">💰 Budget Breakdown</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {recommendations.budgetBreakdown.map((item: any, idx: number) => (
                        <div key={idx} className="p-3 sm:p-4 bg-[#F8F9FA] border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px]">
                          <p className="font-poppins font-semibold text-xs sm:text-[14px] text-[#2A2A2A] mb-1">{item.category}</p>
                          <p className="text-xs sm:text-sm text-[#696969]">{item.range}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Timeline */}
                {recommendations.timeline && (
                  <div id="timeline">
                    <h3 className="font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A] mb-3 sm:mb-4">📅 Timeline</h3>
                    <div className="space-y-3 sm:space-y-4">
                      {recommendations.timeline.map((phase: any, idx: number) => (
                        <div key={idx} className="p-3 sm:p-5 bg-[#F8F9FA] border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px]">
                          <p className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A] mb-2 sm:mb-3">{phase.phase}</p>
                          <ul className="list-disc list-inside text-xs sm:text-sm text-[#696969] space-y-1 sm:space-y-2">
                            {phase.tasks.map((task: any, taskIdx: number) => (
                              <li key={taskIdx} className="text-xs sm:text-[14px] leading-[16px] sm:leading-[20px]">{task}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Note */}
                {recommendations.note && (
                  <div className="bg-[#FFF3CD] border-l-4 border-[#FFC107] p-3 sm:p-4 rounded-[8px] sm:rounded-[10px]">
                    <p className="text-[#856404] font-poppins font-semibold text-xs sm:text-[14px] mb-1 sm:mb-2">📝 Note</p>
                    <p className="text-xs sm:text-sm text-[#856404] leading-[16px] sm:leading-[20px]">{recommendations.note}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 sm:space-y-4 mt-6 sm:mt-8">
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setRecommendations(null)}
                    className="flex-1 border-[#E5E5E5] text-[#2A2A2A] hover:bg-[#F8F9FA] rounded-[8px] sm:rounded-[10px] h-[44px] sm:h-[48px] font-poppins font-medium text-xs sm:text-[14px]"
                  >
                    Start New Analysis
                  </Button>
                  <Button 
                    className="flex-1 bg-[#1D3679] hover:bg-[#1D3679] text-white rounded-[8px] sm:rounded-[10px] h-[44px] sm:h-[48px] font-poppins font-medium text-xs sm:text-[14px]"
                    onClick={() => toast({
                      title: "Feature Coming Soon",
                      description: "Professional quote generation will be available soon!",
                    })}
                  >
                    Get Professional Quote
                  </Button>
                </div>

                <Button
                  onClick={() => toast({
                    title: "Feature Coming Soon",
                    description: "📆 Generate full project schedule will be available soon!",
                  })}
                  className="w-full bg-gradient-to-r from-[#28A745] to-[#20C997] hover:from-[#218838] hover:to-[#1E7E34] text-white rounded-[8px] sm:rounded-[10px] h-[44px] sm:h-[48px] font-poppins font-medium text-xs sm:text-[14px]"
                >
                  <Calendar className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                  Generate Schedule ➡
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Full AI Concierge Experience */}
        <div className="bg-[#1877F21A] rounded-[12px] sm:rounded-[14px] border border-[#1877F23B] shadow-[0px_1px_2px_0px_#0000000D] p-4 sm:p-8">
          <div className="text-left">
            <h3 className="font-poppins font-semibold text-base sm:text-[20px] text-[#1877F2] mb-2 sm:mb-3">
              Full AI Concierge Experience
            </h3>
            <p className="text-sm sm:text-[16px] text-[#1877F2] leading-[20px] sm:leading-[24px] mb-4 sm:mb-6">
              We're putting the finishing touches on your personal renovation AI assistant. 
              Get early access by joining our waitlist!
            </p>
            <Button
              onClick={handleJoinWaitlist}
              disabled={isJoiningWaitlist}
              className="w-full sm:w-auto h-[44px] sm:h-[50px] px-6 sm:px-8 bg-[#1877F2] text-white rounded-[10px] sm:rounded-[12px] hover:bg-[#1877F2] active:bg-[#1877F2] focus:bg-[#1877F2] text-sm sm:text-base"
            >
              {isJoiningWaitlist ? "Joining..." : "Join Early Access"}
            </Button>
          </div>
        </div>

        {/* AI Beta Disclaimer */}
        <div className="mt-3 sm:mt-4 p-3 sm:p-4 rounded-[12px] sm:rounded-[15px] min-h-[60px] sm:h-[68px] flex items-left justify-left bg-[#FFEEC38C] border border-[#FFD06180]">
          <div className="flex items-center gap-2 sm:gap-3">
            <img src={robot} alt="Robot" className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: '#AD6800' }} />
            <p className="text-xs sm:text-sm text-[#AD6800] text-left italic font-[400] leading-[16px] sm:leading-[20px]">
              AI beta - results may vary. This is a preview of our upcoming concierge service.
            </p>
          </div>
        </div>
      </div>

      {/* Demo Feedback */}
      {isDemoMode && (
        <DemoFeedback toolName="Renovation Concierge" className="mt-6" />
      )}
    </div>
  );
};

export default RenovationConcierge;
