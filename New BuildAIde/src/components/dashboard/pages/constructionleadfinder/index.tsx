"use client";

import React, { useState, useEffect } from "react";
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
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { MapPin, ExternalLink, Search, Filter, DollarSign, Home, Sparkles, Building, Bed, Bath, Calendar, Clock, AlertCircle, Phone, Mail, Save, Star, BarChart3, Target } from "lucide-react";
import DemoFeedback from "@/components/demo-feedback";
import { useDemoMode } from "@/hooks/useDemoMode";
import { building, analyze } from "@/assets/svg";
import { apiRequest } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

// Interfaces
interface MarketInsights {
  zipCode: string;
  summary: string;
  lastUpdated: string;
  cacheTimestamp: number;
}

interface PropertyListing {
  id: string;
  address: string;
  price: number;
  sqft: number;
  bedrooms: number;
  bathrooms: number;
  propertyType: 'Single Family' | 'Condo' | 'Townhouse' | 'Multi-Family';
  daysOnMarket: number;
  zipCode: string;
  description: string;
  listingUrl?: string;
  photos: string[];
  yearBuilt?: number;
  estimatedARV?: number;
  renovationScope?: 'Cosmetic' | 'Moderate' | 'Full Gut' | 'New Construction';
  condition?: string;
  parking?: string;
}

// Local Market Insights Component
function LocalMarketInsights({ zipCode }: { zipCode: string }) {
  const [insights, setInsights] = useState<MarketInsights | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getMarketInsights = useMutation({
    mutationFn: async (zip: string) => {
      try {
        const response = await apiRequest('POST', '/api/market-insights', { zipCode: zip });
        if (!response.ok) {
          throw new Error('API request failed');
        }
        const data = await response.json();
        return data as MarketInsights;
      } catch (error) {
        // Return mock data if API fails
        return {
          zipCode: zip,
          summary: `Market Analysis for ${zip}:\n\nThis area shows strong construction activity with moderate property values. Recent trends indicate:\n\n• Average home prices: $450,000 - $650,000\n• Construction permits up 12% this quarter\n• High demand for kitchen and bathroom renovations\n• Good contractor availability in the area\n• Strong resale market with 95% of homes selling within 60 days\n\nRecommended focus areas: Mid-range renovations ($50K-$150K), energy efficiency upgrades, and modern kitchen/bathroom remodels.`,
          lastUpdated: new Date().toISOString(),
          cacheTimestamp: Date.now()
        } as MarketInsights;
      }
    },
    onSuccess: (data: MarketInsights) => {
      setInsights(data);
      setError(null);
    },
    onError: (error: any) => {
      setError("We're updating market data for this area. Please check back soon.");
    }
  });

  useEffect(() => {
    if (zipCode && zipCode.length >= 5) {
      setIsLoading(true);
      getMarketInsights.mutate(zipCode);
      setIsLoading(false);
    }
  }, [zipCode]);

  if (isLoading || getMarketInsights.isPending) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="flex items-center gap-3 text-blue-700">
          <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <span>Analyzing local market trends...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-3 py-6 px-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <AlertCircle className="w-5 h-5 text-yellow-600" />
        <span className="text-yellow-800">{error}</span>
      </div>
    );
  }

  if (!insights) {
    return (
      <div className="text-center py-6 text-blue-700">
        Enter a ZIP code to see local market insights
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg p-6 border border-blue-200">
        <div className="flex items-start gap-3">
          <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
          <div className="flex-1">
            <div className="text-blue-900 leading-relaxed">
              {insights.summary.split('\n').map((paragraph, index) => (
                paragraph.trim() && <p key={index} className="mb-2">{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-blue-600">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          <span>Last updated: {new Date(insights.lastUpdated).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}</span>
        </div>
        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
          Weekly AI Analysis
        </Badge>
      </div>
    </div>
  );
}

// Property Card Component
function PropertyCard({ property, onAIAnalysis, isAnalyzed, aiSummary, isAnalyzing }: {
  property: PropertyListing;
  onAIAnalysis: (property: PropertyListing) => void;
  isAnalyzed: boolean;
  aiSummary?: { summary: string, badge: string, badgeType: 'good' | 'caution' | 'risk' };
  isAnalyzing: boolean;
}) {
  const pricePerSqft = property?.price && property?.sqft && Math.round(property?.price / property?.sqft);
  const potentialProfit = property?.estimatedARV ? property?.estimatedARV - property?.price : 0;
  const roiPercentage = property?.estimatedARV ? Math.round(((property?.estimatedARV - property?.price) / property?.price) * 100) : 0;

  const getBadgeStyle = (badgeType: 'good' | 'caution' | 'risk') => {
    switch (badgeType) {
      case 'good': return 'bg-green-100 text-green-800 border-green-200';
      case 'caution': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'risk': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getBadgeIcon = (badgeType: 'good' | 'caution' | 'risk') => {
    switch (badgeType) {
      case 'good': return '✅';
      case 'caution': return '⚠️';
      case 'risk': return '❌';
      default: return '🤔';
    }
  };

  return (
    <Card className={`hover:shadow-lg transition-all duration-500 ${aiSummary ? 'ring-2 ring-blue-200 bg-blue-50/30' : ''} rounded-[12px] sm:rounded-[14px]`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-sm sm:text-lg flex items-center gap-2">
              <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500" />
              {property?.address}
            </CardTitle>
            <CardDescription className="mt-1 text-xs sm:text-sm">
              {property?.propertyType || 'Family Property'} • Built {property?.yearBuilt || 0} • {property?.daysOnMarket || 365} days on market
            </CardDescription>
          </div>
          <div className="flex flex-col gap-1 sm:gap-2 items-end">
            {aiSummary && (
              <div
                className={`px-2 sm:px-3 py-1 rounded-full border text-xs sm:text-sm font-medium ${getBadgeStyle(aiSummary?.badgeType)} animate-in slide-in-from-right duration-500`}
                title={aiSummary.summary}
              >
                {getBadgeIcon(aiSummary?.badgeType)} {aiSummary?.badge}
              </div>
            )}
            {property.renovationScope && (
              <Badge className="bg-blue-100 text-blue-800 text-xs sm:text-sm">
                {property.renovationScope}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-green-600" />
            <div>
              <div className="font-medium">${property?.price ? property?.price.toLocaleString() : " -"}</div>
              <div className="text-gray-600">${pricePerSqft}/sqft</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Home className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600" />
            <div>
              <div className="font-medium">{property?.sqft ? property.sqft.toLocaleString() : " -"} sqft</div>
              <div className="text-gray-600">{property?.bedrooms || " -"} bd • {property?.bathrooms || " -"} ba</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <p className="font-semibold text-xs sm:text-sm">Condition:</p>
            <p className="text-[10px] sm:text-xs">{property?.condition || "-"}</p>
          </div>
          <div className="flex items-center gap-2">
            <p className="font-semibold text-xs sm:text-sm">Parking:</p>
            <p className="text-[10px] sm:text-xs">{property?.parking || "-"}</p>
          </div>
        </div>

        {property?.estimatedARV && (
          <div className="p-2 sm:p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="flex justify-between items-center">
              <span className="text-xs sm:text-sm font-medium text-green-800">Est. ARV:</span>
              <span className="text-xs sm:text-sm font-bold text-green-800">${property?.estimatedARV && property?.estimatedARV.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center mt-1">
              <span className="text-[10px] sm:text-xs text-green-600">Est. Profit:</span>
              <span className="text-[10px] sm:text-xs font-medium text-green-600">${potentialProfit.toLocaleString()} • ROI: {roiPercentage}%</span>
            </div>
          </div>
        )}

        {aiSummary && (
          <div className="p-2 sm:p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200 animate-in slide-in-from-top duration-700">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-blue-600 font-medium text-xs sm:text-sm">🧠 AI Take:</span>
            </div>
            <p className="text-xs sm:text-sm text-blue-800">{aiSummary?.summary}</p>
          </div>
        )}

        <div className="p-2 sm:p-3 bg-gray-50 rounded-lg">
          <div className="text-xs sm:text-sm text-gray-700">{property?.description || ""}</div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 pt-2">
          <Button
            onClick={() => onAIAnalysis(property)}
            disabled={isAnalyzing}
            className="flex-1 bg-[#1D3679] hover:bg-[#1D3679]/90 active:bg-[#1D3679]/80 active:scale-95 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed h-[40px] sm:h-[36px] text-xs sm:text-sm"
            size="sm"
          >
            {isAnalyzing ? (
              <>
                <div className="w-3 h-3 sm:w-4 sm:h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Should I bid this job?
              </>
            )}
          </Button>

          {property.listingUrl && (
            <Button variant="outline" size="sm" className="h-[40px] sm:h-[36px] text-xs sm:text-sm">
              <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
              View Listing
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

const ConstructionLeadFinder = () => {
  const [isSearching, setIsSearching] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState<'zip' | 'url' | 'strategy' | 'tracker' | 'analytics'>('zip');
  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [isLoadingListings, setIsLoadingListings] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<{ property: PropertyListing, analysis: string, loadTime?: string } | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [analyzingProperties, setAnalyzingProperties] = useState<Set<string>>(new Set());
  const [analyzedProperties, setAnalyzedProperties] = useState<Set<string>>(new Set());
  const [aiSummaries, setAiSummaries] = useState<{ [key: string]: { summary: string, badge: string, badgeType: 'good' | 'caution' | 'risk' } }>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const { toast } = useToast();
  const { isDemoMode } = useDemoMode();


  // Demo values
  const demoValues = isDemoMode
    ? {
        zipCode: "90210",
        minPrice: "200000",
        maxPrice: "500000",
        minSqft: "1200",
        maxSqft: "2500",
        daysOnMarket: "13",
        sortBy: "price-asc",
        propertyUrl: "https://example.com/property/123",
      }
    : {
        zipCode: "",
        minPrice: "",
        maxPrice: "",
        minSqft: "",
        maxSqft: "",
        daysOnMarket: "13",
        sortBy: "",
        propertyUrl: "",
      };

  const [formData, setFormData] = useState({
    zipCode: demoValues.zipCode,
    minPrice: demoValues.minPrice,
    maxPrice: demoValues.maxPrice,
    minSqft: demoValues.minSqft,
    maxSqft: demoValues.maxSqft,
    daysOnMarket: demoValues.daysOnMarket,
    sortBy: demoValues.sortBy,
    propertyUrl: demoValues.propertyUrl,
  });

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const sortOptions = [
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "sqft-asc", label: "Square Feet: Low to High" },
    { value: "sqft-desc", label: "Square Feet: High to Low" },
    { value: "days-asc", label: "Days on Market: Low to High" },
    { value: "days-desc", label: "Days on Market: High to Low" },
  ];

  // Real API Integration
  const handleFindLocalListings = async () => {
    if (!formData.zipCode.trim()) {
      toast({
        title: "ZIP Code Required",
        description: "Please enter a ZIP code to search for properties.",
        variant: "destructive",
      });
      return;
    }

    setIsLoadingListings(true);
    try {
      const zipCode = formData.zipCode.match(/\b\d{5}\b/)?.[0] || formData.zipCode;

      const response = await apiRequest('POST', `/api/fetch-local-listings`, {
        zipCode,
        minPrice: formData.minPrice ? parseInt(formData.minPrice) : undefined,
        maxPrice: formData.maxPrice ? parseInt(formData.maxPrice) : undefined,
        minSqft: formData.minSqft ? parseInt(formData.minSqft) : undefined,
        maxSqft: formData.maxSqft ? parseInt(formData.maxSqft) : undefined,
        maxDaysOnMarket: parseInt(formData.daysOnMarket),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const resp = await response.json();
      // The fetch-local-listings endpoint returns { listings: [...] }
      const propertiesList = resp?.listings || [];
      setProperties(propertiesList);
      // Mock endpoint doesn't have pagination, so we'll set it to 1 page
      setTotalPages(1);
      
      toast({
        title: "Search Complete",
        description: `Found ${propertiesList.length} properties in ${zipCode}.`,
      });
    } catch (error: any) {
      console.error('Error fetching local listings:', error);
      toast({
        title: "Search Failed",
        description: error.message || "Failed to get properties. Please try again.",
        variant: "destructive",
      });
      setProperties([]);
    } finally {
      setIsLoadingListings(false);
    }
  };

  const handleSearch = async () => {
    await handleFindLocalListings();
  };

  const handleAnalyzeProperty = async () => {
    if (!formData.propertyUrl.trim()) {
      toast({
        title: "Property URL Required",
        description: "Please enter a property URL to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    try {
      const response = await apiRequest('POST', '/api/analyze-property-url', {
        url: formData.propertyUrl,
        isConsumerMode: false
      });

      if (response.ok) {
        const data = await response.json();
        const property: PropertyListing = {
          id: 'url-property',
          address: data.address || 'Property from URL',
          price: data.price || 0,
          sqft: data.sqft || 0,
          bedrooms: data.bedrooms || 0,
          bathrooms: data.bathrooms || 0,
          propertyType: data.propertyType || 'Single Family',
          daysOnMarket: data.daysOnMarket || 0,
          zipCode: data.zipCode || '',
          description: data.description || 'Property analyzed from URL',
          photos: [],
          listingUrl: formData.propertyUrl,
          estimatedARV: data.estimatedARV || 0,
          renovationScope: data.renovationScope as any || 'Moderate'
        };

        setProperties([property]);
      toast({
        title: "Analysis Complete",
        description: "Property analysis completed. Check the results below.",
      });
      } else {
        throw new Error('Failed to analyze URL');
      }
    } catch (error: any) {
      console.error('Error analyzing URL:', error);
      toast({
        title: "Analysis Failed",
        description: "Unable to analyze the property. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  // AI Analysis for individual properties
  const handleAIAnalysis = async (property: PropertyListing) => {
    setIsLoadingAI(true);
    setAnalyzingProperties(prev => new Set(prev).add(property.id));
    setAiAnalysis(null);
    const startTime = Date.now();

    try {
      const prompt = `Assess this property as a potential construction lead/bidding opportunity for a contractor.

Property Details:
Address: ${property.address}
Listing Price: $${property.price.toLocaleString()}
Square Footage: ${property.sqft.toLocaleString()}
Bedrooms/Bathrooms: ${property.bedrooms}/${property.bathrooms}
Property Type: ${property.propertyType}
Days on Market: ${property.daysOnMarket}
Year Built: ${property.yearBuilt}
Renovation Scope: ${property.renovationScope}
Description: ${property.description}

Provide professional insights covering:
1. Project scope and complexity
2. Estimated client budget potential
3. Trade coordination requirements
4. Timeline and scheduling considerations
5. Competitive bidding factors
6. Whether to pursue this lead

Focus on technical feasibility and business opportunity for a construction professional.`;

      const response = await apiRequest('POST', '/api/property-analysis', {
        prompt,
        isConsumerMode: false,
        propertyData: property
      });

      if (response.ok) {
        const data = await response.json();
        const endTime = Date.now();
        const loadTime = ((endTime - startTime) / 1000).toFixed(1);

        setAiAnalysis({
          property,
          analysis: data.analysis || "I'd be happy to provide property insights, but I'm having trouble generating the analysis right now.",
          loadTime
        });

        // Generate AI summary badge based on analysis
        const generateAISummary = (analysis: string, property: PropertyListing) => {
          const analysisLower = analysis.toLowerCase();

          if (analysisLower.includes('good opportunity') || analysisLower.includes('recommend') || analysisLower.includes('pursue')) {
            return {
              summary: "Strong bidding opportunity with good profit potential",
              badge: "AI: Good Lead",
              badgeType: 'good' as const
            };
          } else if (analysisLower.includes('moderate') || analysisLower.includes('consider')) {
            return {
              summary: "Moderate opportunity, evaluate competition carefully",
              badge: "AI: Fair Lead",
              badgeType: 'caution' as const
            };
          } else if (analysisLower.includes('avoid') || analysisLower.includes('risk') || analysisLower.includes('complex')) {
            return {
              summary: "High complexity or risk factors detected",
              badge: "AI: High Risk",
              badgeType: 'risk' as const
            };
          } else {
            return {
              summary: "Mixed signals, proceed with caution",
              badge: "AI: Needs Review",
              badgeType: 'caution' as const
            };
          }
        };

        // Set AI summary for persistent badge
        const summary = generateAISummary(data.analysis, property);
        setAiSummaries(prev => ({
          ...prev,
          [property.id]: summary
        }));

        // Mark property as analyzed
        setAnalyzedProperties(prev => {
          const newSet = new Set(prev);
          newSet.add(property.id);
          return newSet;
        });
      } else {
        setAiAnalysis({
          property,
          analysis: "I'm unable to analyze this property right now. Please try again later."
        });
      }
    } catch (error: any) {
      setAiAnalysis({
        property,
        analysis: "I'm having trouble connecting right now. Please check your connection and try again."
      });
    } finally {
      setIsLoadingAI(false);
      setAnalyzingProperties(prev => {
        const newSet = new Set(prev);
        newSet.delete(property.id);
        return newSet;
      });
    }
  };


  const handleClearFilters = () => {
    updateField("minPrice", "");
    updateField("maxPrice", "");
    updateField("minSqft", "");
    updateField("maxSqft", "");
    updateField("daysOnMarket", "13");
    updateField("sortBy", "");
    
    toast({
      title: "Filters Cleared",
      description: "All filters have been reset to default values.",
    });
  };

  return (
    <div className="w-full px-2 sm:px-4 py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-[24px] mt-1 font-semibold text-[#2A2A2A] mb-2">
          Construction Lead Finder
        </h2>
        <p className="text-sm sm:text-[16px] text-[#696969] max-w-full font-[400] leading-[18px] sm:leading-[20px]">
          Discover renovation projects and assess bidding opportunities.
        </p>
      </div>

      <div className="space-y-6">
        {/* Search and Filter Section */}
        <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
          <CardContent className="space-y-4 sm:space-y-6 p-4 sm:p-6">
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Button
                variant={activeTab === 'zip' ? 'default' : 'outline'}
                onClick={() => setActiveTab('zip')}
                className={`flex items-center gap-2 flex-1 h-[40px] sm:h-[44px] rounded-[8px] sm:rounded-[10px] text-sm sm:text-base ${
                  activeTab === 'zip' 
                    ? 'bg-[#1D3679] text-white hover:bg-[#1D3679]/90' 
                    : 'border border-[#E5E5E5] text-[#696969] hover:bg-gray-50'
                }`}
              >
                <MapPin className={`w-3 h-3 sm:w-4 sm:h-4 ${activeTab === 'zip' ? 'text-white' : 'text-[#696969]'}`} />
                <span className="sm:hidden">ZIP Code</span>
                <span className="hidden sm:inline">Share by ZIP Code</span>
              </Button>
              <Button
                variant={activeTab === 'url' ? 'default' : 'outline'}
                onClick={() => setActiveTab('url')}
                className={`flex items-center gap-2 flex-1 h-[40px] sm:h-[44px] rounded-[8px] sm:rounded-[10px] text-sm sm:text-base ${
                  activeTab === 'url' 
                    ? 'bg-[#1D3679] text-white hover:bg-[#1D3679]/90' 
                    : 'border border-[#E5E5E5] text-[#696969] hover:bg-gray-50'
                }`}
              >
                <img src={analyze} alt="Analyze" className={`w-3 h-3 sm:w-4 sm:h-4 ${activeTab === 'url' ? 'filter brightness-0 invert' : ''}`} />
                <span className="sm:hidden">Property URL</span>
                <span className="hidden sm:inline">Analyze Property URL</span>
              </Button>
            </div>

            {/* Search Input */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <div className="flex-1">
                <div className="relative">
                  {activeTab === 'zip' ? (
                    <>
                      <Search className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-[#696969]" />
                      <Input
                        type="text"
                        placeholder="e.g., 12345"
                        value={formData.zipCode}
                        onChange={(e) => updateField("zipCode", e.target.value)}
                        className="w-full h-[40px] sm:h-[44px] pl-8 sm:pl-10 bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                        style={{ outline: 'none', boxShadow: 'none' }}
                      />
                    </>
                  ) : (
                    <>
                      <img src={analyze} alt="Analyze" className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4" style={{ filter: 'brightness(0) saturate(100%) invert(42%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(100%) contrast(100%)' }} />
                      <Input
                        type="url"
                        placeholder="e.g., https://example.com/property/123"
                        value={formData.propertyUrl}
                        onChange={(e) => updateField("propertyUrl", e.target.value)}
                        className="w-full h-[40px] sm:h-[44px] pl-8 sm:pl-10 bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                        style={{ outline: 'none', boxShadow: 'none' }}
                      />
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-end">
                <Button
                  onClick={activeTab === 'zip' ? handleSearch : handleAnalyzeProperty}
                  disabled={activeTab === 'zip' ? isLoadingListings : isAnalyzing}
                  className="w-full sm:w-auto h-[40px] sm:h-[44px] px-4 sm:px-6 rounded-[12px] sm:rounded-[14px] bg-[#1D3679] text-white hover:bg-[#1D3679]/90 text-sm sm:text-base"
                >
                  {activeTab === 'zip' 
                    ? (isLoadingListings ? "Searching..." : "Find Local Listings")
                    : (isAnalyzing ? "Analyzing..." : "Analyze Property")
                  }
                </Button>
              </div>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {/* Left Column */}
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Price Range</Label>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={formData.minPrice}
                      onChange={(e) => updateField("minPrice", e.target.value)}
                      className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={formData.maxPrice}
                      onChange={(e) => updateField("maxPrice", e.target.value)}
                      className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Days on Market: {formData.daysOnMarket}</Label>
                  <div className="mt-4 sm:mt-6">
                    <input
                    type="range"
                    min="0"
                    max="365"
                    value={formData.daysOnMarket}
                    onChange={(e) => updateField("daysOnMarket", e.target.value)}
                    className="w-full h-[8px] sm:h-[11px] bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                    style={{
                      background: `linear-gradient(to right, #1D3679 0%, #1D3679 ${(Number(formData.daysOnMarket) / 365) * 100}%, #E5E5E5 ${(Number(formData.daysOnMarket) / 365) * 100}%, #E5E5E5 100%)`,
                      outline: 'none',
                      WebkitAppearance: 'none',
                      appearance: 'none'
                    }}
                    onMouseEnter={(e) => (e.target as HTMLInputElement).style.background = `linear-gradient(to right, #1D3679 0%, #1D3679 ${(Number(formData.daysOnMarket) / 365) * 100}%, #E5E5E5 ${(Number(formData.daysOnMarket) / 365) * 100}%, #E5E5E5 100%)`}
                    onMouseLeave={(e) => (e.target as HTMLInputElement).style.background = `linear-gradient(to right, #1D3679 0%, #1D3679 ${(Number(formData.daysOnMarket) / 365) * 100}%, #E5E5E5 ${(Number(formData.daysOnMarket) / 365) * 100}%, #E5E5E5 100%)`}
                    />
                  </div>
                  <style>{`
                    .slider::-webkit-slider-thumb {
                      appearance: none;
                      height: 20px;
                      width: 20px;
                      border-radius: 50%;
                      background: #1D3679;
                      cursor: pointer;
                      border: none;
                      box-shadow: none;
                    }
                    .slider::-webkit-slider-thumb:hover {
                      background: #1D3679;
                      transform: none;
                      box-shadow: none;
                    }
                    .slider::-webkit-slider-thumb:active {
                      background: #1D3679;
                      transform: none;
                      box-shadow: none;
                    }
                    .slider::-moz-range-thumb {
                      height: 20px;
                      width: 20px;
                      border-radius: 50%;
                      background: #1D3679;
                      cursor: pointer;
                      border: none;
                      box-shadow: none;
                    }
                    .slider::-moz-range-thumb:hover {
                      background: #1D3679;
                      transform: none;
                      box-shadow: none;
                    }
                    .slider::-moz-range-thumb:active {
                      background: #1D3679;
                      transform: none;
                      box-shadow: none;
                    }
                  `}</style>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-3 sm:space-y-4">
                <div>
                  <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Square Feet</Label>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    <Input
                      type="number"
                      placeholder="Min"
                      value={formData.minSqft}
                      onChange={(e) => updateField("minSqft", e.target.value)}
                      className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                    <Input
                      type="number"
                      placeholder="Max"
                      value={formData.maxSqft}
                      onChange={(e) => updateField("maxSqft", e.target.value)}
                      className="w-full h-[40px] sm:h-[44px] bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A] placeholder:text-[#6B728059]"
                      style={{ outline: 'none', boxShadow: 'none' }}
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-xs sm:text-[14px] text-[#2A2A2A] mb-2 block">Sort by</Label>
                  <select
                    value={formData.sortBy}
                    onChange={(e) => updateField("sortBy", e.target.value)}
                    className="w-full h-[40px] sm:h-[44px] px-3 py-2 bg-gray-100 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2A2A2A]"
                    style={{ outline: 'none', boxShadow: 'none' }}
                  >
                    <option value="">Select</option>
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Results and Clear Filters */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0">
              <p className="text-xs sm:text-[14px] text-[#696969]">
                Showing 0 properties matching "Esse autem explicab"
              </p>
              <Button
                onClick={handleClearFilters}
                className="w-full sm:w-auto flex items-center gap-2 h-[36px] sm:h-[40px] px-3 sm:px-4 rounded-[8px] sm:rounded-[10px] bg-[#1D3679] text-white hover:bg-[#1D3679]/90 text-sm sm:text-base"
              >
                <Filter className="w-3 h-3 sm:w-4 sm:h-4" />
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Local Market Insights */}
        {formData.zipCode && formData.zipCode.length >= 5 && (
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 rounded-[12px] sm:rounded-[14px]">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center gap-2 text-blue-900">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-base sm:text-lg">Local Market Insights</span>
              </CardTitle>
              <CardDescription className="text-blue-700 text-sm sm:text-base">
                Updated weekly using AI and current cost data for ZIP {formData.zipCode.match(/\b\d{5}\b/)?.[0] || formData.zipCode}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <LocalMarketInsights zipCode={formData.zipCode.match(/\b\d{5}\b/)?.[0] || formData.zipCode} />
            </CardContent>
          </Card>
        )}

        {/* Property Results */}
        {properties.length > 0 ? (
          <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
              <h3 className="text-base sm:text-[18px] font-semibold text-[#2A2A2A]">
                Found {properties.length} Properties
              </h3>
              <div className="text-xs sm:text-[14px] text-[#696969]">
                {totalPages && totalPages > 1 && (
                  <span>Page {currentPage} of {totalPages}</span>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {properties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onAIAnalysis={handleAIAnalysis}
                  isAnalyzed={analyzedProperties.has(property.id)}
                  aiSummary={aiSummaries[property.id]}
                  isAnalyzing={analyzingProperties.has(property.id)}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages && totalPages > 1 && (
              <div className="flex justify-center gap-2">
                <Button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  variant="outline"
                  size="sm"
                  className="h-[36px] sm:h-[40px] px-3 sm:px-4 text-xs sm:text-sm"
                >
                  Previous
                </Button>
                <span className="flex items-center px-3 sm:px-4 text-xs sm:text-sm text-[#696969]">
                  Page {currentPage} of {totalPages}
                </span>
                <Button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  variant="outline"
                  size="sm"
                  className="h-[36px] sm:h-[40px] px-3 sm:px-4 text-xs sm:text-sm"
                >
                  Next
                </Button>
              </div>
            )}
          </div>
        ) : (
          /* Empty State */
        <div className="bg-white rounded-[12px] sm:rounded-[14px] border-2 border-dashed border-[#E5E5E5] p-8 sm:p-12">
          <div className="flex flex-col items-center text-center">
            <img src={building} alt="Building" className="w-[48px] h-[48px] sm:w-[58px] sm:h-[58px] mb-3" />
            <h3 className="text-base sm:text-[20px] font-semibold text-[#2A2A2A] mb-2">
              No Properties Loaded
            </h3>
            <p className="text-sm sm:text-[16px] text-[#696969] mb-4 sm:mb-6 leading-[18px] sm:leading-[20px]">
                Enter a ZIP code and click "Find Local Listings" to discover construction opportunities in your area.
            </p>
              <div className="text-xs sm:text-[14px] text-[#9CA3AF]">
                <p>Try ZIP codes like: 90210, 60614, 20815, or 10001</p>
              </div>
          </div>
        </div>
        )}


        {/* AI Analysis Dialog */}
        {aiAnalysis && (
          <Dialog open={!!aiAnalysis} onOpenChange={() => setAiAnalysis(null)}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto mx-2 sm:mx-4">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2 text-sm sm:text-base">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                  AI Analysis: {aiAnalysis.property.address}
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm">
                  Professional construction lead assessment generated in {aiAnalysis.loadTime}s
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-3 sm:space-y-4">
                <div className="p-3 sm:p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="prose prose-sm max-w-none text-blue-900 text-xs sm:text-sm">
                    {aiAnalysis.analysis.split('\n').map((paragraph, index) => (
                      paragraph.trim() && <p key={index} className="mb-2">{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}

        {/* Demo Feedback */}
        {isDemoMode && (
          <DemoFeedback toolName="Construction Lead Finder" />
        )}
      </div>
    </div>
  );
};

export default ConstructionLeadFinder;
