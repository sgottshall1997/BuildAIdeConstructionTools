import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { DemoTourOverlay } from "@/components/demo-tour-overlay";
import { DemoModeIndicator } from "@/components/demo-mode-indicator";
import { demoTools } from "@/mock-data";
import Header from "@/components/enhance-demo/header";
import DemoFeatures from "@/components/enhance-demo/demo-feature";
import ToolCard from "@/components/enhance-demo/tool-card";


export default function EnhancedDemo() {
  const [selectedView, setSelectedView] = useState<'homeowner' | 'professional'>('homeowner');
  const [highlightedTool, setHighlightedTool] = useState<string | null>(null);
  const [showTooltips, setShowTooltips] = useState(true);
  const [feedbackTool, setFeedbackTool] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [isDemoUser] = useState(true);
  const [showTour, setShowTour] = useState(false);

  // Set demo flag in global context for other components to use
  useEffect(() => {
    (window as any).isDemoMode = true;
    (window as any).suppressGPTRequests = true;

    return () => {
      (window as any).isDemoMode = false;
      (window as any).suppressGPTRequests = false;
    };
  }, []);


  const filteredTools = demoTools.filter(tool => tool.category === selectedView);

  const handleFeedback = (toolId: string, type: 'positive' | 'negative') => {
    // In demo mode, just show success message
    alert(`Thanks for your feedback on ${toolId}! This helps us improve the demo experience.`);
  };

  const submitFeedback = () => {
    // In demo mode, just show success message
    alert('Thank you for your detailed feedback! This helps us improve ConstructionSmartTools.');
    setFeedbackTool(null);
    setFeedbackText('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Demo Header */}
      <Header selectedView={selectedView} setSelectedView={setSelectedView} setShowTour={setShowTour} />

      {/* Demo Tools Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {selectedView === 'homeowner' ? '🏠 Homeowner Tools' : '👷 Professional Tools'}
          </h2>
          <p className="text-gray-600">
            {selectedView === 'homeowner'
              ? 'Simple tools for planning your home renovation projects'
              : 'Advanced tools for construction professionals and contractors'
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12" data-tour="tool-cards">
          {filteredTools.map((tool) => (
            <ToolCard tool={tool} setHighlightedTool={setHighlightedTool} handleFeedback={handleFeedback} highlightedTool={highlightedTool} showTooltips={showTooltips} />
          ))}
        </div>

        <DemoFeatures />

        {/* Feedback Section */}
        <Card>
          <CardHeader>
            <CardTitle>Demo Feedback</CardTitle>
            <CardDescription>
              Help us improve the demo experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="What did you think of this demo? Any features you'd like to see?"
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              className="mb-4"
            />
            <Button onClick={submitFeedback} disabled={!feedbackText.trim()}>
              Submit Feedback
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Demo Mode Indicator */}
      <DemoModeIndicator
        isDemoMode={isDemoUser}
        onExitDemo={() => {
          setShowTour(false);
          // Additional cleanup can be added here
        }}
      />

      {/* Demo Tour Overlay */}
      <DemoTourOverlay
        isActive={showTour}
        onClose={() => setShowTour(false)}
        isDemoUser={isDemoUser}
      />
    </div>
  );
}