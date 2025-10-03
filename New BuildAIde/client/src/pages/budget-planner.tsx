import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Calculator,
  Calendar,
  PieChart,
  CheckCircle,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ResultsExport } from "@/components/ui/results-export";
import {
  useFieldValidation,
  validationRules,
} from "@/components/ui/form-validation";
import DemoFeedback from "@/components/demo-feedback";
import FeedbackButton from "@/components/feedback-button";
import { useDemoMode } from "@/hooks/useDemoMode";
import { apiRequest } from "@/lib/queryClient";
import { BudgetEstimate } from "@/interfaces";
import { availableUpgrades, materialQualities, projectTypes } from "@/mock-data";
import { HelpTooltip } from "@/components/tooltip/index";
import ProjectDetails from "@/components/budget-planner/project-details";
import TotalCost from "@/components/budget-planner/total-cost";
import CostBreakdown from "@/components/budget-planner/cost-breakdown";
import MonthlyForecast from "@/components/budget-planner/monthly-forecast";
import Recommendations from "@/components/budget-planner/recommendations";
import AICostExplaination from "@/components/budget-planner/ai-cost-explaination";

export default function BudgetPlanner() {
  const [estimate, setEstimate] = useState<BudgetEstimate | null>(null);
  const [selectedUpgrades, setSelectedUpgrades] = useState<string[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string>('');
  const [isGeneratingExplanation, setIsGeneratingExplanation] = useState(false);
  const [chatMessages, setChatMessages] = useState<Array<{ type: 'user' | 'ai', content: string }>>([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const { toast } = useToast();
  const { isDemoMode } = useDemoMode();

  // Form validation setup
  const validationSchema = {
    projectType: [
      { validator: validationRules.required, message: 'Please select a project type' }
    ],
    squareFootage: [
      { validator: validationRules.required, message: 'Square footage is required' },
      { validator: validationRules.positiveNumber, message: 'Please enter a valid square footage' },
      { validator: validationRules.range(10, 50000), message: 'Square footage must be between 10 and 50,000' }
    ],
    materialQuality: [
      { validator: validationRules.required, message: 'Please select material quality' }
    ]
  };

  // Pre-filled demo values for better user experience
  const demoValues = isDemoMode ? {
    projectType: 'kitchen-midrange',
    squareFootage: '250',
    materialQuality: 'standard',
    timeline: 'moderate'
  } : {
    projectType: '',
    squareFootage: '',
    materialQuality: '',
    timeline: 'moderate'
  };

  const {
    values: formData,
    errors,
    touched,
    updateField,
    touchField,
    validateAllFields,
    reset
  } = useFieldValidation(demoValues);

  // Auto-calculate on page load in demo mode
  useEffect(() => {
    if (isDemoMode && formData.projectType && formData.squareFootage && formData.materialQuality) {
      // Delay calculation slightly to allow form to render
      setTimeout(() => {
        calculateBudget();
      }, 1000);
    }
  }, [isDemoMode]);

  const calculateBudget = async () => {
    if (!validateAllFields(validationSchema)) {
      toast({
        title: "Please complete all required fields",
        description: "Fill in project type, square footage, and material quality to continue.",
        variant: "destructive"
      });
      return;
    }

    setIsCalculating(true);

    try {
      const selectedProject = projectTypes.find(p => p.id === formData.projectType);
      const selectedQuality = materialQualities.find(q => q.id === formData.materialQuality);

      if (!selectedProject || !selectedQuality) {
        throw new Error('Invalid project or quality selection');
      }

      const sqft = parseFloat(formData.squareFootage);
      const baseRate = selectedProject.baseRate;
      const qualityMultiplier = selectedQuality.multiplier;

      // Calculate base costs
      const baseCost = sqft * baseRate * qualityMultiplier;
      const materials = Math.round(baseCost * 0.45);
      const labor = Math.round(baseCost * 0.35);
      const permits = Math.round(baseCost * 0.08);
      const contingency = Math.round(baseCost * 0.12);

      // Add selected upgrades
      const upgradesCost = selectedUpgrades.reduce((total, upgradeId) => {
        const upgrade = availableUpgrades.find(u => u.id === upgradeId);
        return total + (upgrade ? upgrade.cost : 0);
      }, 0);

      const totalCost = materials + labor + permits + contingency + upgradesCost;
      const timeline = selectedProject.timeline;

      // Generate monthly forecast
      const monthlyForecast = [];
      const totalMonths = Math.ceil(timeline / 4); // Convert weeks to months

      // Planning phase
      monthlyForecast.push({
        month: 1,
        description: 'Planning & Permits',
        cost: permits + Math.round(totalCost * 0.05),
        cumulative: permits + Math.round(totalCost * 0.05)
      });

      // Construction phases
      const remainingCost = totalCost - monthlyForecast[0].cost;
      const monthlyConstructionCost = Math.round(remainingCost / (totalMonths - 1));

      for (let i = 2; i <= totalMonths; i++) {
        const isLastMonth = i === totalMonths;
        const monthCost: number = isLastMonth
          ? totalCost - monthlyForecast[monthlyForecast.length - 1].cumulative
          : monthlyConstructionCost;

        monthlyForecast.push({
          month: i,
          description: i === totalMonths ? 'Final Phase & Completion' : `Construction Phase ${i - 1}`,
          cost: monthCost,
          cumulative: monthlyForecast[monthlyForecast.length - 1].cumulative + monthCost
        });
      }

      const budgetEstimate: BudgetEstimate = {
        totalCost,
        breakdown: {
          materials,
          labor,
          permits,
          upgrades: upgradesCost,
          contingency
        },
        monthlyForecast,
        recommendations: [
          'Set aside an additional 10-15% for unexpected costs',
          'Get multiple contractor quotes before starting',
          'Schedule permits 2-3 weeks before construction begins',
          'Consider phasing the project to spread costs over time'
        ],
        timeline
      };

      setEstimate(budgetEstimate);

      // Generate AI explanation
      generateAiExplanation(budgetEstimate, selectedProject, selectedQuality);

      toast({
        title: "Budget Plan Ready!",
        description: "Your comprehensive budget and timeline have been calculated.",
      });

    } catch (error) {
      toast({
        title: "Calculation Error",
        description: "Unable to calculate budget. Please check your inputs and try again.",
        variant: "destructive",
      });
    } finally {
      setIsCalculating(false);
    }
  };

  const handleUpgradeToggle = (upgradeId: string) => {
    setSelectedUpgrades(prev =>
      prev.includes(upgradeId)
        ? prev.filter(id => id !== upgradeId)
        : [...prev, upgradeId]
    );
  };

  const generateAiExplanation = async (budgetEstimate: BudgetEstimate, project: any, quality: any) => {
    setIsGeneratingExplanation(true);
    setAiExplanation('');

    try {
      const response = await apiRequest('POST', '/api/budget-explanation', {
        projectType: project.name,
        totalCost: budgetEstimate.totalCost,
        squareFootage: formData.squareFootage,
        materialQuality: quality.name,
        breakdown: budgetEstimate.breakdown,
        timeline: budgetEstimate.timeline
      });

      if (response.ok) {
        const data = await response.json();
        setAiExplanation(data.explanation);
      } else {
        throw new Error('Failed to generate explanation');
      }
    } catch (error) {
      console.error('AI explanation error:', error);
      setAiExplanation('Cost estimate generated successfully. Your project budget reflects current market rates for materials, labor, and typical project requirements. Consider getting multiple contractor quotes for final pricing.');
    } finally {
      setIsGeneratingExplanation(false);
    }
  };

  const handleChatSubmit = async () => {
    if (!chatInput.trim()) return;

    const userMessage = chatInput.trim();
    setChatInput('');
    setChatMessages(prev => [...prev, { type: 'user', content: userMessage }]);
    setIsChatLoading(true);

    try {
      const response = await apiRequest('POST', '/api/homeowner-chat', {
        question: userMessage
      });

      if (response.ok) {
        const data = await response.json();
        setChatMessages(prev => [...prev, { type: 'ai', content: data.response }]);
      } else {
        throw new Error('Failed to get AI response');
      }
    } catch (error) {
      console.error('Chat error:', error);
      setChatMessages(prev => [...prev, {
        type: 'ai',
        content: 'I apologize, but I\'m having trouble responding right now. Please try asking your question again or contact support if the issue persists.'
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const resetForm = () => {
    reset();
    setEstimate(null);
    setSelectedUpgrades([]);
    setAiExplanation('');
    setChatMessages([]);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4 sm:space-y-6 p-3 sm:p-6">

      {/* Header */}
      <div className="text-center mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2 sm:mb-3 px-2">
          💰 Unified Budget Planner
          <HelpTooltip content="Plan your home renovation costs with detailed estimates and timelines." />
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto px-4">
          Get detailed cost estimates and monthly budget forecasts for your renovation project in one comprehensive tool.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Input Form */}
        <ProjectDetails
          errors={errors}
          setChatInput={setChatInput}
          isCalculating={isCalculating}
          formData={formData}
          handleUpgradeToggle={handleUpgradeToggle}
          isChatLoading={isChatLoading}
          calculateBudget={calculateBudget}
          updateField={updateField}
          selectedUpgrades={selectedUpgrades}
          chatInput={chatInput}
          handleChatSubmit={handleChatSubmit}
          touched={touched}
          availableUpgrades={availableUpgrades}
          touchField={touchField}
          materialQualities={materialQualities}
          chatMessages={chatMessages}
        />

        {/* Results */}
        <div className="space-y-6">
          {estimate ? (
            <>
              {/* Total Cost */}
              <TotalCost estimate={estimate} />

              {/* Cost Breakdown */}
              <CostBreakdown estimate={estimate} />

              {/* Monthly Forecast */}
              <MonthlyForecast estimate={estimate} />

              {/* Recommendations */}
              <Recommendations estimate={estimate} />

              {/* Export Tools */}
              <ResultsExport
                data={{
                  title: "Budget Planning Report",
                  data: estimate,
                  projectDetails: {
                    "Project Type": projectTypes.find(p => p.id === formData.projectType)?.name || 'N/A',
                    "Square Footage": formData.squareFootage + ' sq ft',
                    "Material Quality": materialQualities.find(q => q.id === formData.materialQuality)?.name || 'N/A',
                    "Selected Upgrades": selectedUpgrades.length.toString()
                  },
                  timestamp: new Date()
                }}
              />

              {/* AI Cost Explanation */}
              <AICostExplaination
                isGeneratingExplanation={isGeneratingExplanation}
                aiExplanation={aiExplanation}
              />

              {/* AI Beta Disclaimer */}
              <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <p className="text-sm text-amber-700 italic">
                  ⚡ AI beta - results may vary. Cost estimates are for planning purposes only.
                </p>
              </div>

              {/* Demo Feedback */}
              {isDemoMode && (
                <DemoFeedback
                  toolName="Budget Planner"
                  className="mt-6"
                />
              )}
            </>
          ) : (
            <Card className="bg-slate-50">
              <CardContent className="flex items-center justify-center h-64 text-center py-12">
                <div className="space-y-4">
                  <Calculator className="w-16 h-16 text-slate-400 mx-auto" />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-700 mb-2">
                      Ready to Plan Your Budget?
                    </h3>
                    <p className="text-slate-500">
                      Complete the project details to get your comprehensive budget plan with monthly forecasts
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Feedback Button */}
      <FeedbackButton toolName="Budget Planner" />
    </div>
  );
}