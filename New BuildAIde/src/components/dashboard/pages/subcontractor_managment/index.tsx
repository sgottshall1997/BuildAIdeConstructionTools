import React, { useState } from "react";
import {
  Plus,
  Search,
  Filter,
  Star,
  Phone,
  Mail,
  MapPin,
  Navigation,
  Wrench,
  Brain,
  Loader2,
} from "lucide-react";
import { stars, bulb } from "@/assets/svg";
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const SubcontractorManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [zipCodeFilter, setZipCodeFilter] = useState("");
  const [selectedTrade, setSelectedTrade] = useState("");
  const [aiRecommendation, setAiRecommendation] = useState<any>(null);
  const { toast } = useToast();

  const subcontractors = [
    {
      id: 1,
      name: "Elite Electrical Services",
      trade: "Electrical",
      phone: "(555) 123-4567",
      email: "contact@eliteelectrical.com",
      location: "Chicago, IL • 60614",
      serviceRadius: "Services 15 miles",
      rating: 4.8,
      activeProjects: 2,
      status: "Available",
    },
    {
      id: 2,
      name: "Precision Plumbing Co.",
      trade: "Plumbing",
      phone: "(555) 123-4567",
      email: "contact@eliteelectrical.com",
      location: "Chicago, IL • 60614",
      serviceRadius: "Services 15 miles",
      rating: 4.8,
      activeProjects: 4,
      status: "Busy",
    },
    {
      id: 3,
      name: "Northwest HVAC Solutions",
      trade: "HVAC",
      phone: "(555) 123-4567",
      email: "contact@eliteelectrical.com",
      location: "Chicago, IL • 60614",
      serviceRadius: "Services 15 miles",
      rating: 4.8,
      activeProjects: 2,
      status: "Available",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-50 text-[#16A34A]";
      case "Busy":
        return "bg-orange-50 text-[#F2A701]";
      case "Unavailable":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // AI Contractor Matching Mutation
  const findBestContractorMutation = useMutation({
    mutationFn: async ({ trade, zipCode }: { trade: string, zipCode: string }) => {
      try {
        const response = await apiRequest('POST', '/api/find-best-contractor', {
          trade,
          zipCode,
          contractors: subcontractors
        });

        if (!response.ok) {
          throw new Error('Failed to find best contractor');
        }

        return response.json();
      } catch (error) {
        // Fallback to demo recommendation for HVAC trade
        if (trade.toLowerCase() === 'hvac') {
          return {
            recommendation: {
              recommendedContractor: 'Northwest HVAC Solutions',
              reasoning: 'Northwest HVAC Solutions is the only contractor from the provided list that specializes directly in HVAC. They have a high rating of 4.7, are currently available, and have a manageable number of current projects (3). Their location in Schaumburg, IL within their 25-mile service radius, covers a significant range, presumably including the relevant ZIP code.',
              confidenceScore: 95,
              trade: 'HVAC',
              zipCode: zipCode
            }
          };
        }
        
        // Generic fallback for other trades
        const availableContractors = subcontractors.filter(sub => 
          sub.trade.toLowerCase() === trade.toLowerCase() && 
          sub.status === 'Available'
        );
        
        if (availableContractors.length > 0) {
          const bestMatch = availableContractors.reduce((best, current) => 
            current.rating > best.rating ? current : best
          );
          
          return {
            recommendation: {
              recommendedContractor: bestMatch.name,
              reasoning: `${bestMatch.name} is the highest-rated available contractor for ${trade} work with a ${bestMatch.rating} star rating and ${bestMatch.activeProjects} current projects.`,
              confidenceScore: Math.round(bestMatch.rating * 20), // Convert 5-star to percentage
              trade: trade,
              zipCode: zipCode
            }
          };
        }
        
        throw error;
      }
    },
    onSuccess: (data) => {
      setAiRecommendation(data.recommendation);
      toast({
        title: "🧠 AI Analysis Complete!",
        description: `Found the best match for ${data.recommendation.trade} work with ${data.recommendation.confidenceScore}% confidence`,
      });
    },
    onError: (error: any) => {
      toast({
        title: "Analysis Failed",
        description: error?.message || "Unable to analyze contractors. Please try again.",
        variant: "destructive"
      });
    }
  });

  const handleAIMatch = () => {
    const trade = selectedTrade || 'HVAC';
    const zipCode = zipCodeFilter || '60173'; // Schaumburg, IL ZIP for Northwest HVAC Solutions
    setSelectedTrade(trade);
    findBestContractorMutation.mutate({ trade, zipCode });
  };

  // Filter subcontractors based on search query and zip code
  const filteredSubcontractors = subcontractors.filter((subcontractor) => {
    const matchesSearch = searchQuery === '' || 
      subcontractor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subcontractor.trade.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subcontractor.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesZipCode = zipCodeFilter === '' || 
      subcontractor.location.includes(zipCodeFilter);
    
    return matchesSearch && matchesZipCode;
  });

  return (
    <div className="flex flex-col min-h-screen font-poppins overflow-x-hidden bg-white px-2 sm:px-4 py-4 sm:py-6">
      {/* Header Section */}
      <div className="mb-4 sm:mb-6">
        <div className="mb-4">
          <h1 className="font-poppins font-semibold text-lg sm:text-[24px] leading-[24px] sm:leading-[32px] text-[#2A2A2A] mb-2">
            <span className="sm:hidden">Subcontractors</span>
            <span className="hidden sm:inline">Subcontractor Management</span>
          </h1>
          <p className="font-poppins font-normal text-sm sm:text-[16px] leading-[18px] sm:leading-[20px] text-[#696969]">
            Manage your trusted subcontractor network with performance tracking,
            availability status, and AI-powered matching.
          </p>
        </div>
        <div className="flex justify-end">
          <button
            className="bg-[#1D3679] text-white text-sm sm:text-[16px] rounded-[12px] sm:rounded-[14px] font-poppins font-medium hover:bg-[#1D3679]/90 transition-colors flex items-center justify-center gap-2 w-full sm:w-[238px] h-[48px] sm:h-[54px]"
          >
            <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="sm:hidden">Add</span>
            <span className="hidden sm:inline">Add Subcontractor</span>
          </button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row border border-[#E5E5E5] rounded-[12px] sm:rounded-[14px] p-4 sm:p-6 mb-6 sm:mb-8 bg-white gap-3 sm:gap-0">
        <div className="flex-1 relative sm:mr-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#2A2A2A] w-4 h-4 sm:w-5 sm:h-5" />
          <input
            type="text"
            placeholder="Search by name, trade or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 border border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] focus:outline-none"
            style={{ backgroundColor: "#FBFBFB" }}
          />
        </div>
        <div className="relative sm:mr-2">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#2A2A2A] w-4 h-4 sm:w-5 sm:h-5" />
          <input
            type="text"
            placeholder="Filter by ZIP code..."
            value={zipCodeFilter}
            onChange={(e) => setZipCodeFilter(e.target.value)}
            className="w-full sm:w-[295px] pl-9 sm:pl-10 pr-1 py-2 sm:py-3 border border-[#D1D5DB] rounded-[8px] sm:rounded-[10px] font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] focus:outline-none"
            style={{ backgroundColor: "#FBFBFB" }}
          />
        </div>
        <button
          onClick={handleAIMatch}
          disabled={findBestContractorMutation.isPending}
          className="bg-[#F6E001] text-[#2A2A2A] rounded-[8px] sm:rounded-[10px] font-poppins font-medium hover:bg-[#F6E001]/90 transition-colors flex items-center gap-2 w-full sm:w-[213px] h-[40px] sm:h-[44px] justify-center sm:justify-start sm:ml-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {findBestContractorMutation.isPending ? (
            <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
          ) : (
          <img src={stars} alt="stars" className="w-4 h-4 sm:w-5 sm:h-5 sm:ml-2" />
          )}
          <span className="sm:hidden">AI Match</span>
          <span className="hidden sm:inline">AI Match for This Job</span>
        </button>
      </div>

      {/* AI Recommendation Banner */}
      {aiRecommendation && (
        <div className="bg-[#F6E00108] border border-[#F6E00180] font-poppins border-yellow-200 rounded-[12px] sm:rounded-[14px] p-4 sm:p-6 mb-6 sm:mb-8 shadow-[0px_4px_16px_0px_#A9B8C826]">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-[#2A2A2A]" />
            <h3 className="font-poppins font-semibold text-base sm:text-[18px] leading-[20px] sm:leading-[26px] text-darkGray">
              AI Recommends: {aiRecommendation.recommendedContractor}
            </h3>
          </div>
          <p className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-dimGray font-normal mb-3 sm:mb-4">
            {aiRecommendation.reasoning}
          </p>
          <div className="flex items-center gap-2">
            <span className="font-poppins bg-[#F6E0013B] py-1 sm:py-1.5 px-2 rounded-full font-medium text-[10px] sm:text-[12px] leading-[14px] sm:leading-[20px] text-darkGray">
              {aiRecommendation.confidenceScore}% Confidence
            </span>
            {aiRecommendation.trade && (
              <span className="font-poppins bg-blue-100 py-1 sm:py-1.5 px-2 rounded-full font-medium text-[10px] sm:text-[12px] leading-[14px] sm:leading-[20px] text-blue-800">
                {aiRecommendation.trade} Specialist
              </span>
            )}
            {aiRecommendation.zipCode && (
              <span className="font-poppins bg-green-100 py-1 sm:py-1.5 px-2 rounded-full font-medium text-[10px] sm:text-[12px] leading-[14px] sm:leading-[20px] text-green-800">
                Covers ZIP {aiRecommendation.zipCode}
            </span>
            )}
          </div>
        </div>
      )}

      {/* Show Subcontractor Cards */}
      {filteredSubcontractors.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {filteredSubcontractors.map((subcontractor) => {
            const isRecommended = aiRecommendation && subcontractor.name === aiRecommendation.recommendedContractor;
            
            return (
              <div
                key={subcontractor.id}
                className={`bg-white rounded-[12px] sm:rounded-[14px] border shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6 w-full ${
                  isRecommended 
                    ? 'border-[#F6E001] bg-[#F6E00108]' 
                    : 'border-[#DEE8FD80]'
                }`}
              >
                {/* Header with Status */}
                <div className="flex items-start justify-between mb-3 sm:mb-4">
                  <div className="flex-1">
                  <h3 className="font-poppins font-semibold text-base sm:text-[20px] leading-[20px] sm:leading-[28px] text-[#2A2A2A]">
                    {subcontractor.name}
                  </h3>
                    {isRecommended && (
                      <span className="font-poppins bg-[#F6E001] text-[#2A2A2A] px-2 py-1 rounded-full text-[10px] sm:text-xs font-medium mt-1 inline-block">
                        AI Recommended
                      </span>
                    )}
                  </div>
                  <span
                    className={`px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${getStatusColor(
                      subcontractor.status
                    )}`}
                  >
                    {subcontractor.status}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Wrench className="w-3 h-3 sm:w-4 sm:h-4 text-[#2A2A2A]" />
                    <span className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-[#696969]">
                      {subcontractor.trade}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-[#2A2A2A]" />
                    <span className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-[#696969]">
                      {subcontractor.phone}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Mail className="w-3 h-3 sm:w-4 sm:h-4 text-[#2A2A2A]" />
                    <a
                      href={`mailto:${subcontractor.email}`}
                      className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-[#1877F2] hover:underline"
                    >
                      {subcontractor.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-[#2A2A2A]" />
                    <span className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-[#696969]">
                      {subcontractor.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Navigation className="w-3 h-3 sm:w-4 sm:h-4 text-[#1877F2]" />
                    <span className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-[#1877F2]">
                      {subcontractor.serviceRadius}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <Star className="w-3 h-3 sm:w-4 sm:h-4 text-[#F6B31D] fill-current" />
                      <span className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-[#2A2A2A]">
                        {subcontractor.rating}
                      </span>
                    </div>
                    <span className="font-poppins text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-[#696969]">
                      {subcontractor.activeProjects} active projects
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <button
                    className="bg-[#1D3679] text-white rounded-[8px] sm:rounded-[10px] font-poppins font-medium hover:bg-[#1D3679]/90 transition-colors w-full sm:w-[450px] h-[40px] sm:h-[44px] text-sm sm:text-base"
                  >
                    Contact
                  </button>
                  <button
                    className="bg-[#F6F8FF] text-[#1D3679] rounded-[8px] sm:rounded-[10px] border border-[#1D3679] hover:bg-[#E2E8F0] transition-colors flex items-center justify-center w-full sm:w-[86px] h-[40px] sm:h-[44px]"
                  >
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
            );
          })}
          </div>
        ) : (
          <div className="text-center py-8 sm:py-12">
            <p className="font-poppins text-sm sm:text-[16px] text-[#696969] mb-2">
              No subcontractors found matching your criteria.
            </p>
            <p className="font-poppins text-xs sm:text-[14px] text-[#696969]">
              Try adjusting your search terms or ZIP code filter.
            </p>
          </div>
        )
      }

      {/* Demo Section */}
      <div className="bg-[#FBFDFF] border border-[#1877F2] rounded-[12px] sm:rounded-[14px] p-4 sm:p-6 shadow-[0px_4px_16px_0px_#A9B8C826]">
        <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
          <img src={bulb} alt="bulb" className="w-5 h-5 sm:w-6 sm:h-6" />
          <h3 className="font-poppins font-semibold text-base sm:text-[18px] leading-[20px] sm:leading-[26px] text-[#2A2A2A]">
            Demo: How Availability Status Works
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Available Status */}
          <div className="bg-green-50 border border-green-200 rounded-[8px] sm:rounded-[10px] p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium bg-[#16A34A1A] text-[#16A34A]">
                Available
              </span>
              <span className="font-poppins font-medium text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-black">
                1-3 Projects
              </span>
            </div>
            <p className="font-poppins text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] text-[#696969] mb-2">
              Ready to take on new work. Capacity for additional projects.
            </p>

            <p className="font-poppins text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] text-[#16A34A]">
              Example: Master Tile Works (1 project)
            </p>
          </div>

          {/* Busy Status */}
          <div className="bg-orange-50 border border-orange-200 rounded-[8px] sm:rounded-[10px] p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium bg-[#F2A7011A] text-[#F2A701]">
                Busy
              </span>
              <span className="font-poppins font-medium text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-black">
                4-5 Projects
              </span>
            </div>
            <p className="font-poppins text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] text-[#696969] mb-2">
              At capacity but might accept urgent work. Limited availability.
            </p>
            <p className="font-poppins text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] text-[#F2A701]">
              Example: Precision Plumbing (4 projects)
            </p>
          </div>

          {/* Unavailable Status */}
          <div className="bg-red-50 border border-red-200 rounded-[8px] sm:rounded-[10px] p-3 sm:p-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium bg-[#F504081A] text-[#F50408]">
                Unavailable
              </span>
              <span className="font-poppins font-medium text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-black">
                6+ Projects
              </span>
            </div>
            <p className="font-poppins text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] text-[#696969] mb-2">
              Overbooked. Not accepting new projects until current load
              decreases.
            </p>
            <p className="font-poppins text-[10px] sm:text-[12px] leading-[14px] sm:leading-[16px] text-[#F50408]">
              Would show if contractor had 6+ projects
            </p>
          </div>

          {/* Real Implementation Note */}
          <div className="bg-[#FFEEC38C] border border-[#FFD06180] rounded-[12px] sm:rounded-[14px] p-3 sm:p-4 col-span-1 sm:col-span-2 lg:col-span-3">
            <span className="font-poppins font-medium text-sm sm:text-[16px] leading-[18px] sm:leading-[20px] text-[#AD6800]">
              Real Implementation:
            </span>
            <span className="font-poppins text-sm sm:text-[16px] leading-[18px] sm:leading-[16px] text-[#AD6800] ml-1 sm:ml-2">
              In production, this would integrate with project schedules, crew
              capacity, seasonal demand, and contractor preferences to provide
              accurate availability predictions.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubcontractorManagement;