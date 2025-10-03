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
import { useToast } from "@/hooks/use-toast";
import { DollarSign, Target, Home, Repeat, CheckCircle } from "lucide-react";
import {
  results,
  bags,
  trending,
  arrowup1,
  share,
  copyroi,
  saveroi,
  printerroi,
  flip,
} from "../../../../assets/svg";
import { useFieldValidation } from "@/components/ui/form-validation";
import DemoFeedback from "@/components/demo-feedback";
import { useDemoMode } from "@/hooks/useDemoMode";

type InvestmentMode = "flip" | "rental";

const ROICalculator = () => {
  const [mode, setMode] = useState<InvestmentMode>("flip");
  const [flipAnalysis, setFlipAnalysis] = useState<any>({
    purchasePrice: 0,
    rehabBudget: 0,
    afterRepairValue: 0,
    totalInvestment: 0,
    estimatedProfit: 0,
    roiPercentage: 0,
    breakevenSalePrice: 0,
    marginOfSafety: 0,
    holdingCosts: 0,
    recommendations: [],
  });
  const [rentalAnalysis, setRentalAnalysis] = useState<any>({
    purchasePrice: 0,
    rehabBudget: 0,
    monthlyRent: 0,
    monthlyExpenses: 0,
    downPayment: 0,
    loanAmount: 0,
    totalInvestment: 0,
    annualRent: 0,
    annualExpenses: 0,
    noi: 0,
    annualDebtService: 0,
    annualCashFlow: 0,
    cashOnCashReturn: 0,
    capRate: 0,
    recommendations: [],
  });
  const [isCalculating, setIsCalculating] = useState(false);
  const [aiImprovements, setAiImprovements] = useState<string | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const { toast } = useToast();
  const { isDemoMode } = useDemoMode();

  // Demo values
  const demoValues = isDemoMode ? {
    purchasePrice: "350000", rehabBudget: "50000", afterRepairValue: "450000", closingCosts: "15000", holdingCosts: "5000",
    monthlyRent: "2800", monthlyExpenses: "950", downPayment: "57000", loanAmount: "228000"
  } : {
    purchasePrice: "", rehabBudget: "", afterRepairValue: "", closingCosts: "", holdingCosts: "",
    monthlyRent: "", monthlyExpenses: "", downPayment: "", loanAmount: ""
  };

  const {
    values: formData,
    updateField,
    reset,
  } = useFieldValidation(demoValues);

  const calculateFlipROI = () => {
    const purchasePrice = parseFloat(formData.purchasePrice) || 0;
    const rehabBudget = parseFloat(formData.rehabBudget) || 0;
    const afterRepairValue = parseFloat(formData.afterRepairValue) || 0;
    const closingCosts =
      parseFloat(formData.closingCosts) || purchasePrice * 0.06;
    const holdingCosts =
      parseFloat(formData.holdingCosts) || purchasePrice * 0.02;

    const totalInvestment =
      purchasePrice + rehabBudget + closingCosts + holdingCosts;
    const estimatedProfit = afterRepairValue - totalInvestment;
    const roiPercentage =
      totalInvestment > 0 ? (estimatedProfit / totalInvestment) * 100 : 0;
    const breakevenSalePrice = totalInvestment;
    const marginOfSafety =
      afterRepairValue > 0
        ? ((afterRepairValue - breakevenSalePrice) / afterRepairValue) * 100
        : 0;

    const recommendations: string[] = [];
    if (roiPercentage < 20) {
      recommendations.push(
        "Consider looking for properties with higher profit potential"
      );
    }
    if (marginOfSafety < 15) {
      recommendations.push(
        "This deal has limited safety margin - proceed with caution"
      );
    }
    if (rehabBudget > afterRepairValue * 0.2) {
      recommendations.push(
        "Rehab budget seems high relative to ARV - verify estimates"
      );
    }
    if (roiPercentage >= 25) {
      recommendations.push(
        "Excellent ROI potential - this looks like a strong deal"
      );
    }

    const analysis = {
      purchasePrice,
      rehabBudget,
      afterRepairValue,
      totalInvestment,
      estimatedProfit,
      roiPercentage,
      breakevenSalePrice,
      marginOfSafety,
      holdingCosts,
      recommendations,
    };

    setFlipAnalysis(analysis);
  };

  const calculateRentalROI = () => {
    const purchasePrice = parseFloat(formData.purchasePrice) || 0;
    const rehabBudget = parseFloat(formData.rehabBudget) || 0;
    const monthlyRent = parseFloat(formData.monthlyRent) || 0;
    const monthlyExpenses = parseFloat(formData.monthlyExpenses) || 0;
    const downPayment = parseFloat(formData.downPayment) || 0;
    const loanAmount = parseFloat(formData.loanAmount) || 0;
    const closingCosts = parseFloat(formData.closingCosts) || purchasePrice * 0.03;

    const totalInvestment = purchasePrice + rehabBudget + closingCosts + downPayment;
    const annualRent = monthlyRent * 12;
    const annualExpenses = monthlyExpenses * 12;
    const noi = annualRent - annualExpenses;

    // Estimate annual debt service (simplified - assuming 30-year mortgage at ~7% interest)
    const annualInterestRate = 0.07;
    const loanTermYears = 30;
    const monthlyPayment = loanAmount > 0 ?
      (loanAmount * annualInterestRate / 12) / (1 - Math.pow(1 + annualInterestRate / 12, -loanTermYears * 12)) : 0;
    const annualDebtService = monthlyPayment * 12;

    const annualCashFlow = noi - annualDebtService;
    const cashOnCashReturn = downPayment > 0 ? (annualCashFlow / downPayment) * 100 : 0;
    const capRate = totalInvestment > 0 ? (noi / totalInvestment) * 100 : 0;

    const recommendations: string[] = [];
    if (cashOnCashReturn < 8) {
      recommendations.push("Cash-on-cash return is below 8% - consider higher rent or lower expenses");
    }
    if (capRate < 6) {
      recommendations.push("Cap rate below 6% may indicate overpriced property");
    }
    if (annualCashFlow < 0) {
      recommendations.push("Negative cash flow - expenses exceed rental income");
    }
    if (cashOnCashReturn >= 12) {
      recommendations.push("Excellent cash-on-cash return - strong rental investment");
    }
    if (monthlyExpenses > monthlyRent * 0.4) {
      recommendations.push("Expenses are high relative to rent - review property management costs");
    }

    const analysis = {
      purchasePrice,
      rehabBudget,
      monthlyRent,
      monthlyExpenses,
      downPayment,
      loanAmount,
      totalInvestment,
      annualRent,
      annualExpenses,
      noi,
      annualDebtService,
      annualCashFlow,
      cashOnCashReturn,
      capRate,
      recommendations,
    };

    setRentalAnalysis(analysis);
  };

  const validateInputs = () => {
    if (mode === "flip") {
      // Required fields for flip mode
      if (!formData.purchasePrice || parseFloat(formData.purchasePrice) <= 0) {
        toast({
          title: "Missing Purchase Price",
          description: "Please enter a valid purchase price.",
          variant: "destructive"
        });
        return false;
      }
      if (!formData.rehabBudget || parseFloat(formData.rehabBudget) <= 0) {
        toast({
          title: "Missing Rehab Budget",
          description: "Please enter a valid rehab budget.",
          variant: "destructive"
        });
        return false;
      }
      if (!formData.afterRepairValue || parseFloat(formData.afterRepairValue) <= 0) {
        toast({
          title: "Missing After Repair Value",
          description: "Please enter a valid after repair value.",
          variant: "destructive"
        });
        return false;
      }
      // Additional validation: ARV should be greater than purchase price
      if (parseFloat(formData.afterRepairValue) <= parseFloat(formData.purchasePrice)) {
        toast({
          title: "Invalid After Repair Value",
          description: "After repair value should be greater than purchase price.",
          variant: "destructive"
        });
        return false;
      }
    } else if (mode === "rental") {
      // Required fields for rental mode
      if (!formData.purchasePrice || parseFloat(formData.purchasePrice) <= 0) {
        toast({
          title: "Missing Purchase Price",
          description: "Please enter a valid purchase price.",
          variant: "destructive"
        });
        return false;
      }
      if (!formData.rehabBudget || parseFloat(formData.rehabBudget) <= 0) {
        toast({
          title: "Missing Rehab Budget",
          description: "Please enter a valid rehab budget.",
          variant: "destructive"
        });
        return false;
      }
      if (!formData.monthlyRent || parseFloat(formData.monthlyRent) <= 0) {
        toast({
          title: "Missing Monthly Rent",
          description: "Please enter a valid monthly rent amount.",
          variant: "destructive"
        });
        return false;
      }
      // Additional validation: expenses shouldn't exceed rent
      if (formData.monthlyExpenses && parseFloat(formData.monthlyExpenses) >= parseFloat(formData.monthlyRent)) {
        toast({
          title: "Invalid Monthly Expenses",
          description: "Monthly expenses should be less than monthly rent.",
          variant: "destructive"
        });
        return false;
      }
    }
    return true;
  };

  const handleCalculate = () => {
    if (!validateInputs()) return;

    setTimeout(() => {
      if (mode === "flip") {
        calculateFlipROI();
      } else if (mode === "rental") {
        calculateRentalROI();
      }

      toast({
        title: "Analysis Complete!",
        description: `Your ${mode} investment analysis is ready.`,
      });
      setIsCalculating(false);
      setShowResults(true);
    }, 1000);
  };

  const currentAnalysis = mode === "flip" ? flipAnalysis : rentalAnalysis;

  const validateAnalysis = () => {
    // Since we now initialize with zero values, always allow operations
    // The results will show zeros by default as requested
    return true;
  };

  const handleCopyResults = async () => {
    if (!validateAnalysis()) return;

    let resultsText = `ROI Calculator Results - ${mode.toUpperCase()} Analysis\n\n`;

    if (mode === "flip") {
      resultsText += `Investment Summary:
- Purchase Price: $${currentAnalysis.purchasePrice?.toLocaleString() || 'N/A'}
- Rehab Budget: $${currentAnalysis.rehabBudget?.toLocaleString() || 'N/A'}
- After Repair Value: $${currentAnalysis.afterRepairValue?.toLocaleString() || 'N/A'}
- Total Investment: $${currentAnalysis.totalInvestment?.toLocaleString() || 'N/A'}

Financial Results:
- Estimated Profit: $${currentAnalysis.estimatedProfit?.toLocaleString() || 'N/A'}
- ROI Percentage: ${currentAnalysis.roiPercentage?.toFixed(2) || 'N/A'}%
- Breakeven Sale Price: $${currentAnalysis.breakevenSalePrice?.toLocaleString() || 'N/A'}
- Margin of Safety: ${currentAnalysis.marginOfSafety?.toFixed(2) || 'N/A'}%`;
    } else if (mode === "rental") {
      resultsText += `Investment Summary:
- Purchase Price: $${currentAnalysis.purchasePrice?.toLocaleString() || 'N/A'}
- Rehab Budget: $${currentAnalysis.rehabBudget?.toLocaleString() || 'N/A'}
- Monthly Rent: $${currentAnalysis.monthlyRent?.toLocaleString() || 'N/A'}
- Monthly Expenses: $${currentAnalysis.monthlyExpenses?.toLocaleString() || 'N/A'}
- Down Payment: $${currentAnalysis.downPayment?.toLocaleString() || 'N/A'}
- Loan Amount: $${currentAnalysis.loanAmount?.toLocaleString() || 'N/A'}
- Total Investment: $${currentAnalysis.totalInvestment?.toLocaleString() || 'N/A'}

Financial Results:
- Annual Rent: $${currentAnalysis.annualRent?.toLocaleString() || 'N/A'}
- Annual Expenses: $${currentAnalysis.annualExpenses?.toLocaleString() || 'N/A'}
- Net Operating Income (NOI): $${currentAnalysis.noi?.toLocaleString() || 'N/A'}
- Annual Debt Service: $${currentAnalysis.annualDebtService?.toLocaleString() || 'N/A'}
- Annual Cash Flow: $${currentAnalysis.annualCashFlow?.toLocaleString() || 'N/A'}
- Cash-on-Cash Return: ${currentAnalysis.cashOnCashReturn?.toFixed(2) || 'N/A'}%
- Cap Rate: ${currentAnalysis.capRate?.toFixed(2) || 'N/A'}%`;
    }

    resultsText += `\n\nRecommendations:
${currentAnalysis.recommendations?.map((rec: string) => `- ${rec}`).join('\n') || 'No recommendations available'}

Generated on: ${new Date().toLocaleDateString()}`;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(resultsText);
      } else {
        const textArea = Object.assign(document.createElement('textarea'), {
          value: resultsText,
          style: 'position:fixed;left:-999999px;top:-999999px'
        });
        document.body.appendChild(textArea);
        textArea.focus(); textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      toast({ title: "Copied!", description: "Results copied to clipboard." });
    } catch (error) {
      toast({ title: "Copy Failed", description: "Failed to copy results.", variant: "destructive" });
    }
  };

  const handleSaveResults = () => {
    if (!validateAnalysis()) return;
    try {
      const dataStr = JSON.stringify({ mode, analysis: currentAnalysis, generatedAt: new Date().toISOString(), version: "1.0" }, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = Object.assign(document.createElement('a'), { href: url, download: `roi-analysis-${mode}-${new Date().toISOString().split('T')[0]}.json` });
      document.body.appendChild(link); link.click(); document.body.removeChild(link);
      URL.revokeObjectURL(url);
      toast({ title: "Saved!", description: "Results saved as JSON file." });
    } catch (error) {
      toast({ title: "Save Failed", description: "Failed to save results.", variant: "destructive" });
    }
  };

  const handlePrintResults = () => {
    if (!validateAnalysis()) return;
    try {
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        toast({ title: "Print Failed", description: "Popup blocked. Please allow popups.", variant: "destructive" });
        return;
      }

      let investmentSummary = '';
      let financialResults = '';

      if (mode === "flip") {
        investmentSummary = `
          <div class="metric"><span>Purchase Price:</span><span>$${currentAnalysis.purchasePrice?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Rehab Budget:</span><span>$${currentAnalysis.rehabBudget?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>After Repair Value:</span><span>$${currentAnalysis.afterRepairValue?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Total Investment:</span><span>$${currentAnalysis.totalInvestment?.toLocaleString() || 'N/A'}</span></div>`;

        financialResults = `
          <div class="metric"><span>Estimated Profit:</span><span>$${currentAnalysis.estimatedProfit?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>ROI Percentage:</span><span>${currentAnalysis.roiPercentage?.toFixed(2) || 'N/A'}%</span></div>
          <div class="metric"><span>Breakeven Sale Price:</span><span>$${currentAnalysis.breakevenSalePrice?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Margin of Safety:</span><span>${currentAnalysis.marginOfSafety?.toFixed(2) || 'N/A'}%</span></div>`;
      } else if (mode === "rental") {
        investmentSummary = `
          <div class="metric"><span>Purchase Price:</span><span>$${currentAnalysis.purchasePrice?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Rehab Budget:</span><span>$${currentAnalysis.rehabBudget?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Monthly Rent:</span><span>$${currentAnalysis.monthlyRent?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Monthly Expenses:</span><span>$${currentAnalysis.monthlyExpenses?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Down Payment:</span><span>$${currentAnalysis.downPayment?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Loan Amount:</span><span>$${currentAnalysis.loanAmount?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Total Investment:</span><span>$${currentAnalysis.totalInvestment?.toLocaleString() || 'N/A'}</span></div>`;

        financialResults = `
          <div class="metric"><span>Annual Rent:</span><span>$${currentAnalysis.annualRent?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Annual Expenses:</span><span>$${currentAnalysis.annualExpenses?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Net Operating Income (NOI):</span><span>$${currentAnalysis.noi?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Annual Debt Service:</span><span>$${currentAnalysis.annualDebtService?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Annual Cash Flow:</span><span>$${currentAnalysis.annualCashFlow?.toLocaleString() || 'N/A'}</span></div>
          <div class="metric"><span>Cash-on-Cash Return:</span><span>${currentAnalysis.cashOnCashReturn?.toFixed(2) || 'N/A'}%</span></div>
          <div class="metric"><span>Cap Rate:</span><span>${currentAnalysis.capRate?.toFixed(2) || 'N/A'}%</span></div>`;
      }

      const html = `<!DOCTYPE html><html><head><title>ROI Results</title><style>body{font-family:Arial,sans-serif;margin:20px}h1{color:#2A2A2A}.section{margin:20px 0}.metric{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eee}</style></head><body>
        <h1>ROI Calculator Results - ${mode.toUpperCase()} Analysis</h1>
        <div class="section"><h2>Investment Summary</h2>${investmentSummary}</div>
        <div class="section"><h2>Financial Results</h2>${financialResults}</div>
        ${currentAnalysis.recommendations?.length ? `<div class="section"><h2>Recommendations</h2><ul>${currentAnalysis.recommendations.map((rec: string) => `<li>${rec}</li>`).join('')}</ul></div>` : ''}
        <div class="section"><p><small>Generated: ${new Date().toLocaleDateString()}</small></p></div>
      </body></html>`;

      printWindow.document.write(html);
      printWindow.document.close();
      printWindow.print();
      toast({ title: "Print Ready", description: "Print dialog opened." });
    } catch (error) {
      toast({ title: "Print Failed", description: "Failed to prepare print content.", variant: "destructive" });
    }
  };

  return (
    <div className="w-full px-2 sm:px-4 py-4 sm:py-6">
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-[24px] mt-1 font-semibold text-[#2A2A2A] mb-2">
          ROI Calculator
        </h2>
        <p className="text-sm sm:text-[16px] text-[#696969] max-w-full font-[400] leading-[18px] sm:leading-[20px]">
          Analyze both house flipping and rental property investments with
          comprehensive ROI calculations and market insights.
        </p>
      </div>

      <div className="space-y-6">
        {/* Mode Toggle */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4 sm:mb-6">
          <button
            onClick={() => {
              setMode("flip");
              setShowResults(false);
            }}
            className={`flex items-center justify-center gap-2 font-poppins font-medium text-sm sm:text-[14px] transition-colors w-full sm:w-[400px] h-[40px] sm:h-[44px] rounded-[8px] sm:rounded-[10px] ${
              mode === "flip"
                ? "bg-[#1D3679] text-white"
                : "bg-[#FBFBFB] text-[#696969] border border-[#E5E5E5] hover:bg-gray-50"
            }`}
          >
            <Repeat className="w-4 h-4" />
            House Flipping
          </button>
          <button
            onClick={() => {
              setMode("rental");
              setShowResults(false);
            }}
            className={`flex items-center justify-center gap-2 font-poppins font-medium text-sm sm:text-[14px] transition-colors w-full sm:w-[400px] h-[40px] sm:h-[44px] rounded-[8px] sm:rounded-[10px] ${
              mode === "rental"
                ? "bg-[#1D3679] text-white"
                : "bg-[#FBFBFB] text-[#696969] border border-[#E5E5E5] hover:bg-gray-50"
            }`}
          >
            <Home className="w-4 h-4" />
            Rental Property
          </button>
        </div>

        {/* Input Form */}
        <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow">
          <CardHeader className="pb-3 sm:pb-4">
            <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] text-[#2A2A2A]">
              <img src={flip} alt="Flip" className="w-4 h-4 sm:w-5 sm:h-5" />
              {mode === "flip"
                ? "Flip Investment Details"
                : "Rental Property Details"}
            </CardTitle>
            <CardDescription className="text-[#696969] text-sm sm:text-[16px] font-[400] leading-[18px] sm:leading-[20px]">
              {mode === "flip"
                ? "Enter your flip investment parameters for analysis"
                : "Enter your rental investment parameters for analysis"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 sm:space-y-4 mt-2">
            {mode === "flip" ? (
              // Flip Investment Form
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <Label className="text-sm sm:text-base">Purchase Price *</Label>
                    <Input
                      type="number"
                      placeholder="350000"
                      value={formData.purchasePrice}
                      onChange={(e) =>
                        updateField("purchasePrice", e.target.value)
                      }
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <Label className="text-sm sm:text-base">Rehab Budget *</Label>
                    <Input
                      type="number"
                      placeholder="50000"
                      value={formData.rehabBudget}
                      onChange={(e) =>
                        updateField("rehabBudget", e.target.value)
                      }
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-sm sm:text-base">After Repair Value (ARV) *</Label>
                  <Input
                    type="number"
                    placeholder="450000"
                    value={formData.afterRepairValue}
                    onChange={(e) =>
                      updateField("afterRepairValue", e.target.value)
                    }
                    className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <Label className="text-sm sm:text-base">Holding Costs (optional)</Label>
                    <Input
                      type="number"
                      placeholder="5000"
                      value={formData.holdingCosts}
                      onChange={(e) =>
                        updateField("holdingCosts", e.target.value)
                      }
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <Label className="text-sm sm:text-base">Closing Costs (optional)</Label>
                    <Input
                      type="number"
                      placeholder="15000"
                      value={formData.closingCosts}
                      onChange={(e) =>
                        updateField("closingCosts", e.target.value)
                      }
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    onClick={handleCalculate}
                    disabled={isCalculating}
                    className="w-full sm:w-[256px] h-[48px] sm:h-[54px] bg-[#1D3679] mt-4 sm:mt-5 text-white rounded-[12px] sm:rounded-[14px] hover:bg-[#1D3679] active:bg-[#1D3679] focus:bg-[#1D3679] text-sm sm:text-base"
                  >
                    {isCalculating ? "Analyzing..." : "Calculate Flip ROI"}
                  </Button>
                </div>
              </>
            ) : (
              // Rental Property Form
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <Label className="text-sm sm:text-base">Purchase Price *</Label>
                    <Input
                      type="number"
                      placeholder="350000"
                      value={formData.purchasePrice}
                      onChange={(e) =>
                        updateField("purchasePrice", e.target.value)
                      }
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <Label className="text-sm sm:text-base">Monthly Rent *</Label>
                    <Input
                      type="number"
                      placeholder="2800"
                      value={formData.monthlyRent}
                      onChange={(e) =>
                        updateField("monthlyRent", e.target.value)
                      }
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <Label className="text-sm sm:text-base">Rehab Budget *</Label>
                    <Input
                      type="number"
                      placeholder="50000"
                      value={formData.rehabBudget}
                      onChange={(e) =>
                        updateField("rehabBudget", e.target.value)
                      }
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <Label className="text-sm sm:text-base">Monthly Expenses (optional)</Label>
                    <Input
                      type="number"
                      placeholder="950"
                      value={formData.monthlyExpenses}
                      onChange={(e) =>
                        updateField("monthlyExpenses", e.target.value)
                      }
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <Label className="text-sm sm:text-base">Down Payment (optional)</Label>
                    <Input
                      type="number"
                      placeholder="57000"
                      value={formData.downPayment}
                      onChange={(e) => updateField("downPayment", e.target.value)}
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                  <div>
                    <Label className="text-sm sm:text-base">Loan Amount (optional)</Label>
                    <Input
                      type="number"
                      placeholder="228000"
                      value={formData.loanAmount}
                      onChange={(e) =>
                        updateField("loanAmount", e.target.value)
                      }
                      className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    onClick={handleCalculate}
                    disabled={isCalculating}
                    className="w-full sm:w-[256px] h-[48px] sm:h-[54px] bg-[#1D3679] mt-4 sm:mt-5 text-white rounded-[12px] sm:rounded-[14px] hover:bg-[#1D3679] active:bg-[#1D3679] focus:bg-[#1D3679] text-sm sm:text-base"
                  >
                    {isCalculating ? "Analyzing..." : "Calculate Rental ROI"}
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Results Section */}
        {showResults && (
          <Card className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                <img src={results} alt="Results" className="w-4 h-5 sm:w-5 sm:h-6" />
                Results
              </CardTitle>
            </CardHeader>
          <CardContent className="space-y-4 sm:space-y-6">
            {/* Results Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {mode === "flip" ? (
                // Flip Investment Results
                <>
                  <Card className="rounded-[12px] sm:rounded-[14px] bg-[#DBEAFE36] border border-[#DBEAFE]">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs sm:text-sm text-[#696969] mb-1">
                            Estimated Profit
                          </div>
                          <div className="text-xl sm:text-2xl font-bold text-[#2A2A2A]">
                            $
                            {currentAnalysis?.estimatedProfit?.toLocaleString() || "0"}
                          </div>
                          <div className="flex items-center mt-1 sm:mt-2">
                            <img
                              src={arrowup1}
                              alt="Arrow Up"
                              className="w-3 h-3 sm:w-4 sm:h-4 mr-1"
                            />
                            <span className="text-xs sm:text-sm">
                              <span className="text-[#00AC4F] font-bold">
                                16%
                              </span>{" "}
                              <span className="text-[#9197B3]">this month</span>
                            </span>
                          </div>
                        </div>
                        <img
                          src={bags}
                          alt="Bags"
                          className="h-[45px] w-[45px] sm:h-[58px] sm:w-[58px] mb-3 sm:mb-5"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[12px] sm:rounded-[14px] bg-[#CEFFE01A] border border-[#CEFFE0]">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs sm:text-sm text-[#696969] mb-1">ROI</div>
                          <div className="text-xl sm:text-2xl font-bold text-[#2A2A2A]">
                            {currentAnalysis?.roiPercentage?.toFixed(1) || "0"}%
                          </div>
                          <div className="flex items-center mt-1 sm:mt-2">
                            <img
                              src={arrowup1}
                              alt="Arrow Up"
                              className="w-3 h-3 sm:w-4 sm:h-4 mr-1"
                            />
                            <span className="text-xs sm:text-sm">
                              <span className="text-[#00AC4F] font-bold">
                                16%
                              </span>{" "}
                              <span className="text-[#9197B3]">this month</span>
                            </span>
                          </div>
                        </div>
                        <img
                          src={trending}
                          alt="Trending Up"
                          className="h-[45px] w-[45px] sm:h-[58px] sm:w-[58px] mb-3 sm:mb-5"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </>
              ) : (
                // Rental Property Results
                <>
                  <Card className="rounded-[12px] sm:rounded-[14px] bg-[#DBEAFE36] border border-[#DBEAFE]">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs sm:text-sm text-[#696969] mb-1">
                            Annual Cash Flow
                          </div>
                          <div className="text-xl sm:text-2xl font-bold text-[#2A2A2A]">
                            $
                            {rentalAnalysis?.annualCashFlow?.toLocaleString() || "0"}
                          </div>
                          <div className="flex items-center mt-1 sm:mt-2">
                            <img
                              src={arrowup1}
                              alt="Arrow Up"
                              className="w-3 h-3 sm:w-4 sm:h-4 mr-1"
                            />
                            <span className="text-xs sm:text-sm">
                              <span className="text-[#00AC4F] font-bold">
                                16%
                              </span>{" "}
                              <span className="text-[#9197B3]">this month</span>
                            </span>
                          </div>
                        </div>
                        <img
                          src={bags}
                          alt="Bags"
                          className="h-[45px] w-[45px] sm:h-[58px] sm:w-[58px] mb-3 sm:mb-5"
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-[12px] sm:rounded-[14px] bg-[#CEFFE01A] border border-[#CEFFE0]">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs sm:text-sm text-[#696969] mb-1">
                            Cap Rate
                          </div>
                          <div className="text-xl sm:text-2xl font-bold text-[#2A2A2A]">
                            {rentalAnalysis?.capRate?.toFixed(1) || "0"}%
                          </div>
                          <div className="flex items-center mt-1 sm:mt-2">
                            <img
                              src={arrowup1}
                              alt="Arrow Up"
                              className="w-3 h-3 sm:w-4 sm:h-4 mr-1"
                            />
                            <span className="text-xs sm:text-sm">
                              <span className="text-[#00AC4F] font-bold">
                                16%
                              </span>{" "}
                              <span className="text-[#9197B3]">this month</span>
                            </span>
                          </div>
                        </div>
                        <img
                          src={trending}
                          alt="Trending Up"
                          className="h-[45px] w-[45px] sm:h-[58px] sm:w-[58px] mb-3 sm:mb-5"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </div>

            {/* Investment Breakdown */}
            <Card className="bg-white rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826] border border-[#E5E5E5]">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                  <Target className="w-4 h-4 sm:w-5 sm:h-5 text-[#1D3679]" />
                  {mode === "flip" ? "Investment Breakdown" : "Rental Analysis"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 sm:space-y-3">
                {mode === "flip" ? (
                  // Flip Investment Breakdown
                  <>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-[14px] text-[#2A2A2A]">
                        Total Investment:
                      </span>
                      <span className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A]">
                        $
                        {currentAnalysis?.totalInvestment?.toLocaleString() ||
                          "0"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-[14px] text-[#2A2A2A]">
                        After Repair Value:
                      </span>
                      <span className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A]">
                        $
                        {currentAnalysis?.afterRepairValue?.toLocaleString() ||
                          "0"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-[14px] text-[#2A2A2A]">
                        Margin of Safety:
                      </span>
                      <span
                        className={`font-poppins font-semibold text-sm sm:text-[16px] ${
                          (currentAnalysis?.marginOfSafety || 0) > 15
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {(currentAnalysis?.marginOfSafety || 0).toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-[14px] text-[#2A2A2A]">
                        Break-even Sale Price:
                      </span>
                      <span className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A]">
                        $
                        {currentAnalysis?.breakevenSalePrice?.toLocaleString() ||
                          "0"}
                      </span>
                    </div>
                  </>
                ) : (
                  // Rental Analysis
                  <>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-[14px] text-[#2A2A2A]">
                        Cash-on-Cash Return:
                      </span>
                      <span className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A]">
                        {currentAnalysis?.cashOnCashReturn?.toFixed(1) ||
                          "0.0"}
                        %
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-[14px] text-[#2A2A2A]">
                        Cap Rate:
                      </span>
                      <span className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A]">
                        {currentAnalysis?.capRate?.toFixed(1) || "0.0"}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-[14px] text-[#2A2A2A]">
                        Annual Cash Flow:
                      </span>
                      <span className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A]">
                        $
                        {currentAnalysis?.annualCashFlow?.toLocaleString() ||
                          "0"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs sm:text-[14px] text-[#2A2A2A]">
                        Net Operating Income:
                      </span>
                      <span className="font-poppins font-semibold text-sm sm:text-[16px] text-[#2A2A2A]">
                        $
                        {currentAnalysis?.noi?.toLocaleString() || "0"}
                      </span>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Recommendations */}
            <Card className="rounded-[12px] sm:rounded-[14px] bg-[#F6B31D12] border border-[#F6B31D75] shadow-[0px_4px_16px_0px_#A9B8C826]">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#C78A00]">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#C78A00]" />
                  Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {mode === "flip"
                    ? // Flip Investment Recommendations
                      currentAnalysis?.recommendations?.length > 0 ? (
                        currentAnalysis.recommendations.map(
                          (rec: string, index: number) => (
                            <li
                              key={index}
                              className="flex items-start gap-2 text-xs sm:text-[14px] font-[400] text-[#EBA300]"
                            >
                              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-[#EBA300]" />
                              {rec}
                            </li>
                          )
                        )
                      ) : (
                        <li className="flex items-start gap-2 text-xs sm:text-[14px] font-[400] text-[#EBA300]">
                          <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-[#EBA300]" />
                          No recommendations available yet. Enter your investment details to get personalized insights.
                        </li>
                      )
                    : // Rental Property Recommendations
                      currentAnalysis?.recommendations?.length > 0 ? (
                        currentAnalysis.recommendations.map(
                          (rec: string, index: number) => (
                            <li
                              key={index}
                              className="flex items-start gap-2 text-xs sm:text-[14px] font-[400] text-[#EBA300]"
                            >
                              <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-[#EBA300]" />
                              {rec}
                            </li>
                          )
                        )
                      ) : (
                        <li className="flex items-start gap-2 text-xs sm:text-[14px] font-[400] text-[#EBA300]">
                          <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-[#EBA300]" />
                          No recommendations available yet. Enter your rental details to get personalized insights.
                        </li>
                      )}
                </ul>
              </CardContent>
            </Card>

            {/* AI Improvements */}
            <Card className="rounded-[12px] sm:rounded-[14px] bg-[#049F2F1A] border border-[#049F2F3B] shadow-[0px_1px_2px_0px_#0000000D]">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-poppins font-semibold mb-1 text-[#049F2F]">
                      Want to improve your returns?
                    </h3>
                    <p className="text-xs sm:text-sm font-[400] text-[#049F2F]">
                      Get AI suggestions for better ROI through smart
                      optimizations
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Export & Share */}
            <Card className="rounded-[12px] sm:rounded-[14px] bg-[#DBEAFE45] border border-[#DBEAFE] shadow-[0px_1px_2px_0px_#0000000D]">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="flex items-center gap-2 font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                  <img src={share} alt="Share" className="w-4 h-4 sm:w-5 sm:h-5" />
                  Export & Share
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                  <Button
                    onClick={handleCopyResults}
                    variant="outline"
                    className="flex items-center justify-center gap-2 w-full sm:w-[350px] h-[40px] sm:h-[36px] font-poppins font-semibold text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-center align-middle rounded-[6px] border"
                  >
                    <img src={copyroi} alt="Copy" className="w-3 h-3 sm:w-4 sm:h-4" />
                    Copy
                  </Button>
                  <Button
                    onClick={handleSaveResults}
                    variant="outline"
                    className="flex items-center justify-center gap-2 w-full sm:w-[350px] h-[40px] sm:h-[36px] font-poppins font-semibold text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-center align-middle rounded-[6px] border"
                  >
                    <img src={saveroi} alt="Save" className="w-3 h-3 sm:w-4 sm:h-4" />
                    Save
                  </Button>
                  <Button
                    onClick={handlePrintResults}
                    variant="outline"
                    className="flex items-center justify-center gap-2 w-full sm:w-[350px] h-[40px] sm:h-[36px] font-poppins font-semibold text-xs sm:text-[14px] leading-[16px] sm:leading-[20px] text-center align-middle rounded-[6px] border"
                  >
                    <img src={printerroi} alt="Print" className="w-3 h-3 sm:w-4 sm:h-4" />
                    Print
                  </Button>
                </div>
                <p className="text-xs sm:text-[14px] text-[#696969] mt-2 sm:mt-3 font-[400] text-center">
                  Save, share, or print your results
                </p>
              </CardContent>
            </Card>

            {/* AI Beta Disclaimer */}
            <div className="mt-3 sm:mt-4 p-2 sm:p-3 rounded-[12px] sm:rounded-[15px] h-[60px] sm:h-[68px] flex items-center justify-center bg-[#FFEEC38C] border border-[#FFD06180]">
              <p className="text-xs sm:text-sm text-amber-700 text-center italic font-[400] leading-[16px] sm:leading-[20px]">
                AI beta - results may vary. Investment calculations are for
                planning purposes only.
              </p>
            </div>
          </CardContent>
        </Card>
        )}
      </div>

      {/* Demo Feedback */}
      {isDemoMode && (
        <DemoFeedback toolName="ROI Calculator" className="mt-6" />
      )}
    </div>
  );
};

export default ROICalculator;
