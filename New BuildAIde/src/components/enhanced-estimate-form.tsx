import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Calculator, Sparkles } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import EnhancedEstimateDisplay from "./enhanced-estimate-display";
import InteractiveCostBreakdownEnhanced from "./interactive-cost-breakdown-enhanced";
import CostBreakdownChartEnhanced from "./cost-breakdown-chart-enhanced";
import AIRiskAssessmentEnhanced from "./ai-risk-assessment-enhanced";
import SimilarProjectsEnhanced from "./similar-projects-enhanced";
import { useToast } from "@/hooks/use-toast";
import starsestimator from "../assets/svg/starsestimator.svg";

export default function EnhancedEstimateForm() {
  const [formData, setFormData] = useState({
    userInput: "",
    area: "",
    materialQuality: "",
    timeline: "",
    zipCode: "",
    needsPermits: false,
    permitTypes: "",
    needsEquipment: false,
    equipmentTypes: "",
    laborRate: "",
    siteAccessDifficulty: "",
    requiresInsurance: false,
    buildingType: "",
    projectUrgency: "",
  });

  const [estimate, setEstimate] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await apiRequest("POST", "/api/enhanced-estimate", {
        userInput: formData.userInput,
        area: formData.area ? Number(formData.area) : undefined,
        materialQuality: formData.materialQuality || undefined,
        timeline: formData.timeline || undefined,
        zipCode: formData.zipCode || undefined,
        needsPermits: formData.needsPermits,
        permitTypes: formData.permitTypes || undefined,
        needsEquipment: formData.needsEquipment,
        equipmentTypes: formData.equipmentTypes || undefined,
        laborRate: formData.laborRate ? Number(formData.laborRate) : undefined,
        siteAccessDifficulty: formData?.siteAccessDifficulty || "medium",
        requiresInsurance: formData?.requiresInsurance || false,
        buildingType: formData?.buildingType || "single-family",
        projectUrgency: formData?.projectUrgency || "low",
      });

      const data = await response.json();
      setEstimate(data.estimate);
    } catch (error: any) {
      console.error("Error generating enhanced estimate:", error);
      toast({
        title: "Error",
        description:
          error.message || "Failed to generate estimate. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  if (estimate) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl text-darkGray font-bold">
            Enhanced Project Estimate
          </h2>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => setEstimate(null)}
              className="flex items-center gap-2"
            >
              <Calculator className="w-4 h-4" />
              Edit Inputs
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setEstimate(null);
                setFormData({
                  userInput: "",
                  area: "",
                  materialQuality: "",
                  timeline: "",
                  zipCode: "",
                  needsPermits: false,
                  permitTypes: "",
                  needsEquipment: false,
                  equipmentTypes: "",
                  laborRate: "",
                  siteAccessDifficulty: "",
                  requiresInsurance: false,
                  buildingType: "",
                  projectUrgency: "",
                });
              }}
              className="flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              New Estimate
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          <EnhancedEstimateDisplay
            estimate={estimate}
            projectDetails={{
              area: formData.area ? Number(formData.area) : undefined,
              timeline: formData.timeline,
            }}
          />

          {/* Interactive Cost Analysis */}
          <InteractiveCostBreakdownEnhanced estimate={estimate} />

          {/* Visual Cost Breakdown */}
          <CostBreakdownChartEnhanced estimate={estimate} />

          {/* AI Risk Assessment */}
          <AIRiskAssessmentEnhanced estimate={estimate} />

          {/* Similar Projects */}
          <SimilarProjectsEnhanced estimate={estimate} />
        </div>
      </div>
    );
  }

  return (
    <Card className="w-full border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826] mb-8 sm:mb-[51px]">
      <CardHeader className="p-4 sm:p-6">
        <CardTitle className="flex items-center gap-2 text-base sm:text-lg md:text-xl text-[#2A2A2A] font-semibold">
          <img src={starsestimator} alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
          AI Project Estimator
        </CardTitle>
        <p className="text-xs sm:text-sm text-dimGray dark:text-gray-400 mt-2 sm:mt-[7px]">
          Get a comprehensive cost breakdown with detailed labor hours,
          materials, permits, and more.
        </p>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Project Description */}
          <div className="space-y-2">
            <Label
              htmlFor="userInput"
              className="text-xs sm:text-sm font-medium text-darkGray"
            >
              Project Description *
            </Label>
            <Textarea
              id="userInput"
              placeholder="Describe your project in detail... e.g., 'I want to remodel a 350 sq ft kitchen with mid-level finishes, including new cabinets, countertops, flooring, and electrical work'"
              value={formData.userInput}
              onChange={(e) => handleInputChange("userInput", e.target.value)}
              className="min-h-[120px] sm:min-h-[146px] border border-[#E5E5E5] bg-ghostWhite text-sm"
              required
            />
          </div>

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="space-y-2">
              <Label htmlFor="area" className="text-xs sm:text-sm font-medium">
                Area (sq ft)
              </Label>
              <Input
                id="area"
                type="number"
                placeholder="350"
                className="bg-ghostWhite text-sm"
                value={formData.area}
                onChange={(e) => handleInputChange("area", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="materialQuality" className="text-xs sm:text-sm font-medium">
                Material Quality
              </Label>
              <Select
                onValueChange={(value) =>
                  handleInputChange("materialQuality", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select quality level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="budget">Budget</SelectItem>
                  <SelectItem value="standard">Standard</SelectItem>
                  <SelectItem value="mid-range">Mid-Range</SelectItem>
                  <SelectItem value="premium">Premium</SelectItem>
                  <SelectItem value="luxury">Luxury</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeline" className="text-sm font-medium">
                Timeline
              </Label>
              <Input
                id="timeline"
                className="bg-ghostWhite"
                placeholder="e.g., 4-6 weeks, 32 hours, ASAP"
                value={formData.timeline}
                onChange={(e) => handleInputChange("timeline", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="zipCode" className="text-sm font-medium">
                ZIP Code
              </Label>
              <Input
                id="zipCode"
                className="bg-ghostWhite"
                placeholder="20814"
                value={formData.zipCode}
                onChange={(e) => handleInputChange("zipCode", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="laborRate" className="text-sm font-medium">
                Labor Rate ($/hour)
              </Label>
              <Input
                id="laborRate"
                className="bg-ghostWhite"
                type="number"
                placeholder="25"
                value={formData.laborRate}
                onChange={(e) => handleInputChange("laborRate", e.target.value)}
              />
            </div>

            {/* Project Urgency */}
            <div className="space-y-2">
              <Label htmlFor="projectUrgency">Project Urgency</Label>
              <Select
                onValueChange={(value) =>
                  handleInputChange("projectUrgency", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select urgency level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {/* Site Access Difficulty */}
            <div className="space-y-2">
              <Label htmlFor="siteAccessDifficulty">
                Site Access Difficulty
              </Label>
              <Select
                onValueChange={(value) =>
                  handleInputChange("siteAccessDifficulty", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select difficulty level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="difficult">Difficult</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Building Type */}
            <div className="space-y-2">
              <Label htmlFor="buildingType">Building Type</Label>
              <Select
                onValueChange={(value) =>
                  handleInputChange("buildingType", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select building type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="single-family">Single-Family</SelectItem>
                  <SelectItem value="multi-family">Multi-Family</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="mixed-use">Mixed-Use</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Project Requirements */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium text-darkGray dark:text-gray-100">
              Project Requirements
            </h3>

            {/* Permits & Fees */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="needsPermits"
                  className="border border-lightGray data-[state=checked]:bg-royalBlue data-[state=checked]:text-white"
                  checked={formData.needsPermits}
                  onCheckedChange={(checked) =>
                    handleInputChange("needsPermits", checked === true)
                  }
                />
                <Label htmlFor="needsPermits" className="text-sm text-dimGray">
                  This project requires permits or fees
                </Label>
              </div>

              {formData.needsPermits && (
                <div className="ml-6 space-y-2">
                  <Label htmlFor="permitTypes" className="text-sm font-medium">
                    Permit Types (optional)
                  </Label>
                  <Input
                    id="permitTypes"
                    className="bg-ghostWhite"
                    placeholder="e.g., Building permit, Electrical permit, Plumbing permit"
                    value={formData.permitTypes}
                    onChange={(e) =>
                      handleInputChange("permitTypes", e.target.value)
                    }
                  />
                </div>
              )}
            </div>

            {/* Requires Insurance Certificate */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="requiresInsurance"
                  className={`border border-lightGray data-[state=checked]:bg-royalBlue data-[state=checked]:text-white`}
                  checked={formData.requiresInsurance}
                  onCheckedChange={(checked) =>
                    handleInputChange("requiresInsurance", checked === true)
                  }
                />

                <Label
                  htmlFor="requiresInsurance"
                  className="text-sm text-dimGray"
                >
                  This project requires an insurance certificate
                </Label>
              </div>
            </div>

            {/* Equipment & Overhead */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="needsEquipment"
                  className={`border border-lightGray data-[state=checked]:bg-royalBlue data-[state=checked]:text-white`}
                  checked={formData.needsEquipment}
                  onCheckedChange={(checked) =>
                    handleInputChange("needsEquipment", checked === true)
                  }
                />
                <Label
                  htmlFor="needsEquipment"
                  className="text-sm text-dimGray"
                >
                  This project requires special equipment or overhead costs
                </Label>
              </div>

              {formData.needsEquipment && (
                <div className="ml-6 space-y-2">
                  <Label
                    htmlFor="equipmentTypes"
                    className="text-sm font-medium"
                  >
                    Equipment Types (optional)
                  </Label>
                  <Input
                    id="equipmentTypes"
                    className="bg-ghostWhite"
                    placeholder="e.g., Scaffolding, Concrete mixer, Dumpster rental"
                    value={formData.equipmentTypes}
                    onChange={(e) =>
                      handleInputChange("equipmentTypes", e.target.value)
                    }
                  />
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isLoading || !formData.userInput.trim()}
            className="w-full h-[48px] sm:h-[54px] flex items-center gap-2 bg-royalBlue mb-6 sm:mb-[43px] hover:bg-royalBlue duration-800 rounded-[12px] sm:rounded-[14px] transition-all hover:opacity-90 px-6 sm:px-9 py-3 sm:py-[15px] text-sm sm:text-base"
          >
            {isLoading
              ? "Generating Enhanced Estimate..."
              : "Generate Enhanced Estimate"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
