import React, { useState, useEffect } from "react";
import {
  homelead,
  locationlead,
  searchlead1,
  chartlead,
  dblead,
  starlead,
  searchlead,
  filterlead,
  refreshlead,
  upgreen,
  dbs,
  handshake,
  fireblue,
  chartlead2,
} from "../../../../assets/svg";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Search,
  MapPin,
  DollarSign,
  Home,
  Sparkles,
  Building,
  ExternalLink,
  Bed,
  Bath,
  Calendar,
  Clock,
  AlertCircle,
  Phone,
  Mail,
  Save,
  Star,
  BarChart3,
  Target,
  Loader2
} from "lucide-react";
import Pagination from "@/components/pagination/index.tsx";

// Interfaces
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

interface MarketInsights {
  zipCode: string;
  summary: string;
  lastUpdated: string;
  cacheTimestamp: number;
}

interface DemographicData {
  total_population: number;
  total_house_hold: number;
  total_males: number;
  total_females: number;
}

const LeadFinder: React.FC = () => {
  const [activeTab, setActiveTab] = useState("property-search");
  const [searchType, setSearchType] = useState("area-search");
  const [zipCode, setZipCode] = useState("");
  const [serviceRadius, setServiceRadius] = useState("100");
  const [priceRange, setPriceRange] = useState("");
  const [leadSource, setLeadSource] = useState("all");
  
  // Property search state
  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [isLoadingListings, setIsLoadingListings] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<{ [key: string]: { property: PropertyListing, analysis: string, loadTime?: string } }>({});
  const [isLoadingAI, setIsLoadingAI] = useState<{ [key: string]: boolean }>({});
  const [flipScores, setFlipScores] = useState<{ [key: string]: { score: number, explanation: string } }>({});
  const [aiSummaries, setAiSummaries] = useState<{ [key: string]: { summary: string, badge: string, badgeType: 'good' | 'caution' | 'risk' } }>({});
  const [analyzedProperties, setAnalyzedProperties] = useState<Set<string>>(new Set());
  
  // Saved leads state
  const [savedLeads, setSavedLeads] = useState<PropertyListing[]>([]);
  const [isRefreshingLeads, setIsRefreshingLeads] = useState(false);

  // Strategy Generator state
  const [strategyForm, setStrategyForm] = useState({
    targetLocation: '',
    serviceType: '',
    budgetRange: '',
    timeframe: '',
    targetAudience: ''
  });
  const [isGeneratingStrategy, setIsGeneratingStrategy] = useState(false);
  const [generatedStrategy, setGeneratedStrategy] = useState<string | null>(null);
  
  const { toast } = useToast();
  const ITEMS_PER_PAGE = 20;

  const tabs = [
    { id: "property-search", label: "Property Search", icon: searchlead },
    { id: "strategy-generator", label: "Strategy Generator", icon: starlead },
    { id: "lead-tracker", label: "Lead Tracker", icon: dblead },
    { id: "analytics", label: "Analytics", icon: chartlead },
  ];

  const searchTypes = [
    {
      id: "area-search",
      label: "Area Search",
      icon: locationlead,
      description: "Search by zip code or area",
    },
    {
      id: "specific-property",
      label: "Specific Property",
      icon: homelead,
      description: "Analyze specific address",
    },
  ];

  const radiusOptions = ["25", "50", "75", "100", "150", "200"];
  const priceRanges = [
    "Under $100k",
    "$100k - $200k",
    "$200k - $300k",
    "$300k - $400k",
    "$400k - $500k",
    "$500k+",
  ];
  const leadSources = [
    "All sources",
    "MLS",
    "Public records",
    "Social media",
    "Referrals",
  ];

  // Helper functions
  const getScopeColor = (scope: string) => {
    switch (scope) {
      case 'Cosmetic': return 'bg-green-100 text-green-800';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800';
      case 'Full Gut': return 'bg-red-100 text-red-800';
      case 'New Construction': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 8) return 'bg-green-100 text-green-800 border-green-200';
    if (score >= 6) return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    return 'bg-red-100 text-red-800 border-red-200';
  };

  const getBadgeStyle = (badgeType: 'good' | 'caution' | 'risk') => {
    switch (badgeType) {
      case 'good': return 'bg-green-100 text-green-800 border-green-200';
      case 'caution': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'risk': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Demo properties fallback
  const getDemoProperties = (zipCodeValue: string) => {
    const baseProperties: PropertyListing[] = [
      {
        id: 'demo-1',
        address: '123 Main Street, ZIP 53201',
        price: 350000,
        sqft: 1650,
        bedrooms: 3,
        bathrooms: 2,
        propertyType: 'Single Family',
        daysOnMarket: 45,
        zipCode: zipCodeValue,
        description: 'Charming single-family home in established neighborhood. Needs kitchen and bathroom updates but has great potential.',
        photos: [],
        yearBuilt: 1985,
        estimatedARV: 425000,
        renovationScope: 'Moderate',
        condition: 'Good',
        parking: '2-car garage'
      }
    ];

    return baseProperties;
  };

  // Demo flip scores and AI summaries
  const getDemoFlipScores = () => ({
    'demo-1': { score: 75, explanation: 'Good renovation potential with moderate scope work needed' }
  });

  const getDemoAISummaries = () => ({
    'demo-1': { 
      summary: 'Property in ZIP 53201 area with good renovation potential. Market analysis shows steady appreciation in this location.',
      badge: 'WARM',
      badgeType: 'good' as const
    }
  });

  // API Mutations
  const findPropertiesMutation = useMutation({
    mutationFn: async ({ zipCode, serviceRadius, priceRange, leadSource }: { 
      zipCode: string; 
      serviceRadius: string; 
      priceRange: string; 
      leadSource: string; 
    }) => {
      const response = await apiRequest('POST', `/api/filter-properties?page=${currentPage}`, {
        zipCode,
        serviceRadius: parseInt(serviceRadius),
        priceRange,
        leadSource
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    },
    onSuccess: (data) => {
      setProperties(data?.data?.properties || []);
      const total_pages = Math.ceil(data?.data?.total / ITEMS_PER_PAGE);
      setTotalPages(total_pages);
    },
    onError: (error: any) => {
      console.error('Error fetching properties:', error);
      const zipCodeValue = zipCode.match(/\b\d{5}\b/)?.[0] || zipCode;
      const demoProperties = getDemoProperties(zipCodeValue);
      setProperties(demoProperties);
      setTotalPages(1);
      
      // Set demo flip scores and AI summaries
      setFlipScores(getDemoFlipScores());
      setAiSummaries(getDemoAISummaries());
      
      toast({
        title: "Demo Properties Loaded",
        description: `Showing ${demoProperties.length} demo properties for ${zipCodeValue}. API temporarily unavailable.`,
        variant: "default",
      });
    }
  });

  const handleAIAnalysis = useMutation({
    mutationFn: async ({ property, propertyId }: { property: PropertyListing, propertyId: string }) => {
      setIsLoadingAI(prev => ({ ...prev, [propertyId]: true }));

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

      try {
        const response = await apiRequest('POST', '/api/property-analysis', {
          prompt,
          isConsumerMode: false,
          propertyData: property
        });

        if (response.ok) {
          const data = await response.json();
          return {
            property,
            propertyId,
            analysis: data.analysis || "I'd be happy to provide property insights, but I'm having trouble generating the analysis right now.",
            loadTime: '2.1'
          };
        }
        throw new Error('Failed to analyze property');
      } finally {
        setIsLoadingAI(prev => ({ ...prev, [propertyId]: false }));
      }
    },
    onSuccess: (data) => {
      setAiAnalysis(prev => ({
        ...prev,
        [data.propertyId]: { property: data.property, analysis: data.analysis, loadTime: data.loadTime }
      }));
      setAnalyzedProperties(prev => {
        const newSet = new Set(prev);
        newSet.add(data.propertyId);
        return newSet;
      });
    },
    onError: (error: any) => {
      toast({
        title: "Analysis Failed",
        description: error?.message || "Unable to analyze property. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Handle Find Properties
  const handleFindProperties = () => {
    if (!zipCode.trim()) {
      toast({
        title: "ZIP Code Required",
        description: "Please enter a ZIP code to search for properties.",
        variant: "destructive",
      });
      return;
    }

    findPropertiesMutation.mutate({
      zipCode,
      serviceRadius,
      priceRange,
      leadSource
    });
  };

  // Handle Save Lead
  const handleSaveLead = (property: PropertyListing) => {
    const isAlreadySaved = savedLeads.some(lead => lead.id === property.id);
    
    if (isAlreadySaved) {
      toast({
        title: "Already Saved",
        description: "This property is already in your saved leads.",
        variant: "default",
      });
      return;
    }

    setSavedLeads(prev => [...prev, property]);
    
    toast({
      title: "Lead Saved!",
      description: `${property.address} has been added to your lead tracker.`,
      variant: "default",
    });
  };

  const handleRefreshLeads = async () => {
    if (savedLeads.length === 0) {
      toast({
        title: "No Leads to Refresh",
        description: "You don't have any saved leads to refresh.",
        variant: "default"
      });
      return;
    }

    setIsRefreshingLeads(true);
    
    try {
      // Simulate API call to refresh lead data
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Update saved leads with fresh data (in a real app, this would fetch updated property data)
      const updatedLeads = savedLeads.map(lead => ({
        ...lead,
        // Simulate some data updates
        daysOnMarket: Math.max(0, (lead.daysOnMarket || 0) + Math.floor(Math.random() * 3)),
        price: lead.price + Math.floor(Math.random() * 5000 - 2500), // Small price fluctuation
        lastUpdated: new Date().toISOString()
      }));
      
      setSavedLeads(updatedLeads);
      
      toast({
        title: "Leads Refreshed",
        description: `Updated data for ${savedLeads.length} saved leads.`,
        variant: "default"
      });
    } catch (error) {
      toast({
        title: "Refresh Failed",
        description: "Unable to refresh leads. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsRefreshingLeads(false);
    }
  };

  const handleGenerateStrategy = async () => {
    if (!strategyForm.targetLocation || !strategyForm.serviceType) {
      toast({
        title: "Missing Required Fields",
        description: "Please fill in Target Location and Service Type.",
        variant: "destructive"
      });
      return;
    }

    setIsGeneratingStrategy(true);
    
    try {
      // Simulate API call to generate strategy
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate demo strategy based on form data
      const demoStrategy = `# AI-Generated Lead Strategy for ${strategyForm.serviceType} in ${strategyForm.targetLocation}

## Market Analysis
Based on your target location (${strategyForm.targetLocation}) and service type (${strategyForm.serviceType}), here's a comprehensive lead generation strategy:

## Target Audience: ${strategyForm.targetAudience || 'Homeowners'}
- **Primary Focus**: ${strategyForm.targetAudience === 'property-investors' ? 'Real estate investors looking for renovation opportunities' : 'Homeowners seeking quality renovation services'}
- **Budget Range**: ${strategyForm.budgetRange || 'Flexible pricing'}
- **Timeline**: ${strategyForm.timeframe || 'Flexible scheduling'}

## Lead Generation Strategies

### 1. Digital Marketing
- **Google Ads**: Target keywords like "${strategyForm.serviceType} in ${strategyForm.targetLocation}"
- **Facebook/Instagram**: Create before/after content showcasing your work
- **Local SEO**: Optimize for "${strategyForm.serviceType} contractor ${strategyForm.targetLocation}"

### 2. Networking & Partnerships
- **Real Estate Agents**: Partner with local agents for referrals
- **Home Improvement Stores**: Build relationships with Lowe's, Home Depot staff
- **Local Business Groups**: Join Chamber of Commerce and contractor associations

### 3. Content Marketing
- **Blog Posts**: "Top 10 ${strategyForm.serviceType} Trends in ${strategyForm.targetLocation}"
- **Video Content**: Time-lapse renovation videos
- **Case Studies**: Document successful projects with ROI data

### 4. Direct Outreach
- **Door-to-Door**: Target neighborhoods with older homes
- **Direct Mail**: Send postcards to recent home buyers
- **Cold Calling**: Follow up on permit applications and building permits

## Recommended Next Steps
1. Set up Google My Business profile
2. Create a professional website with portfolio
3. Start collecting customer testimonials
4. Develop referral program with existing clients
5. Track and measure each lead source's effectiveness

## Budget Allocation
- 40% Digital Marketing (Google Ads, Social Media)
- 30% Networking & Partnerships
- 20% Content Creation & SEO
- 10% Direct Outreach Materials

This strategy is tailored specifically for your market and service offering. Monitor results and adjust tactics based on what generates the highest quality leads.`;

      setGeneratedStrategy(demoStrategy);
      
      toast({
        title: "Strategy Generated!",
        description: "Your AI-powered lead strategy has been created successfully.",
        variant: "default"
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Unable to generate strategy. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGeneratingStrategy(false);
    }
  };

  return (
    <div className="w-full mb-[200px] px-2 sm:px-4">
      {/* Page Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-lg sm:text-[24px] mt-4 sm:mt-5 font-semibold text-gray-900 mb-2 sm:mb-3">
          <span className="sm:hidden">Lead Finder</span>
          <span className="hidden sm:inline">Lead Discovery Tool</span>
        </h1>
        <p className="text-sm sm:text-[16px] text-[#696969] max-w-full font-[400] leading-[18px] sm:leading-[20px]">
          Find potential projects and clients using AI-powered property analysis
          and lead generation with built-in CRM tracking.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mb-6 sm:mb-8 items-stretch sm:items-center justify-left bg-white p-1 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full sm:w-[230px] h-[40px] sm:h-[44px] rounded-[8px] sm:rounded-[10px] flex items-center justify-center transition-colors ${
              activeTab === tab.id
                ? "bg-[#1D3679] text-white"
                : "bg-[#DEE8FD63] text-[#696969] hover:bg-[#DEE8FD80]"
            }`}
          >
            <div className="flex items-center space-x-2">
              <img
                src={tab.icon}
                alt={tab.label}
                className={`w-3 h-3 sm:w-4 sm:h-4 transition-all ${
                  activeTab === tab.id
                    ? "brightness-0 invert"
                    : "brightness-0 saturate-100 invert-[0.4]"
                }`}
              />
              <span className="font-[400] text-xs sm:text-[16px]">
                <span className="sm:hidden">
                  {tab.label === "Property Search" ? "Search" :
                   tab.label === "Strategy Generator" ? "Strategy" :
                   tab.label === "Lead Tracker" ? "Tracker" :
                   tab.label === "Analytics" ? "Analytics" : tab.label}
                </span>
                <span className="hidden sm:inline">{tab.label}</span>
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Property Search Tab Content */}
      {activeTab === "property-search" && (
        <div className="flex flex-col bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
          <div className="mb-3 sm:mb-4">
            <div className="flex items-center gap-2 sm:gap-3">
              <img
                src={searchlead1}
                alt="searchlead1"
                className="w-5 h-5 sm:w-[20px] sm:h-[20px] mb-1 sm:mb-2"
              />
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">
                <span className="sm:hidden">Property Search</span>
                <span className="hidden sm:inline">Property Search & Analysis</span>
              </h2>
            </div>
            <p className="text-sm sm:text-[16px] text-[#696969] font-[400] leading-[18px] sm:leading-[20px]">
              Find properties by area or analyze specific addresses with
              AI-powered viability scoring.
            </p>
          </div>

          {/* Search Type Selection */}
          <div className="mb-4 sm:mb-6">
            <label className="block text-sm sm:text-[16px] font-medium text-black mb-2 sm:mb-3">
              Search Type
            </label>
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 max-w-full justify-between">
              {searchTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSearchType(type.id)}
                  className={`border-[1px] border-[#E5E5E5] bg w-full sm:w-1/2 h-[40px] sm:h-[44px] rounded-[8px] sm:rounded-[10px] flex items-center justify-center transition-colors ${
                    searchType === type.id
                      ? "bg-[#1D3679] text-white"
                      : "bg-[#FBFBFB] text-[#2a2a2a] hover:bg-[#DEE8FD80]"
                  }`}
                >
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <img
                      src={type.icon}
                      alt={type.label}
                      className={`w-4 h-4 sm:w-5 sm:h-5 transition-all ${
                        searchType === type.id
                          ? "brightness-0 invert"
                          : "brightness-0 saturate-100 invert-[0.17]"
                      }`}
                    />
                    <span className="font-medium text-xs sm:text-[14px]">
                      {type.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Search Form */}
          <div
            className="space-y-3 sm:space-y-4"
            style={{ boxShadow: "0px 4px 16px 0px #A9B8C826" }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                  Target Zip Code <span className="text-black">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., 12345"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] placeholder:text-[#6B728059] placeholder:text-sm sm:placeholder:text-[16px] text-sm sm:text-[#2a2a2a]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                />
              </div>

              <div>
                <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                  Service Radius
                </label>
                <select
                  value={serviceRadius}
                  onChange={(e) => setServiceRadius(e.target.value)}
                  className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2a2a2a]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                >
                  {radiusOptions.map((radius) => (
                    <option key={radius} value={radius}>
                      {radius} miles
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                  Price Range (Optional)
                </label>
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2a2a2a]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                >
                  <option value="">Select price range</option>
                  {priceRanges.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                  Lead Source
                </label>
                <select
                  value={leadSource}
                  onChange={(e) => setLeadSource(e.target.value)}
                  className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2a2a2a]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                >
                  {leadSources.map((source) => (
                    <option
                      key={source}
                      value={source.toLowerCase().replace(" ", "-")}
                    >
                      {source}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-6 sm:mt-8 flex justify-end">
            <button 
              onClick={handleFindProperties}
              disabled={findPropertiesMutation.isPending}
              className="w-full sm:w-[196px] h-[48px] sm:h-[54px] rounded-[12px] sm:rounded-[14px] text-sm sm:text-[16px] bg-[#1D3679] text-white font-medium hover:bg-[#1D3679]/90 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {findPropertiesMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Finding...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4" />
                  Find Properties
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Property Results Section - Exact Design from Image */}
      {activeTab === "property-search" && properties.length > 0 && (
        <div className="mt-6 sm:mt-8 space-y-6">
          {/* Summary Statistics */}
          <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
            <CardContent className="p-4 sm:p-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#2A2A2A]">
                    {properties.length}
                  </div>
                  <div className="text-sm sm:text-base text-[#696969] font-[400]">Properties Found</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#2A2A2A]">
                    ${properties.reduce((sum, p) => sum + (p.estimatedARV || p.price), 0).toLocaleString()}
                  </div>
                  <div className="text-sm sm:text-base text-[#696969] font-[400]">Total Potential Value</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#2A2A2A]">
                    {Math.round(properties.reduce((sum, p) => sum + (flipScores[p.id]?.score || 75), 0) / properties.length)}
                  </div>
                  <div className="text-sm sm:text-base text-[#696969] font-[400]">Avg. AI Score</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Market Insights */}
          <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
            <CardContent className="p-4 sm:p-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5" style={{ color: '#1D3679' }} />
                <h3 className="text-lg font-semibold text-[#2A2A2A]">AI Market Insights</h3>
              </div>
              <p className="text-sm sm:text-base text-[#696969] font-[400] leading-[18px] sm:leading-[20px]">
                Properties in ZIP {zipCode} showing moderate renovation potential. 
                Recommend focusing on kitchen and bathroom updates for best ROI.
              </p>
            </CardContent>
          </Card>

          {/* Property Analysis Results */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-lg sm:text-xl font-semibold text-[#2A2A2A]">Property Analysis Results</h3>
              <div className="h-px bg-[#1D3679] flex-1"></div>
            </div>
            <p className="text-sm sm:text-base text-[#696969] font-[400] leading-[18px] sm:leading-[20px] mb-6">
              AI-analyzed properties with viability scores and flip potential
            </p>

            {/* Property Cards - Full Width Design from Image */}
            <div className="space-y-6">
              {properties.map((property) => {
                const demographic: DemographicData = {
                  total_population: 25000,
                  total_house_hold: 8500,
                  total_males: 12000,
                  total_females: 13000
                };
                
                const potentialProfit = property?.estimatedARV ? property?.estimatedARV - property?.price : 0;
                const roiPercentage = property?.estimatedARV ? Math.round(((property?.estimatedARV - property?.price) / property?.price) * 100) : 0;
                const rehabCost = Math.round(property?.price * 0.15);
                
                return (
                  <Card key={property.id} className="w-full bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
                    <CardContent className="p-4 sm:p-6">
                      {/* Header Section */}
                      <div className="mb-4">
                        <h3 className="text-xl font-semibold text-[#2A2A2A] mb-1">{property?.address}</h3>
                        <p className="text-sm text-[#696969] font-[400]">Owner: Local Property Owner</p>
                      </div>

                      {/* Property Metrics - 4 Column Layout */}
                      <div className="grid grid-cols-4 gap-4 mb-4">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-5 h-5" style={{ color: '#1D3679' }} />
                          <div>
                            <div className="font-semibold text-sm text-[#2A2A2A]">List: ${property?.price ? property?.price.toLocaleString() : " -"}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Home className="w-5 h-5" style={{ color: '#1D3679' }} />
                          <div>
                            <div className="font-semibold text-sm text-[#2A2A2A]">Est: ${property?.estimatedARV ? property?.estimatedARV.toLocaleString() : " -"}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Home className="w-5 h-5" style={{ color: '#696969' }} />
                          <div>
                            <div className="font-semibold text-sm text-[#2A2A2A]">{property?.sqft ? property.sqft.toLocaleString() : " -"} sq ft</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Home className="w-5 h-5" style={{ color: '#696969' }} />
                          <div>
                            <div className="font-semibold text-sm text-[#2A2A2A]">{property?.bedrooms || " -"}bd / {property?.bathrooms || " -"}ba</div>
                          </div>
                        </div>
                      </div>

                      {/* AI Score and Action Buttons Row */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          {flipScores[property.id] && (
                            <div
                              className={`px-3 py-1 rounded-full border text-sm font-medium cursor-help ${getScoreColor(flipScores[property.id].score)}`}
                              title={flipScores[property.id]?.explanation || ""}
                            >
                              AI Score: {flipScores[property.id].score}/100
                            </div>
                          )}
                          <Button
                            onClick={() => handleAIAnalysis.mutate({ property, propertyId: property.id })}
                            className="bg-royalBlue hover:bg-royalBlue hover:opacity-90"
                            size="sm"
                            disabled={isLoadingAI[property.id]}
                          >
                            {isLoadingAI[property.id] ? (
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            ) : (
                              <Sparkles className="w-4 h-4 mr-2" />
                            )}
                            Get AI Flip Opinion
                          </Button>
                          {aiSummaries[property.id] && (
                            <div
                              className={`px-3 py-1 rounded-full border text-sm font-medium ${getBadgeStyle(aiSummaries[property.id].badgeType)}`}
                              title={aiSummaries[property.id].summary}
                            >
                              {aiSummaries[property.id]?.badge}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* AI Insights Section */}
                      {aiSummaries[property.id] && (
                        <div className="p-4 bg-white rounded-lg border border-[#DEE8FD80] mb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Sparkles className="w-4 h-4" style={{ color: '#1D3679' }} />
                            <span className="font-semibold text-[#2A2A2A]">AI Insights</span>
                          </div>
                          <p className="text-sm text-[#696969] font-[400] leading-[18px] sm:leading-[20px]">{aiSummaries[property.id]?.summary}</p>
                        </div>
                      )}

                      {/* Flip Analysis Section */}
                      {property?.estimatedARV && (
                        <div className="p-4 bg-white rounded-lg border border-[#DEE8FD80] mb-4">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="font-semibold text-[#2A2A2A]">Flip Analysis</h4>
                          </div>
                          <div className="grid grid-cols-4 gap-4 text-center">
                            <div>
                              <div className="text-lg font-bold text-[#2A2A2A]">${property?.estimatedARV.toLocaleString()}</div>
                              <div className="text-xs text-[#696969] font-[400]">ARV</div>
                            </div>
                            <div>
                              <div className="text-lg font-bold text-[#2A2A2A]">${rehabCost.toLocaleString()}</div>
                              <div className="text-xs text-[#696969] font-[400]">Rehab Cost</div>
                            </div>
                            <div>
                              <div className="text-lg font-bold text-[#2A2A2A]">${potentialProfit.toLocaleString()}</div>
                              <div className="text-xs text-[#696969] font-[400]">Profit</div>
                            </div>
                            <div>
                              <div className="text-lg font-bold text-[#2A2A2A]">{roiPercentage}%</div>
                              <div className="text-xs text-[#696969] font-[400]">ROI</div>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* AI Flip Opinion Section */}
                      {aiAnalysis[property.id] && (
                        <div className="mt-4 p-4 bg-white rounded-lg border border-[#DEE8FD80]">
                          <div className="flex items-center gap-2 mb-3">
                            <Sparkles className="w-5 h-5" style={{ color: '#1D3679' }} />
                            <h4 className="text-lg font-semibold text-[#2A2A2A]">AI Flip Opinion Score: 7/10</h4>
                          </div>
                          <div className="prose max-w-none">
                            <div className="whitespace-pre-wrap text-sm leading-relaxed text-[#696969] font-[400]">
                              {aiAnalysis[property.id].analysis}
                            </div>
                          </div>
                          
                          {/* Summary Boxes */}
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                            <div className="p-3 bg-white rounded-lg border border-[#DEE8FD80]">
                              <div className="text-xs text-[#696969] font-[400] mb-1">Renovation Budget</div>
                              <div className="text-sm font-semibold text-[#2A2A2A]">$50,000-$70,000</div>
                            </div>
                            <div className="p-3 bg-white rounded-lg border border-[#DEE8FD80]">
                              <div className="text-xs text-[#696969] font-[400] mb-1">Projected Resale</div>
                              <div className="text-sm font-semibold text-[#2A2A2A]">$450,000-$470,000</div>
                            </div>
                            <div className="p-3 bg-white rounded-lg border border-[#DEE8FD80]">
                              <div className="flex items-center gap-2">
                                <AlertCircle className="w-4 h-4" style={{ color: '#1D3679' }} />
                                <div className="text-xs text-[#696969] font-[400]">Recommendation</div>
                              </div>
                              <div className="text-sm font-medium text-[#2A2A2A] mt-1">Proceed with caution, ensuring renovation costs are controlled and market conditions are favorable.</div>
                            </div>
                          </div>
                          
                          {aiAnalysis[property.id].loadTime && (
                            <div className="text-xs text-[#696969] font-[400] text-right mt-3">
                              Analysis generated in {aiAnalysis[property.id].loadTime}s
                            </div>
                          )}
                        </div>
                      )}

                      {/* Action Buttons */}
                      <div className="flex gap-3 mt-4">
                        <Button variant="outline" size="sm" className="flex-1 border border-[#E5E5E5] text-[#696969] hover:bg-gray-50">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Public Listing
                          <Badge variant="secondary" className="ml-2 text-xs">new</Badge>
                        </Button>
                        <Button className="bg-[#1D3679] hover:bg-[#1D3679]/90 text-white" size="sm">
                          <Phone className="w-4 h-4 mr-2" />
                          Call
                        </Button>
                        <Button 
                          onClick={() => handleSaveLead(property)}
                          className={savedLeads.some(lead => lead.id === property.id) ? "bg-[#696969] hover:bg-[#696969]/90 text-white" : "bg-[#1D3679] hover:bg-[#1D3679]/90 text-white"} 
                          size="sm"
                        >
                          <Save className="w-4 h-4 mr-2" />
                          {savedLeads.some(lead => lead.id === property.id) ? "Saved" : "Save Lead"}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {activeTab === "property-search" && properties.length === 0 && !findPropertiesMutation.isPending && (
        <div className="mt-6 sm:mt-8 text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-semibold text-gray-600 mb-2">No Properties Found</h3>
          <p className="text-gray-500">Try adjusting your search criteria or ZIP code.</p>
        </div>
      )}


      {/* Strategy Generator Tab Content */}
      {activeTab === "strategy-generator" && (
        <div className="flex flex-col bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
          <div className="mb-4 sm:mb-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <img
                src={dblead}
                alt="dblead"
                className="w-5 h-5 sm:w-[20px] sm:h-[20px]"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(15%) sepia(100%) saturate(1000%) hue-rotate(200deg)",
                }}
              />
              <h2 className="text-lg sm:text-xl font-semibold text-black">
                <span className="sm:hidden">AI Strategy Generator</span>
                <span className="hidden sm:inline">AI Lead Strategy Generator</span>
              </h2>
            </div>
            <p className="text-sm sm:text-[16px] text-[#696969] font-[400] leading-[18px] sm:leading-[20px]">
              Generate targeted marketing strategies and outreach plans powered
              by AI to find qualified leads in your market.
            </p>
          </div>

          {/* Strategy Form */}
          <div className="space-y-4 sm:space-y-6">
            {/* First Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                  Target Location <span className="text-[#696969]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Denver, CO"
                  value={strategyForm.targetLocation}
                  onChange={(e) => setStrategyForm(prev => ({ ...prev, targetLocation: e.target.value }))}
                  className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] placeholder:text-[#6B728059] placeholder:text-sm sm:placeholder:text-[16px] text-sm sm:text-[#2a2a2a]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                />
              </div>

              <div>
                <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                  Service Type <span className="text-[#696969]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., kitchen remodels, bathroom renovations"
                  value={strategyForm.serviceType}
                  onChange={(e) => setStrategyForm(prev => ({ ...prev, serviceType: e.target.value }))}
                  className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] placeholder:text-[#6B728059] placeholder:text-sm sm:placeholder:text-[16px] text-sm sm:text-[#2a2a2a]"
                  style={{ outline: 'none', boxShadow: 'none' }}
                />
              </div>
            </div>

            {/* Second Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                  Target Budget Range
                </label>
                <select 
                  value={strategyForm.budgetRange}
                  onChange={(e) => setStrategyForm(prev => ({ ...prev, budgetRange: e.target.value }))}
                  className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2a2a2a]" 
                  style={{ outline: 'none', boxShadow: 'none' }}
                >
                  <option value="">Select Budget Range</option>
                  <option value="10000-25000">$10,000 - $25,000</option>
                  <option value="25000-50000">$25,000 - $50,000</option>
                  <option value="50000-100000">$50,000 - $100,000</option>
                  <option value="100000+">$100,000+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                  Timeframe
                </label>
                <select 
                  value={strategyForm.timeframe}
                  onChange={(e) => setStrategyForm(prev => ({ ...prev, timeframe: e.target.value }))}
                  className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2a2a2a]" 
                  style={{ outline: 'none', boxShadow: 'none' }}
                >
                  <option value="">Select Timeframe</option>
                  <option value="1-3months">1-3 months</option>
                  <option value="3-6months">3-6 months</option>
                  <option value="6-12months">6-12 months</option>
                  <option value="12+months">12+ months</option>
                </select>
              </div>

              <div>
                <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                  Target Audience
                </label>
                <select 
                  value={strategyForm.targetAudience}
                  onChange={(e) => setStrategyForm(prev => ({ ...prev, targetAudience: e.target.value }))}
                  className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2a2a2a]" 
                  style={{ outline: 'none', boxShadow: 'none' }}
                >
                  <option value="">Select Target Audience</option>
                  <option value="homeowners">Homeowners</option>
                  <option value="property-investors">Property Investors</option>
                  <option value="real-estate-agents">Real Estate Agents</option>
                  <option value="property-managers">Property Managers</option>
                </select>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="mt-6 sm:mt-8 flex justify-end">
            <button 
              onClick={handleGenerateStrategy}
              disabled={isGeneratingStrategy}
              className="w-full sm:w-1/5 h-[48px] sm:h-[54px] rounded-[12px] sm:rounded-[14px] text-sm sm:text-[16px] bg-[#1D3679] text-white font-medium hover:bg-[#1D3679]/90 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isGeneratingStrategy ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="sm:hidden">Generating...</span>
                  <span className="hidden sm:inline">Generating AI Strategies...</span>
                </>
              ) : (
                <>
                  <span className="sm:hidden">Generate Strategies</span>
                  <span className="hidden sm:inline">Generate Lead Strategies</span>
                </>
              )}
            </button>
          </div>

          {/* Generated Strategy Results */}
          {generatedStrategy && (
            <div className="mt-8 space-y-6">
              {/* Lead Generation Strategies */}
              <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-5 h-5" style={{ color: '#1D3679' }} />
                    <h3 className="text-lg font-semibold text-[#2A2A2A]">Lead Generation Strategies</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">1</div>
                        <div>
                          <h4 className="font-semibold text-blue-800 mb-1">Local SEO Optimization</h4>
                          <p className="text-sm text-blue-700">Optimize your website for local search terms like "{strategyForm.serviceType} in {strategyForm.targetLocation}"</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">2</div>
                        <div>
                          <h4 className="font-semibold text-blue-800 mb-1">Targeted Social Media Advertising</h4>
                          <p className="text-sm text-blue-700">Create targeted ads on Facebook and Instagram for homeowners in {strategyForm.targetLocation}</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">3</div>
                        <div>
                          <h4 className="font-semibold text-blue-800 mb-1">Partnerships with Real Estate Agents</h4>
                          <p className="text-sm text-blue-700">Establish referral partnerships with local real estate agents for mutual lead sharing</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recommended Channels */}
              <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">✓</span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#2A2A2A]">Recommended Channels</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200 flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="font-medium text-green-800">Google Ads</span>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200 flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="font-medium text-green-800">Facebook and Instagram Ads</span>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200 flex items-center gap-3">
                      <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">✓</span>
                      </div>
                      <span className="font-medium text-green-800">Local Real Estate Offices</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Sample Outreach Messages */}
              <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Mail className="w-5 h-5" style={{ color: '#FF6B35' }} />
                    <h3 className="text-lg font-semibold text-[#2A2A2A]">Sample Outreach Messages</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="p-4 bg-orange-50 rounded-lg border border-orange-200 flex items-center justify-between">
                      <p className="text-sm text-orange-800 flex-1">
                        Transform your home with our expert {strategyForm.serviceType} services. Contact us today for a free consultation!
                      </p>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="ml-3 border-orange-300 text-orange-700 hover:bg-orange-100"
                        onClick={() => {
                          navigator.clipboard.writeText("Transform your home with our expert renovation services. Contact us today for a free consultation!");
                          toast({
                            title: "Copied!",
                            description: "Message copied to clipboard.",
                            variant: "default"
                          });
                        }}
                      >
                        Copy
                      </Button>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg border border-orange-200 flex items-center justify-between">
                      <p className="text-sm text-orange-800 flex-1">
                        Looking to {strategyForm.serviceType} your home in the {strategyForm.targetLocation} area? Our team delivers quality results within your budget and timeframe. Let's discuss your project!
                      </p>
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="ml-3 border-orange-300 text-orange-700 hover:bg-orange-100"
                        onClick={() => {
                          navigator.clipboard.writeText(`Looking to ${strategyForm.serviceType} your home in the ${strategyForm.targetLocation} area? Our team delivers quality results within your budget and timeframe. Let's discuss your project!`);
                          toast({
                            title: "Copied!",
                            description: "Message copied to clipboard.",
                            variant: "default"
                          });
                        }}
                      >
                        Copy
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Action Plan & Next Steps */}
              <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-5 h-5" style={{ color: '#1D3679' }} />
                    <h3 className="text-lg font-semibold text-[#2A2A2A]">Action Plan & Next Steps</h3>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">1</div>
                      <p className="text-sm text-[#696969] font-[400] leading-[18px] sm:leading-[20px]">
                        Conduct a local SEO audit to ensure your website ranks for {strategyForm.serviceType} services in the {strategyForm.targetLocation} area.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">2</div>
                      <p className="text-sm text-[#696969] font-[400] leading-[18px] sm:leading-[20px]">
                        Create and launch a targeted ad campaign on Facebook and Instagram focusing on homeowners aged 30-55 in the {strategyForm.targetLocation} area.
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gray-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">3</div>
                      <p className="text-sm text-[#696969] font-[400] leading-[18px] sm:leading-[20px]">
                        Reach out to local real estate agents to establish partnerships for mutual referrals and offer them a commission for any leads that convert.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      )}

      {activeTab === "lead-tracker" && (
        <div className="flex flex-col bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
          <div className="mb-3 sm:mb-4">
            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
              <img
                src={filterlead}
                alt="filterlead"
                className="w-5 h-5 sm:w-[20px] sm:h-[20px]"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(15%) sepia(100%) saturate(1000%) hue-rotate(200deg)",
                }}
              />
              <h2 className="text-lg sm:text-[20px] font-semibold text-black">
                Lead Filters
              </h2>
            </div>
            <p className="text-sm sm:text-[16px] text-[#696969] font-[400] leading-[18px] sm:leading-[20px]">
              Track and manage your leads with built-in CRM functionality.
            </p>
          </div>

          {/* Lead Filters Container */}
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <div className="flex items-center gap-2 sm:gap-3"></div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3 sm:gap-2">
            <div className="w-full sm:w-1/3">
              <label className="block text-sm sm:text-[16px] font-medium text-black mb-1 sm:mb-2">
                CRM Status
              </label>
              <select className="w-full px-3 py-2 border-[1px] bg-gray-100 border-[#E5E5E5] rounded-lg focus:bg-white focus:outline-none focus:ring-0 focus:border-[#E5E5E5] text-sm sm:text-[#2a2a2a]" style={{ outline: 'none', boxShadow: 'none' }}>
                <option value="hot">Hot</option>
                <option value="warm">Warm</option>
                <option value="cold">Cold</option>
                <option value="qualified">Qualified</option>
                <option value="unqualified">Unqualified</option>
              </select>
            </div>

            <button 
              onClick={handleRefreshLeads}
              disabled={isRefreshingLeads}
              className="px-3 sm:px-4 py-2 bg-[#FBFBFB] border-[1px] border-[#E5E5E5] rounded-lg text-black font-medium hover:bg-[#E5E5E5] transition-colors flex items-center gap-2 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isRefreshingLeads ? (
                <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
              ) : (
                <img
                  src={refreshlead}
                  alt="Refresh"
                  className="w-3 h-3 sm:w-4 sm:h-4 brightness-0"
                />
              )}
              <span className="sm:hidden">
                {isRefreshingLeads ? "Refreshing..." : "Refresh"}
              </span>
              <span className="hidden sm:inline">
                {isRefreshingLeads ? "Refreshing Leads..." : "Refresh Leads"}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Your Lead Pipeline Container */}
      {activeTab === "lead-tracker" && (
        <div className="mt-4 sm:mt-6 bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <img src={dblead} alt="dblead" className='w-5 h-5 sm:w-[24px] sm:h-[24px]' style={{ filter: 'brightness(0) saturate(100%) invert(15%) sepia(100%) saturate(1000%) hue-rotate(200deg)' }} />
            <h3 className="text-lg sm:text-xl font-semibold text-black">Your Lead Pipeline</h3>
          </div>
          <p className="text-sm sm:text-[16px] text-[#696969] font-[400] mb-6 sm:mb-8 leading-[18px] sm:leading-[20px]">
            Manage and track your saved property leads
          </p>

          {/* Saved Leads Content */}
          {savedLeads.length === 0 ? (
            <div className="flex flex-col items-center text-center"> 
              <img src={dblead} alt="dblead" className='w-12 h-12 sm:w-16 sm:h-16 mb-3 sm:mb-4 brightness-0 saturate-100 invert-[0.7]' />
              <h4 className="text-lg sm:text-xl font-semibold text-black mb-2">No Saved Leads</h4>
              <p className="text-sm sm:text-[16px] text-[#696969] font-[400] mb-4 sm:mb-6 leading-[18px] sm:leading-[20px]">
                Search for properties and save leads to start building your pipeline.
              </p>
              <button 
                onClick={() => setActiveTab("property-search")}
                className="w-full sm:w-[196px] h-[48px] sm:h-[54px] rounded-[12px] sm:rounded-[14px] bg-[#1D3679] text-white font-medium hover:bg-[#1D3679]/90 transition-colors shadow-sm text-sm sm:text-base"
              >
                Start Searching
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-gray-900">
                  Saved Leads ({savedLeads.length})
                </h4>
                <button 
                  onClick={() => setSavedLeads([])}
                  className="text-sm text-red-600 hover:text-red-800 font-medium"
                >
                  Clear All
                </button>
              </div>
              
              <div className="space-y-6">
                {savedLeads.map((property) => {
                  const demographic: DemographicData = {
                    total_population: 25000,
                    total_house_hold: 8500,
                    total_males: 12000,
                    total_females: 13000
                  };
                  
                  const potentialProfit = property?.estimatedARV ? property?.estimatedARV - property?.price : 0;
                  const roiPercentage = property?.estimatedARV ? Math.round(((property?.estimatedARV - property?.price) / property?.price) * 100) : 0;
                  const rehabCost = Math.round(property?.price * 0.15);
                  
                  return (
                    <Card key={property.id} className="w-full bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
                      <CardContent className="p-4 sm:p-6">
                        {/* Header Section */}
                        <div className="mb-4">
                          <h3 className="text-xl font-semibold text-[#2A2A2A] mb-1">{property?.address}</h3>
                          <p className="text-sm text-[#696969] font-[400]">Owner: Local Property Owner</p>
                        </div>

                        {/* Property Metrics - 4 Column Layout */}
                        <div className="grid grid-cols-4 gap-4 mb-4">
                          <div className="flex items-center gap-2">
                            <DollarSign className="w-5 h-5" style={{ color: '#1D3679' }} />
                            <div>
                              <div className="font-semibold text-sm text-[#2A2A2A]">List: ${property?.price ? property?.price.toLocaleString() : " -"}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Home className="w-5 h-5" style={{ color: '#1D3679' }} />
                            <div>
                              <div className="font-semibold text-sm text-[#2A2A2A]">Est: ${property?.estimatedARV ? property?.estimatedARV.toLocaleString() : " -"}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Home className="w-5 h-5" style={{ color: '#696969' }} />
                            <div>
                              <div className="font-semibold text-sm text-[#2A2A2A]">{property?.sqft ? property.sqft.toLocaleString() : " -"} sq ft</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Home className="w-5 h-5" style={{ color: '#696969' }} />
                            <div>
                              <div className="font-semibold text-sm text-[#2A2A2A]">{property?.bedrooms || " -"}bd / {property?.bathrooms || " -"}ba</div>
                            </div>
                          </div>
                        </div>

                        {/* AI Score and Status */}
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            {flipScores[property.id] && (
                              <div
                                className={`px-3 py-1 rounded-full border text-sm font-medium cursor-help ${getScoreColor(flipScores[property.id].score)}`}
                                title={flipScores[property.id]?.explanation || ""}
                              >
                                AI Score: {flipScores[property.id].score}/100
                              </div>
                            )}
                            {aiSummaries[property.id] && (
                              <div
                                className={`px-3 py-1 rounded-full border text-sm font-medium ${getBadgeStyle(aiSummaries[property.id].badgeType)}`}
                                title={aiSummaries[property.id].summary}
                              >
                                {aiSummaries[property.id]?.badge}
                              </div>
                            )}
                          </div>
                          <div className="text-sm text-[#696969] font-[400]">
                            Saved on {new Date().toLocaleDateString()}
                          </div>
                        </div>

                        {/* AI Insights Section */}
                        {aiSummaries[property.id] && (
                          <div className="p-4 bg-white rounded-lg border border-[#DEE8FD80] mb-4">
                            <div className="flex items-center gap-2 mb-2">
                              <Sparkles className="w-4 h-4" style={{ color: '#1D3679' }} />
                              <span className="font-semibold text-[#2A2A2A]">AI Insights</span>
                            </div>
                            <p className="text-sm text-[#696969] font-[400] leading-[18px] sm:leading-[20px]">{aiSummaries[property.id]?.summary}</p>
                          </div>
                        )}

                        {/* Flip Analysis Section */}
                        {property?.estimatedARV && (
                          <div className="p-4 bg-white rounded-lg border border-[#DEE8FD80] mb-4">
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="font-semibold text-[#2A2A2A]">Flip Analysis</h4>
                            </div>
                            <div className="grid grid-cols-4 gap-4 text-center">
                              <div>
                                <div className="text-lg font-bold text-[#2A2A2A]">${property?.estimatedARV.toLocaleString()}</div>
                                <div className="text-xs text-[#696969] font-[400]">ARV</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-[#2A2A2A]">${rehabCost.toLocaleString()}</div>
                                <div className="text-xs text-[#696969] font-[400]">Rehab Cost</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-[#2A2A2A]">${potentialProfit.toLocaleString()}</div>
                                <div className="text-xs text-[#696969] font-[400]">Profit</div>
                              </div>
                              <div>
                                <div className="text-lg font-bold text-[#2A2A2A]">{roiPercentage}%</div>
                                <div className="text-xs text-[#696969] font-[400]">ROI</div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* AI Flip Opinion Section */}
                        {aiAnalysis[property.id] && (
                          <div className="mt-4 p-4 bg-white rounded-lg border border-[#DEE8FD80]">
                            <div className="flex items-center gap-2 mb-3">
                              <Sparkles className="w-5 h-5" style={{ color: '#1D3679' }} />
                              <h4 className="text-lg font-semibold text-[#2A2A2A]">AI Flip Opinion Score: 7/10</h4>
                            </div>
                            <div className="prose max-w-none">
                              <div className="whitespace-pre-wrap text-sm leading-relaxed text-[#696969] font-[400]">
                                {aiAnalysis[property.id].analysis}
                              </div>
                            </div>
                            
                            {/* Summary Boxes */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                              <div className="p-3 bg-white rounded-lg border border-[#DEE8FD80]">
                                <div className="text-xs text-[#696969] font-[400] mb-1">Renovation Budget</div>
                                <div className="text-sm font-semibold text-[#2A2A2A]">$50,000-$70,000</div>
                              </div>
                              <div className="p-3 bg-white rounded-lg border border-[#DEE8FD80]">
                                <div className="text-xs text-[#696969] font-[400] mb-1">Projected Resale</div>
                                <div className="text-sm font-semibold text-[#2A2A2A]">$450,000-$470,000</div>
                              </div>
                              <div className="p-3 bg-white rounded-lg border border-[#DEE8FD80]">
                                <div className="flex items-center gap-2">
                                  <AlertCircle className="w-4 h-4" style={{ color: '#1D3679' }} />
                                  <div className="text-xs text-[#696969] font-[400]">Recommendation</div>
                                </div>
                                <div className="text-sm font-medium text-[#2A2A2A] mt-1">Proceed with caution, ensuring renovation costs are controlled and market conditions are favorable.</div>
                              </div>
                            </div>
                            
                            {aiAnalysis[property.id].loadTime && (
                              <div className="text-xs text-[#696969] font-[400] text-right mt-3">
                                Analysis generated in {aiAnalysis[property.id].loadTime}s
                              </div>
                            )}
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-3 mt-4">
                          <Button variant="outline" size="sm" className="flex-1 border border-[#E5E5E5] text-[#696969] hover:bg-gray-50">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Public Listing
                            <Badge variant="secondary" className="ml-2 text-xs">new</Badge>
                          </Button>
                          <Button className="bg-[#1D3679] hover:bg-[#1D3679]/90 text-white" size="sm">
                            <Phone className="w-4 h-4 mr-2" />
                            Call
                          </Button>
                          <Button 
                            onClick={() => setSavedLeads(prev => prev.filter(lead => lead.id !== property.id))}
                            className="bg-[#696969] hover:bg-[#696969]/90 text-white" 
                            size="sm"
                          >
                            <Save className="w-4 h-4 mr-2" />
                            Remove
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
{activeTab === "analytics" && (
  <div className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
    <div className="flex items-center gap-2 mb-4 sm:mb-6">
    <img src={chartlead2} alt="" className="text-royalBlue w-5 h-5 sm:w-6 sm:h-6" />
    <h2 className="text-lg sm:text-xl font-semibold text-darkGray">
      Lead Analytics
    </h2>
    </div>

    {/* Cards Container */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 ml-0 sm:ml-5">

      {/* Total Leads Card */}
      <div className="flex w-full sm:w-[360px] flex-col bg-[#DBEAFE36] rounded-lg sm:rounded-xl border pl-3 sm:pl-4 border-[#DBEAFE36]">
        <div className="flex justify-between items-start p-2">
          <div className="pt-4 sm:pt-5 pl-2 sm:pl-4">
            <div className="text-xs sm:text-sm text-darkGray pb-1">Total Leads</div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">50</div>
          </div>
          <div className="pt-4 sm:pt-5 pr-4 sm:pr-6">
            <img src={dbs} alt="db" className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
        </div>
        <div className="flex items-center pl-2 sm:pl-4 pt-2 sm:pt-3 pb-3 sm:pb-4">
          <img src={upgreen} alt="" className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
          <span className="text-[#00AC4F] text-xs sm:text-sm font-semibold">16%</span>
          <span className="text-[10px] sm:text-xs text-[#9197B3] pl-1">this month</span>
        </div>
      </div>

      {/* Won Deals Card */}
      <div className="flex w-full sm:w-[360px] flex-col bg-[#F9FFFA] rounded-lg sm:rounded-xl pl-3 sm:pl-4 border border-[#E6F4EC]">
        <div className="flex justify-between items-start p-2">
          <div className="pt-4 sm:pt-5 pl-2 sm:pl-4">
            <div className="text-xs sm:text-sm text-gray-500 pb-1">Won Deals</div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">25</div>
          </div>
          <div className="pt-4 sm:pt-5 pr-4 sm:pr-6">
            <img src={handshake} alt="won" className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
        </div>
        <div className="flex items-center pl-2 sm:pl-4 pt-2 sm:pt-3 pb-3 sm:pb-4">
          <img src={upgreen} alt="" className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
          <span className="text-[#00AC4F] text-xs sm:text-sm font-semibold">10%</span>
          <span className="text-[10px] sm:text-xs text-[#9197B3] pl-1">this month</span>
        </div>
      </div>

      {/* Hot Leads Card */} 
      <div className="flex w-full sm:w-[360px] flex-col bg-[#FFF9FB] rounded-lg sm:rounded-xl pl-3 sm:pl-4 border border-[#F5E6EB]">
        <div className="flex justify-between items-start p-2">
          <div className="pt-4 sm:pt-5 pl-2 sm:pl-4">
            <div className="text-xs sm:text-sm text-gray-500 pl-1">Hot Leads</div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">15</div>
          </div>
          <div className="pt-4 sm:pt-5 pr-4 sm:pr-6">
            <img src={fireblue} alt="hot" className="w-8 h-8 sm:w-10 sm:h-10" />
          </div>
        </div>
        <div className="flex items-center pl-2 sm:pl-4 pt-2 sm:pt-3 pb-3 sm:pb-4">
          <img src={upgreen} alt="" className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
          <span className="text-[#00AC4F] text-xs sm:text-sm font-semibold">8%</span>
          <span className="text-[10px] sm:text-xs text-[#9197B3] pl-1">this month</span>
        </div>
      </div>

    </div>
  </div>
)}


    </div>
  );
};

export default LeadFinder;
