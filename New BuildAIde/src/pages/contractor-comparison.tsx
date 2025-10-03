import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, CheckCircle, DollarSign, Clock, MapPin, Users } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { toast } from "@/hooks/use-toast";
import { ComparisonResult, Quote } from "@/interfaces/contractor-comparison";
import ProjectInfo from "@/components/contractor-comparison/project-info";
import Quotes from "@/components/contractor-comparison/quotes";
import CompareQuotes from "@/components/contractor-comparison/compare-quote";


export default function ContractorComparison() {
  const [quotes, setQuotes] = useState<Quote[]>([
    { id: 1, contractorName: '', amount: 0, projectDescription: '', estimatedDuration: 0, durationType: 'weeks' },
    { id: 2, contractorName: '', amount: 0, projectDescription: '', estimatedDuration: 0, durationType: 'weeks' }
  ]);
  const [zipCode, setZipCode] = useState('');
  const [projectType, setProjectType] = useState('');
  const [result, setResult] = useState<ComparisonResult | null>(null);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [loadTime, setLoadTime] = useState<number | null>(null);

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

  const handleCompare = () => {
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

    if (!projectType) {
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
      zipCode,
      projectType
    });
  };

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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 sm:mb-3 px-2">🧾 Contractor Quote Comparison</h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4">
          Compare multiple contractor quotes and get AI-powered recommendations to find the best value for your project.
        </p>
      </div>

      {/* Project Information */}
      <ProjectInfo projectType={projectType} zipCode={zipCode} setZipCode={setZipCode} setProjectType={setProjectType} />

      {/* Quotes */}
      <Quotes addQuote={addQuote} quotes={quotes} removeQuote={removeQuote} updateQuote={updateQuote} />

      {/* Compare Button */}
      <CompareQuotes compareQuotesMutation={compareQuotesMutation} handleCompare={handleCompare} />

      {/* Results */}
      {result && (
        <div id="comparison-results" className="space-y-6">
          <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-green-800">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-6 h-6" />
                  <span>Quote Comparison Results</span>
                </div>
                {loadTime && (
                  <Badge variant="secondary" className="bg-white">
                    <Clock className="w-3 h-3 mr-1" />
                    {loadTime}s
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white p-4 rounded-lg border">
                <h3 className="font-semibold text-gray-900 mb-2">AI Analysis Summary</h3>
                <div className="prose prose-sm max-w-none text-gray-700">
                  {result.analysis.split('\n').map((paragraph, index) => (
                    paragraph.trim() && <p key={index} className="mb-2">{paragraph}</p>
                  ))}
                </div>
              </div>

              {result.recommendedQuote && (
                <div className="bg-green-100 border border-green-200 p-4 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2" />
                    Recommended Choice
                  </h3>
                  <p className="text-green-700">
                    Quote #{result.recommendedQuote} appears to be the best value based on market pricing and project scope.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Individual Quote Insights */}
          <div className="grid gap-4">
            {result.quoteInsights.map((insight, index) => (
              <Card key={insight.quoteId} className={`border-2 ${getRatingColor(insight.rating)}`}>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getRatingIcon(insight.rating)}
                      <span>Quote #{insight.quoteId}</span>
                      <Badge variant="outline" className="capitalize">
                        {insight.rating}
                      </Badge>
                    </div>
                    {insight.quoteId === result.recommendedQuote && (
                      <Badge className="bg-green-600">Recommended</Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {insight.notes.map((note, noteIndex) => (
                      <li key={noteIndex} className="flex items-start space-x-2">
                        <span className="text-gray-500 mt-1">•</span>
                        <span className="text-gray-700">{note}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Market Insights */}
          {result.marketInsights && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5" />
                  <span>Market Insights</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none text-gray-700">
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
  );
}