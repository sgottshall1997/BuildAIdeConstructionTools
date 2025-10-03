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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { bulb } from "@/assets/svg";
import { useFieldValidation } from "@/components/ui/form-validation";
import DemoFeedback from "@/components/demo-feedback";
import { useDemoMode } from "@/hooks/useDemoMode";
import { apiRequest } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";
import { AlertCircle, CheckCircle, Clock, MapPin, Plus, X } from "lucide-react";

// Interface for quote data
interface Quote {
  id: number;
  contractorName: string;
  amount: number;
  projectDescription: string;
  estimatedDuration: number;
  durationType: 'days' | 'weeks' | 'months';
  notes?: string;
}

// Interface for comparison results
interface ComparisonResult {
  analysis: string;
  recommendedQuote: number;
  quoteInsights: Array<{
    quoteId: number;
    rating: 'excellent' | 'good' | 'caution' | 'warning';
    notes: string[];
  }>;
  marketInsights: string;
}

const ContractorQuoteComparison = () => {
  const [isComparing, setIsComparing] = useState(false);
  const [quotes, setQuotes] = useState<Quote[]>([
    { id: 1, contractorName: '', amount: 0, projectDescription: '', estimatedDuration: 0, durationType: 'weeks' },
    { id: 2, contractorName: '', amount: 0, projectDescription: '', estimatedDuration: 0, durationType: 'weeks' }
  ]);
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [loadTime, setLoadTime] = useState<number | null>(null);
  const { toast } = useToast();
  const { isDemoMode } = useDemoMode();

  // AI Integration with useMutation
  const compareQuotesMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest('POST', '/api/compare-contractor-quotes', data);
      return response.json();
    },
    onSuccess: (data) => {
      const endTime = Date.now();
      const duration = startTime ? endTime - startTime : 0;
      setLoadTime(Math.round(duration / 1000));
      setResult(data);
      // Scroll to results
      setTimeout(() => {
        const resultsElement = document.getElementById('comparison-results');
        if (resultsElement) {
          resultsElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    },
    onError: (error: any) => {
      toast({
        title: "Analysis Failed",
        description: error.message || "Failed to analyze quotes. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Quote management functions
  const addQuote = () => {
    if (quotes.length < 5) {
      setQuotes([...quotes, {
        id: Date.now(),
        contractorName: '',
        amount: 0,
        projectDescription: '',
        estimatedDuration: 0,
        durationType: 'weeks'
      }]);
    }
  };

  const removeQuote = (id: number) => {
    if (quotes.length > 2) {
      setQuotes(quotes.filter(q => q.id !== id));
    }
  };

  const updateQuote = (id: number, field: keyof Quote, value: any) => {
    setQuotes(quotes.map(q => q.id === id ? { ...q, [field]: value } : q));
  };

  // Rating helper functions
  const getRatingIcon = (rating: string) => {
    switch (rating) {
      case 'excellent':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'good':
        return <CheckCircle className="w-5 h-5 text-blue-500" />;
      case 'caution':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'excellent': return 'bg-green-50 border-green-200';
      case 'good': return 'bg-blue-50 border-blue-200';
      case 'caution': return 'bg-yellow-50 border-yellow-200';
      case 'warning': return 'bg-red-50 border-red-200';
      default: return 'bg-gray-50 border-gray-200';
    }
  };

  // Demo values
  const demoValues = isDemoMode
    ? {
        projectType: "Kitchen Renovation",
        zipCode: "10001",
        contractor1Name: "ABC Construction",
        contractor1Description: "Complete kitchen renovation including cabinets, countertops, and appliances",
        contractor1Amount: "25000",
        contractor1Duration: "6",
        contractor1DurationType: "weeks",
        contractor1Notes: "Includes premium materials and 2-year warranty",
        contractor2Name: "XYZ Builders",
        contractor2Description: "Kitchen remodel with custom cabinets and granite countertops",
        contractor2Amount: "22000",
        contractor2Duration: "8",
        contractor2DurationType: "weeks",
        contractor2Notes: "Basic materials, 1-year warranty",
      }
    : {
        projectType: "",
        zipCode: "",
        contractor1Name: "",
        contractor1Description: "",
        contractor1Amount: "",
        contractor1Duration: "",
        contractor1DurationType: "",
        contractor1Notes: "",
        contractor2Name: "",
        contractor2Description: "",
        contractor2Amount: "",
        contractor2Duration: "",
        contractor2DurationType: "",
        contractor2Notes: "",
      };

  const {
    values: formData,
    updateField,
    reset,
  } = useFieldValidation(demoValues);

  const handleCompareQuotes = () => {
    const validQuotes = quotes.filter(q =>
      q.contractorName.trim() &&
      q.amount > 0 &&
      q.projectDescription.trim() &&
      q.estimatedDuration > 0
    );

    if (validQuotes.length < 2) {
      toast({
        title: "Missing Information",
        description: "Please fill out at least 2 complete quotes to compare.",
        variant: "destructive"
      });
      return;
    }

    if (!formData.projectType) {
      toast({
        title: "Missing Project Type",
        description: "Please select a project type for accurate comparison.",
        variant: "destructive"
      });
      return;
    }

    setStartTime(Date.now());
    compareQuotesMutation.mutate({
      quotes: validQuotes,
      zipCode: formData.zipCode,
      projectType: formData.projectType
    });
  };

  const durationTypes = [
    { value: "days", label: "Days" },
    { value: "weeks", label: "Weeks" },
    { value: "months", label: "Months" },
  ];

  return (
    <div className="w-full px-2 sm:px-4 py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-[24px] mt-1 font-semibold text-[#2A2A2A] mb-2">
          Contractor Quote Comparison
        </h2>
        <p className="text-sm sm:text-[16px] text-[#696969] max-w-full font-[400] leading-[18px] sm:leading-[20px]">
          Compare multiple contractor quotes and get AI-powered recommendations to find the best value for your project.
        </p>
      </div>

      <div className="space-y-6">
        {/* Project Information */}
        <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
              <img src={bulb} alt="Lightbulb" className="w-4 h-4 sm:w-5 sm:h-5" />
              Project Information
            </CardTitle>
            <CardDescription className="text-[#696969] text-sm sm:text-[16px] font-[400] leading-[18px] sm:leading-[20px]">
              Tell us about your project to get accurate budget planning.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Project Type</Label>
                <Input
                  type="text"
                  placeholder="e.g., Kitchen Renovation"
                  value={formData.projectType}
                  onChange={(e) => updateField("projectType", e.target.value)}
                  className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                />
              </div>
              <div>
                <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">ZIP Code (Optional)</Label>
                <Input
                  type="text"
                  placeholder="Enter ZIP Code for local pricing insights"
                  value={formData.zipCode}
                  onChange={(e) => updateField("zipCode", e.target.value)}
                  className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contractor Quotes */}
        <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardHeader className="pb-3 sm:pb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
              <img src={bulb} alt="Lightbulb" className="w-4 h-4 sm:w-5 sm:h-5" />
              Contractor Quotes
            </CardTitle>
              <Button
                onClick={addQuote}
                disabled={quotes.length >= 5}
                variant="outline"
                size="sm"
                className="w-full sm:w-auto border-[#E5E5E5] text-[#2A2A2A] hover:bg-[#F8F9FA] rounded-[8px] sm:rounded-[10px] h-[40px] sm:h-[36px] text-sm sm:text-base"
              >
                <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Add Quote
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6">
            {quotes.map((quote, index) => (
              <Card key={quote.id} className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
              <CardHeader className="pb-3 sm:pb-4">
                  <div className="flex items-center justify-between">
                <CardTitle className="font-poppins font-semibold text-sm sm:text-[16px] leading-[20px] sm:leading-[24px] text-[#2A2A2A]">
                      Quote #{index + 1}
                </CardTitle>
                    {quotes.length > 2 && (
                      <Button
                        onClick={() => removeQuote(quote.id)}
                        variant="outline"
                        size="sm"
                        className="border-red-200 text-red-600 hover:bg-red-50 rounded-[8px] sm:rounded-[10px] h-[36px] sm:h-[32px] w-[36px] sm:w-[32px] p-0"
                      >
                        <X className="w-3 h-3 sm:w-4 sm:h-4" />
                      </Button>
                    )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Contractor Name</Label>
                    <Input
                      type="text"
                        placeholder="Enter contractor name"
                        value={quote.contractorName}
                        onChange={(e) => updateQuote(quote.id, 'contractorName', e.target.value)}
                      className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                  </div>
                  <div>
                    <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Quote Amount ($)</Label>
                    <Input
                      type="number"
                        placeholder="Enter amount"
                        value={quote.amount || ''}
                        onChange={(e) => updateQuote(quote.id, 'amount', parseFloat(e.target.value) || 0)}
                      className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Project Description/Scope</Label>
                    <Textarea
                        placeholder="Describe the project scope..."
                        value={quote.projectDescription}
                        onChange={(e) => updateQuote(quote.id, 'projectDescription', e.target.value)}
                      className="w-full min-h-[80px] sm:min-h-[100px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059] resize-none"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                  </div>
                  <div>
                    <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Estimated Duration</Label>
                    <Input
                        type="number"
                        placeholder="Enter duration"
                        value={quote.estimatedDuration || ''}
                        onChange={(e) => updateQuote(quote.id, 'estimatedDuration', parseFloat(e.target.value) || 0)}
                      className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                  </div>
                  <div>
                    <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Duration Type</Label>
                    <Select
                        value={quote.durationType}
                        onValueChange={(value) => updateQuote(quote.id, 'durationType', value)}
                    >
                        <SelectTrigger 
                          className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                          style={{ outline: 'none', boxShadow: 'none' }}
                        >
                          <SelectValue placeholder="Select duration type" />
                      </SelectTrigger>
                      <SelectContent>
                        {durationTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Additional Notes (Optional)</Label>
                    <Textarea
                        placeholder="Any additional notes or special requirements..."
                        value={quote.notes || ''}
                        onChange={(e) => updateQuote(quote.id, 'notes', e.target.value)}
                      className="w-full min-h-[60px] sm:min-h-[80px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059] resize-none"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
            ))}
          </CardContent>
        </Card>

        {/* Compare Quotes Button */}
        <div className="flex justify-end">
          <Button
            onClick={handleCompareQuotes}
            disabled={compareQuotesMutation.isPending}
            className="w-full sm:w-auto h-[48px] sm:h-[54px] px-6 sm:px-8 bg-[#1D3679] text-white rounded-[12px] sm:rounded-[14px] hover:bg-[#1D3679] active:bg-[#1D3679] focus:bg-[#1D3679] text-sm sm:text-base"
          >
            {compareQuotesMutation.isPending ? "Comparing..." : "Compare Quotes with AI"}
          </Button>
        </div>

        {/* Results */}
        {result && (
          <div id="comparison-results" className="space-y-4 sm:space-y-6">
            <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200 rounded-[12px] sm:rounded-[14px]">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-green-800 gap-2 sm:gap-0">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6" />
                    <span className="font-poppins font-semibold text-base sm:text-[18px]">Quote Comparison Results</span>
                  </div>
                  {loadTime && (
                    <Badge variant="secondary" className="bg-white text-xs sm:text-sm">
                      <Clock className="w-3 h-3 mr-1" />
                      {loadTime}s
                    </Badge>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4">
                <div className="bg-white p-3 sm:p-4 rounded-[8px] sm:rounded-[10px] border">
                  <h3 className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A] mb-2">AI Analysis Summary</h3>
                  <div className="prose prose-sm max-w-none text-xs sm:text-[#696969]">
                    {result.analysis.split('\n').map((paragraph, index) => (
                      paragraph.trim() && <p key={index} className="mb-2">{paragraph}</p>
                    ))}
                  </div>
                </div>

                {result.recommendedQuote && (
                  <div className="bg-green-100 border border-green-200 p-3 sm:p-4 rounded-[8px] sm:rounded-[10px]">
                    <h3 className="font-poppins font-semibold text-green-800 mb-2 flex items-center text-sm sm:text-base">
                      <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                      🏆 Recommended Choice
                    </h3>
                    <p className="text-green-700 text-xs sm:text-sm">
                      Quote #{result.recommendedQuote} appears to be the best value based on market pricing and project scope.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Individual Quote Insights */}
            <div className="grid gap-3 sm:gap-4">
              {result.quoteInsights.map((insight, index) => (
                <Card key={insight.quoteId} className={`border-2 rounded-[12px] sm:rounded-[14px] ${getRatingColor(insight.rating)}`}>
                  <CardHeader className="pb-3 sm:pb-4">
                    <CardTitle className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                      <div className="flex items-center space-x-2">
                        {getRatingIcon(insight.rating)}
                        <span className="font-poppins font-semibold text-sm sm:text-[16px]">Quote #{insight.quoteId}</span>
                        <Badge variant="outline" className="capitalize text-xs sm:text-sm">
                          {insight.rating}
                        </Badge>
                      </div>
                      {insight.quoteId === result.recommendedQuote && (
                        <Badge className="bg-green-600 text-xs sm:text-sm">Recommended</Badge>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-1 sm:space-y-2">
                      {insight.notes.map((note, noteIndex) => (
                        <li key={noteIndex} className="flex items-start space-x-2">
                          <span className="text-[#696969] mt-1 text-xs sm:text-sm">•</span>
                          <span className="text-[#2A2A2A] text-xs sm:text-[14px]">{note}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Market Insights */}
            {result.marketInsights && (
              <Card className="rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80]">
                <CardHeader className="pb-3 sm:pb-4">
                  <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span className="font-poppins font-semibold text-base sm:text-[18px] text-[#2A2A2A]">Market Insights</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none text-xs sm:text-[#696969]">
                    {result.marketInsights.split('\n').map((paragraph, index) => (
                      paragraph.trim() && <p key={index} className="mb-2">{paragraph}</p>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>

      {/* Demo Feedback */}
      {isDemoMode && (
        <DemoFeedback toolName="Contractor Quote Comparison" className="mt-6" />
      )}
    </div>
  );
};

export default ContractorQuoteComparison;
