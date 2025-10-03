import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { apiRequest } from "@/lib/queryClient";
import {

  RefreshCw,
  Calendar,
  Info,
} from "lucide-react";
import { SwipeableTabs } from "@/components/swipeable-tabs";
import { useToast } from "@/hooks/use-toast";
import MaterialPricing from "@/components/material-pricing-card";
import { categories } from "@/mock-data";
import PriceAlert from "@/components/price-alert";
import { MarketInsight, MaterialPrice, MaterialSearchResult } from "@/interfaces/material";
import MaterialSearch from "@/components/material-search";
import SearchResult from "@/components/search-result";
import PricingCardSkeleton from "@/components/pricing-card-skeleton";
import MarketInsights from "@/components/market-insights";
import CategoryFilter from "@/components/category-filter";

export default function MaterialPrices() {


  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [searchQuery, setSearchQuery] = useState("");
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
  const { toast } = useToast();



  const { data: materialPrices = [], isLoading: pricesLoading, refetch: refetchPrices } = useQuery<MaterialPrice[]>({
    queryKey: ['material-prices', selectedCategory],
    queryFn: async () => {
      const response = await apiRequest('GET', `/api/material-prices?category=${selectedCategory}`,);

      if (!response.ok) {
        throw new Error('Failed to fetch material prices');
      }
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  // Debug logging to see what data we're getting
  console.log('Material prices data:', materialPrices);
  console.log('Prices loading:', pricesLoading);
  console.log('Selected category:', selectedCategory);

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
      setSearchResults(data);
    },
    onError: (error) => {
      console.log("🚀 ~ MaterialPrices ~ error:", error);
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


  // Filter materials based on search query and category

  const { data: marketInsights, isLoading: insightsLoading, refetch: refetchInsights } = useQuery<MarketInsight>({
    queryKey: ['/api/material-insights'],
    queryFn: async () => {
      try {
        const response = await apiRequest('GET', '/api/material-insights');
        if (!response.ok) throw new Error('Failed to get material insights');

        const resp = await response.json();
        return resp;

      } catch (error: any) {
        console.log("🚀 ~ queryFn: ~ error:", error);
        toast({
          title: "Error",
          description: error?.message || "Failed to get material insights. Please try again.",
          variant: "destructive",
        });
      }
    }
  });




  const handleRefreshData = async () => {
    setLastRefresh(new Date());
    await Promise.all([refetchPrices(), refetchInsights()]);
  };

  // Filter materials based on search query and category
  const filteredMaterials = materialPrices.filter((material) => {
    const matchesSearch = material.name.toLowerCase().includes(searchQuery.toLowerCase());

    // More flexible category matching
    let matchesCategory = selectedCategory === "all";
    if (!matchesCategory) {
      const materialCat = material.category.toLowerCase();
      switch (selectedCategory) {
        case "framing":
          matchesCategory = materialCat === "framing";
          break;
        case "roofing":
          matchesCategory = materialCat === "roofing";
          break;
        case "plumbing":
          matchesCategory = materialCat === "plumbing";
          break;
        case "electrical":
          matchesCategory = materialCat === "electrical";
          break;
        case "interior-finishes":
          matchesCategory = materialCat === "drywall" || materialCat === "insulation" || materialCat === "paint";
          break;
        case "concrete-masonry":
          matchesCategory = materialCat === "concrete" || materialCat === "masonry";
          break;
        default:
          matchesCategory = materialCat === selectedCategory;
      }
    }

    return matchesSearch && matchesCategory;
  });

  if (pricesLoading) {
    return <PricingCardSkeleton />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 sm:mb-3 px-2">🔨 Material Price Center</h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4">
          Access current market prices for construction materials with regional variations and supplier recommendations.
        </p>
      </div>

      {/* GPT Material Search Section */}
      <MaterialSearch
        handleMaterialSearch={handleMaterialSearch}
        materialSearchQuery={materialSearchQuery}
        setMaterialSearchQuery={setMaterialSearchQuery}
        materialLocation={materialLocation}
        materialSearchMutation={materialSearchMutation}
        setMaterialLocation={setMaterialLocation}
      />

      {/* Search Results */}
      {searchResults && (
        <SearchResult
          searchResults={searchResults}
          setSelectedPrice={setSelectedPrice}
          selectedPrice={selectedPrice}
          setMarkupPercentage={setMarkupPercentage}
          markupPercentage={markupPercentage}

        />
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="text-sm text-slate-500 flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            Last updated: {lastRefresh.toLocaleTimeString()}
          </div>
          <Button
            onClick={handleRefreshData}
            variant="outline"
            size="sm"
            disabled={pricesLoading || insightsLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${(pricesLoading || insightsLoading) ? 'animate-spin' : ''}`} />
            Refresh Data
          </Button>
        </div>
      </div>

      {/* Category Filter */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
        filteredMaterials={filteredMaterials}

      />

      {/* Market Insights */}
      {marketInsights && (
        <MarketInsights marketInsights={marketInsights} />
      )}

      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        {/* Make tabs horizontally scrollable */}
        <SwipeableTabs
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />

        {/* Tab content */}
        <TabsContent value={selectedCategory} className="mt-6">
          {filteredMaterials.length === 0 ? (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                No pricing data available for this category. Material prices are updated daily at 12:01 AM.
              </AlertDescription>
            </Alert>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMaterials.map((material) => (
                <MaterialPricing material={material} categories={categories} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>


      <PriceAlert />

    </div>
  );
}