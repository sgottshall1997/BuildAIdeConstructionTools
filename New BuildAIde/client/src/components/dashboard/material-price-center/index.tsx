import React, { useState } from "react";
import { RefreshCw, Filter } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { MaterialCard } from "@/components/materialcard";
import { bluesearch, footeralert } from "@/assets/svg";
import { TroyKnoxResult } from "@/components/materialsearchresult";
import SearchResult from "@/components/search-result";
import { apiRequest } from "@/lib/queryClient";
import { MaterialSearchResult, MaterialPrice } from "@/interfaces/material";
import { categories } from "@/mock-data";

const MaterialPriceCenter = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResult, setSearchResult] = useState<any>(null);
  const [materialSearchQuery, setMaterialSearchQuery] = useState("");
  const [materialLocation, setMaterialLocation] = useState("");
  const [searchResults, setSearchResults] = useState<MaterialSearchResult | null>(null);
  const [aiDialog, setAiDialog] = useState<{ open: boolean, material: MaterialPrice | null, response: string }>({
    open: false,
    material: null,
    response: ""
  });
  const [markupPercentage, setMarkupPercentage] = useState("");
  const [selectedPrice, setSelectedPrice] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const { toast } = useToast();

  // Material prices query
  const { data: materialPrices = [], isLoading: pricesLoading, refetch: refetchPrices } = useQuery<MaterialPrice[]>({
    queryKey: ['material-prices', selectedCategory],
    queryFn: async () => {
      const response = await apiRequest('GET', `/api/material-prices?category=${selectedCategory}`);
      if (!response.ok) {
        throw new Error('Failed to fetch material prices');
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Material search mutation
  const materialSearchMutation = useMutation({
    mutationFn: async ({ materialName, location }: { materialName: string; location: string }) => {
      const response = await apiRequest('POST', '/api/material-search', {
        materialName,
        location
      });
      return await response.json();
    },
    onSuccess: (data) => {
      console.log("Search results received:", data);
      setSearchResults(data);
    },
    onError: (error) => {
      console.log("🚀 ~ MaterialPriceCenter ~ error:", error);
      toast({
        title: "Error",
        description: error?.message || "Failed to search material. Please try again.",
        variant: "destructive",
      });
    }
  });

  const handleMaterialSearch = () => {
    if (!materialSearchQuery.trim()) return;
    materialSearchMutation.mutate({
      materialName: materialSearchQuery,
      location: materialLocation || "United States"
    });
  };

  // AI suggestion mutation
  const askAIMutation = useMutation({
    mutationFn: async (material: MaterialPrice) => {
      const response = await apiRequest('POST', '/api/material-ai-advice', {
        materialName: material.name,
        category: material.category,
        currentPrice: material.currentPrice,
        trend: material.trend,
        changePercent: material.changePercent
      });
      return await response.json();
    },
    onSuccess: (data, material) => {
      setAiDialog({
        open: true,
        material,
        response: data.advice
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate material AI advice. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Refresh functionality
  const handleRefreshData = async () => {
    setLastRefresh(new Date());
    await refetchPrices();
    toast({
      title: "Data Refreshed",
      description: "Material prices have been updated successfully.",
    });
  };

  // Filter materials based on selected category
  const filteredMaterials = materialPrices.filter(material => {
    if (selectedCategory === "all") return true;
    return material.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  // Sample material data (can come from API)
  const materials = [
    {
      name: "Lumber 2x4x8",
      category: "Framing & Structure",
      price: "$9.21",
      unit: "per board",
      trend: "down",
      source: "",
      updated: new Date().toLocaleDateString(),
    },
    {
      name: "Plywood 4x8 1/2\"",
      category: "Framing & Structure",
      price: "$50.14",
      unit: "per sheet",
      trend: "up",
      source: "",
      updated: new Date().toLocaleDateString(),
    },
    {
      name: "Lumber 2x4x8",
      category: "Framing & Structure",
      price: "$9.21",
      unit: "per board",
      trend: "down",
      source: "",
      updated: new Date().toLocaleDateString(),
    },
    {
      name: "Plywood 4x8 1/2\"",
      category: "Framing & Structure",
      price: "$50.14",
      unit: "per sheet",
      trend: "up",
      source: "",
      updated: new Date().toLocaleDateString(),
    },
    {
      name: "Lumber 2x4x8",
      category: "Framing & Structure",
      price: "$9.21",
      unit: "per board",
      trend: "down",
      source: "",
      updated: new Date().toLocaleDateString(),
    },
    {
      name: "Plywood 4x8 1/2\"",
      category: "Framing & Structure",
      price: "$50.14",
      unit: "per sheet",
      trend: "up",
      source: "",
      updated: new Date().toLocaleDateString(),
    },
  ];

  return (
    <div className="px-2 sm:px-4 min-h-screen font-poppins">
      {/* Header */}
      <div className="mb-4 sm:mb-6">
        <h1 className="font-poppins font-semibold text-darkGray text-lg sm:text-[24px] leading-[28px] sm:leading-[32px] align-middle tracking-[0%]">
          <span className="sm:hidden">Material Prices</span>
          <span className="hidden sm:inline">Material Price Center</span>
        </h1>
        <p className="font-normal pt-1 text-sm sm:text-[16px] leading-[20px] sm:leading-[24px] tracking-[0]">
          Access current market prices for construction materials with regional
          variations and supplier recommendations.
        </p>
      </div>

      {/* Search Section */}
      <div className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6 bg-white">
        {/* Title */}
        <div className="flex items-center gap-2 mb-2">
          <img src={bluesearch} alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
          <h2 className="text-base sm:text-lg text-darkGray font-semibold">
            AI Material Search
          </h2>
        </div>

        {/* Subtitle */}
        <p className="font-normal text-sm sm:text-[15px] text-gray-600 mb-4 sm:mb-5 leading-[20px] sm:leading-[22px]">
          Search for any construction material to get current pricing,
          suppliers, and market insights
        </p>

        {/* Inputs */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4">
          {/* Material Name (75%) */}
          <div className="flex flex-col sm:w-[70%] w-full">
            <label
              htmlFor="material-name"
              className="text-darkGray text-sm sm:text-[15px] font-medium mb-1"
            >
              Material Name
            </label>
            <input
              type="text"
              id="material-name"
              value={materialSearchQuery}
              onChange={(e) => setMaterialSearchQuery(e.target.value)}
              placeholder="e.g. wood siding, Trex decking..."
              className="border bg-[#FBFBFB] rounded-lg px-3 h-[40px] sm:h-[44px] text-sm w-full"
            />
          </div>

          {/* Location (25%) */}
          <div className="flex flex-col sm:w-[30%] w-full">
            <label
              htmlFor="location"
              className="text-darkGray text-sm sm:text-[15px] font-medium mb-1"
            >
              Location (Optional)
            </label>
            <input
              type="text"
              id="location"
              value={materialLocation}
              onChange={(e) => setMaterialLocation(e.target.value)}
              placeholder="e.g. Maryland"
              className="border bg-[#FBFBFB] rounded-lg px-3 h-[40px] sm:h-[44px] text-sm w-full"
            />
          </div>
        </div>
        <button
          onClick={handleMaterialSearch}
          disabled={!materialSearchQuery.trim() || materialSearchMutation.isPending}
          className="bg-royalBlue text-white px-4 sm:px-5 py-2 sm:py-2.5 mt-3 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
        >
          {materialSearchMutation.isPending ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline-block"></div>
              Searching...
            </>
          ) : (
            "Search Material Pricing"
          )}
        </button>
      </div>
      
      {/* Search Results */}
      {searchResults && (
        <div className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6 bg-white mb-6 sm:mb-8 mt-6 sm:mt-8">
          {/* Title */}
          <div className="flex items-center gap-2 mb-2">
            <img src={bluesearch} alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
            <h2 className="text-base sm:text-lg text-darkGray font-semibold">
              Search Results: {searchResults.materialName}
            </h2>
          </div>

          {/* Subtitle */}
          <p className="font-normal text-sm sm:text-[15px] text-gray-600 mb-4 sm:mb-5 leading-[20px] sm:leading-[22px]">
            Current pricing, specifications, and market insights for {searchResults.materialName}
          </p>

          {/* Price Range Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="text-center p-3 sm:p-4 bg-[#FBFBFB] rounded-lg border border-[#E5E5E5]">
              <div className="text-xs sm:text-sm text-gray-500 mb-1">Low Price</div>
              <div className="text-xl sm:text-2xl font-bold text-green-600">
                ${searchResults.priceRange.low}
              </div>
              <div className="text-xs text-gray-500">per {searchResults.priceRange.unit}</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-[#FBFBFB] rounded-lg border border-[#E5E5E5]">
              <div className="text-xs sm:text-sm text-gray-500 mb-1">Average Price</div>
              <div className="text-xl sm:text-2xl font-bold text-blue-600">
                ${searchResults.priceRange.average}
              </div>
              <div className="text-xs text-gray-500">per {searchResults.priceRange.unit}</div>
            </div>
            <div className="text-center p-3 sm:p-4 bg-[#FBFBFB] rounded-lg border border-[#E5E5E5]">
              <div className="text-xs sm:text-sm text-gray-500 mb-1">High Price</div>
              <div className="text-xl sm:text-2xl font-bold text-red-600">
                ${searchResults.priceRange.high}
              </div>
              <div className="text-xs text-gray-500">per {searchResults.priceRange.unit}</div>
            </div>
          </div>

          {/* Specifications */}
          <div className="mb-4 sm:mb-6">
            <h3 className="text-darkGray text-sm sm:text-[15px] font-medium mb-2">Specifications</h3>
            <div className="bg-[#FBFBFB] rounded-lg p-3 sm:p-4 border border-[#E5E5E5]">
              <p className="text-gray-700 text-xs sm:text-sm leading-[18px] sm:leading-[22px]">{searchResults.specifications}</p>
            </div>
          </div>

          {/* Suppliers */}
          <div className="mb-4 sm:mb-6">
            <h3 className="text-darkGray text-sm sm:text-[15px] font-medium mb-2">Where to Buy</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {searchResults.suppliers.map((supplier: string, index: number) => (
                <div key={index} className="bg-[#FBFBFB] rounded-lg p-3 border border-[#E5E5E5] text-xs sm:text-sm text-gray-700">
                  {supplier}
                </div>
              ))}
            </div>
          </div>

          {/* Installation Cost */}
          {searchResults.installationCost.pricePerUnit > 0 && (
            <div className="mb-4 sm:mb-6">
              <h3 className="text-darkGray text-sm sm:text-[15px] font-medium mb-2">Installation Cost</h3>
              <div className="bg-[#FBFBFB] rounded-lg p-3 sm:p-4 border border-[#E5E5E5]">
                <div className="text-base sm:text-lg font-semibold text-blue-600 mb-1">
                  ${searchResults.installationCost.pricePerUnit} per {searchResults.installationCost.unit}
                </div>
                <p className="text-xs sm:text-sm text-gray-600">{searchResults.installationCost.notes}</p>
              </div>
            </div>
          )}

          {/* Market Trends */}
          <div className="mb-4 sm:mb-6">
            <h3 className="text-darkGray text-sm sm:text-[15px] font-medium mb-2">Market Trends</h3>
            <div className="bg-[#FBFBFB] rounded-lg p-3 sm:p-4 border border-[#E5E5E5]">
              <p className="text-gray-700 text-xs sm:text-sm leading-[18px] sm:leading-[22px]">{searchResults.marketTrends}</p>
            </div>
          </div>

          {/* Alternatives */}
          {searchResults.alternatives.length > 0 && (
            <div className="mb-4 sm:mb-6">
              <h3 className="text-darkGray text-sm sm:text-[15px] font-medium mb-2">Alternative Options</h3>
              <div className="space-y-3">
                {searchResults.alternatives.map((alt: any, index: number) => (
                  <div key={index} className="bg-[#FBFBFB] rounded-lg p-3 sm:p-4 border border-[#E5E5E5]">
                    <div className="font-medium text-darkGray mb-1 text-sm sm:text-base">{alt.name}</div>
                    <div className="text-xs sm:text-sm text-blue-600 mb-1">{alt.priceRange}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{alt.notes}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Last Updated */}
          <div className="text-xs text-gray-500 text-center pt-3 sm:pt-4 border-t border-[#E5E5E5]">
            Last updated: {new Date(searchResults.lastUpdated).toLocaleString()}
          </div>
        </div>
      )}
      
      {/* Legacy Troy Knox Result (keeping for backward compatibility) */}
      {searchResult && <TroyKnoxResult result={searchResult} />}

      {/* Filter + Refresh */}
      <div className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-5 bg-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 mt-6 sm:mt-9 mb-6 sm:mb-7">
        {/* Left Section */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-600" />
            <label className="text-xs sm:text-sm font-semibold text-gray-700">
              Filter by Category:
            </label>
          </div>
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border rounded-lg w-full sm:w-[345px] h-[40px] sm:h-[44px] border-[#E5E5E5] outline-none px-3 py-2 text-sm"
          >
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <span className="text-xs sm:text-sm text-gray-600">
            Showing {materials.length} materials
          </span>
        </div>

        {/* Right Section - Horizontally aligned */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 font-poppins w-full sm:w-auto">
          <button 
            onClick={handleRefreshData}
            disabled={pricesLoading}
            className="flex items-center gap-2 border border-[#E5E5E5] rounded-lg px-3 sm:px-4 bg-[#FBFBFB] py-2 text-xs sm:text-sm font-medium text-darkGray hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed h-[40px] sm:h-[44px] w-full sm:w-auto"
          >
            <RefreshCw size={16} className={pricesLoading ? "animate-spin" : ""} /> 
            {pricesLoading ? "Refreshing..." : "Refresh Data"}
          </button>
          <span className="text-xs sm:text-sm text-dimGray">
            Last updated: {lastRefresh.toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        {materials.map((item, idx) => (
          <MaterialCard key={idx} {...item} />
        ))}
      </div>

      {/* Footer Note */}
      <div className="font-poppins pl-2 gap-2 mb-[40px] sm:mb-[60px] text-[#AD6800] bg-[#FFEEC38C] flex items-start justify-start border-[1px] border-[#FFD06180] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826] min-h-[60px] sm:h-[68px] text-yellow-700 text-sm sm:text-[16px] text-start p-3 sm:p-2 mt-6 sm:mt-8">
        <img src={footeralert} alt="" className="pt-0.5 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
        <p className="flex justify-center items-center italic text-xs sm:text-sm leading-[18px] sm:leading-[22px]">
          Material prices are automatically updated daily at 12:01 AM from
          multiple sources including FRED API, retail pricing, and industry
          indices. Significant price changes (greater than 5%) are highlighted
          for immediate attention.
        </p>
      </div>
    </div>
  );
};

export default MaterialPriceCenter;
