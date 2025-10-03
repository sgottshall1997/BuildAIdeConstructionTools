import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { BidData2, BidFormData, LaborItem, MaterialItem, PaymentMilestone } from "@/interfaces";
import BasicForm from "@/components/bid-generator/basic-form";
import AdvanceForm from "@/components/bid-generator/advance-form";
import ResultSection from "@/components/bid-generator/result-section";
import ModeToggle from "@/components/bid-generator/mode-toggle";


export default function BidGenerator() {
  const [isAdvancedMode, setIsAdvancedMode] = useState(false);
  const [showResultSection, setShowResultSection] = useState(false);
  const [formData, setFormData] = useState<BidFormData>({
    // Project Details & Context
    projectType: "",
    squareFootage: "",
    yearBuilt: "",
    currentCondition: "",
    specialRequirements: "",

    // Detailed Scope Breakdown
    laborItems: [{ category: "General Labor", hours: 0, rate: 65 }],
    materialItems: [{ type: "", quantity: 0, specs: "", cost: 0 }],
    equipmentRentals: [],
    permitRequirements: [],
    inspectionSchedule: [],

    // Enhanced Cost Structure
    laborRates: { "General": 65, "Skilled": 85, "Specialized": 120 },
    materialMarkup: 15,
    equipmentCost: 0,
    permitFees: 0,
    overheadPercentage: 20,
    profitMargin: 15,

    // Risk & Complexity Factors
    siteAccess: "easy",
    weatherRisk: "low",
    structuralComplexity: 3,
    timelineConstraints: "",
    specialSkills: "",

    // Client & Business Details
    clientName: "",
    clientEmail: "",
    clientPhone: "",
    projectAddress: "",
    companyName: "",
    companyPhone: "",
    companyEmail: "",
    licenseInfo: "",
    insuranceInfo: "",
    warrantyTerms: "",

    // Enhanced Payment Terms
    paymentMilestones: [
      { description: "Project Start", percentage: 25, amount: 0 },
      { description: "50% Complete", percentage: 50, amount: 0 },
      { description: "Final Completion", percentage: 25, amount: 0 }
    ],
    changeOrderTerms: "",
    materialAllowances: "",
    cleanupPolicy: "",
    walkthroughChecklist: "",

    // Professional Presentation
    companyLogo: null,
    customTerms: "",
    projectReferences: "",
    certifications: "",

    // Basic form compatibility
    projectTitle: "",
    location: "",
    projectScope: "",
    estimatedCost: "",
    timelineEstimate: "",
    upfrontPercent: "25",
    midProjectPercent: "50",
    completionPercent: "25",
    legalLanguagePreference: "formal"
  });

  const [bidData, setBidData] = useState<BidData2 | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: string, value: string | number | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const addLaborItem = () => {
    setFormData(prev => ({
      ...prev,
      laborItems: [...prev.laborItems, { category: "", hours: 0, rate: 65 }]
    }));
  };

  const removeLaborItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      laborItems: prev.laborItems.filter((_, i) => i !== index)
    }));
  };

  const updateLaborItem = (index: number, field: keyof LaborItem, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      laborItems: prev.laborItems.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addMaterialItem = () => {
    setFormData(prev => ({
      ...prev,
      materialItems: [...prev.materialItems, { type: "", quantity: 0, specs: "", cost: 0 }]
    }));
  };

  const removeMaterialItem = (index: number) => {
    setFormData(prev => ({
      ...prev,
      materialItems: prev.materialItems.filter((_, i) => i !== index)
    }));
  };

  const updateMaterialItem = (index: number, field: keyof MaterialItem, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      materialItems: prev.materialItems.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const addPaymentMilestone = () => {
    setFormData(prev => ({
      ...prev,
      paymentMilestones: [...prev.paymentMilestones, { description: "", percentage: 0, amount: 0 }]
    }));
  };

  const removePaymentMilestone = (index: number) => {
    setFormData(prev => ({
      ...prev,
      paymentMilestones: prev.paymentMilestones.filter((_, i) => i !== index)
    }));
  };

  const updatePaymentMilestone = (index: number, field: keyof PaymentMilestone, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      paymentMilestones: prev.paymentMilestones.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      )
    }));
  };

  const toggleEquipmentRental = (equipment: string) => {
    setFormData(prev => ({
      ...prev,
      equipmentRentals: prev.equipmentRentals.includes(equipment)
        ? prev.equipmentRentals.filter(item => item !== equipment)
        : [...prev.equipmentRentals, equipment]
    }));
  };

  const togglePermitRequirement = (permit: string) => {
    setFormData(prev => ({
      ...prev,
      permitRequirements: prev.permitRequirements.includes(permit)
        ? prev.permitRequirements.filter(item => item !== permit)
        : [...prev.permitRequirements, permit]
    }));
  };

  const generateBid = async () => {
    // Basic validation
    const requiredFields = isAdvancedMode
      ? ['clientName', 'projectType', 'projectAddress']
      : ['clientName', 'projectTitle', 'location', 'projectScope', 'estimatedCost'];

    const missingFields = requiredFields.filter(field => !formData[field as keyof BidFormData]);

    if (missingFields.length > 0) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields to generate a bid.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    try {
      // Prepare enhanced data for API
      const bidPayload = isAdvancedMode ? {
        // Enhanced mode data
        ...formData,
        clientName: formData.clientName,
        projectTitle: formData.projectType || formData.projectTitle,
        location: formData.projectAddress || formData.location,
        projectScope: formData.specialRequirements || formData.projectScope,
        estimatedCost: calculateTotalCost(),
        timelineEstimate: formData.timelineConstraints || formData.timelineEstimate,
        paymentStructure: formatPaymentMilestones(),
        legalLanguagePreference: formData.legalLanguagePreference,
        isAdvancedBid: true
      } : {
        // Basic mode data (backward compatibility)
        clientName: formData.clientName,
        projectTitle: formData.projectTitle,
        location: formData.location,
        projectScope: formData.projectScope,
        estimatedCost: parseFloat(formData.estimatedCost),
        timelineEstimate: formData.timelineEstimate,
        paymentStructure: `${formData.upfrontPercent}% upfront, ${formData.midProjectPercent}% mid-project, ${formData.completionPercent}% upon completion`,
        legalLanguagePreference: formData.legalLanguagePreference,
        isAdvancedBid: false
      };

      const response = await apiRequest("POST", '/api/generate-bid', bidPayload);

      if (!response.ok) {
        throw new Error("Failed to generate bid");
      }

      const data = await response.json();
      setBidData(data);
      setShowResultSection(true);

      toast({
        title: "Bid Generated Successfully!",
        description: "Your professional bid proposal has been created.",
      });
    } catch (error: any) {
      toast({
        title: "Generation Failed",
        description: error?.message || "Unable to generate bid. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const calculateTotalCost = () => {
    const laborTotal = formData.laborItems.reduce((sum, item) => sum + (item.hours * item.rate), 0);
    const materialTotal = formData.materialItems.reduce((sum, item) => sum + item.cost, 0);
    const materialWithMarkup = materialTotal * (1 + formData.materialMarkup / 100);
    const subtotal = laborTotal + materialWithMarkup + formData.equipmentCost + formData.permitFees;
    const withOverhead = subtotal * (1 + formData.overheadPercentage / 100);
    const finalTotal = withOverhead * (1 + formData.profitMargin / 100);
    return finalTotal;
  };

  const formatPaymentMilestones = () => {
    return formData.paymentMilestones
      .map(milestone => `${milestone.percentage}% - ${milestone.description}`)
      .join(', ');
  };

  return (
    <div className="bg-white px-2 sm:px-4">


      {/* Header */}
      <div className="space-y-1 pt-4 sm:pt-[28px] pl-3 sm:pl-[30px]">
        <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-darkGray">Professional Bid Generator</h1>
        <p className="text-sm sm:text-base text-dimGray">
          Create comprehensive, professional bid proposals with detailed cost breakdowns and AI-powered insights.
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="flex justify-center">
        <ModeToggle value={isAdvancedMode} setIsAdvancedMode={setIsAdvancedMode} />
      </div>

      <div className="gap-4 sm:gap-6">
        {!isAdvancedMode ? (
          // Basic Mode Form
          <BasicForm
            formData={formData}
            handleInputChange={handleInputChange}
            generateBid={generateBid}
            isGenerating={isGenerating}
          />
        ) : (
          <AdvanceForm
            formData={formData}
            removePaymentMilestone={removePaymentMilestone}
            isGenerating={isGenerating}
            generateBid={generateBid}
            handleInputChange={handleInputChange}
            addLaborItem={addLaborItem}
            updateLaborItem={updateLaborItem}
            updatePaymentMilestone={updatePaymentMilestone}
            addPaymentMilestone={addPaymentMilestone}
            togglePermitRequirement={togglePermitRequirement}
            calculateTotalCost={calculateTotalCost}
            toggleEquipmentRental={toggleEquipmentRental}
            updateMaterialItem={updateMaterialItem}
            removeMaterialItem={removeMaterialItem}
            removeLaborItem={removeLaborItem}
            addMaterialItem={addMaterialItem}
          />
        )}

        {/* Results Section */}
        {showResultSection && <ResultSection bidData={bidData} />}
      </div>
    </div>
  );
}