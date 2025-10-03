import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  DollarSign,
  FileText,
  Minus,
  Plus,
  Settings,
  Trash2,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Separator } from "@/components/ui/separator";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DetailedScopeBreakdown from "./detailed-scope-breakdown";
import { CustomButton } from "../custom-button";
import { fileblue, dollarbid, pic } from "@/assets/svg";

const AdvanceForm = ({
  formData,
  removePaymentMilestone,
  isGenerating,
  generateBid,
  handleInputChange,
  addLaborItem,
  updateLaborItem,
  updatePaymentMilestone,
  addPaymentMilestone,
  togglePermitRequirement,
  calculateTotalCost,
  toggleEquipmentRental,
  updateMaterialItem,
  removeMaterialItem,
  removeLaborItem,
  addMaterialItem,
}: any) => {
    const [activePage, setActivePage] = useState(1);
    const totalPages = 4; // you can make this dynamic if needed

    const handleNext = () => {
        setActivePage((prevPage) => Math.min(prevPage + 1, totalPages));
    };

    const handleBack = () => {
        setActivePage((prevPage) => Math.max(prevPage - 1, 1));
    };

  const cardClass = `rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]`;
    const cardTitle = `flex items-center gap-2 text-darkGray text-base sm:text-[20px]`;
    return (
    <>
      {activePage === 1 ? (
                    <>
                        {/* 🧾 Project Details & Context */}
          <Card className={`${cardClass} px-4 sm:px-6 pt-4 sm:pt-6 pb-8 sm:pb-[55px] mb-8 sm:mb-[55px]`}>
                            <CardHeader>
                                <CardTitle className={cardTitle}>
                <img src={fileblue} alt="" className="w-5 h-5 sm:w-[24px] sm:h-[24px] "/>
                                    Project Details & Context
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                  <Label className="form-label" htmlFor="projectType">
                    Project Type *
                  </Label>
                  <Select
                    value={formData.projectType}
                    onValueChange={(value) =>
                      handleInputChange("projectType", value)
                    }
                  >
                    <SelectTrigger className="placeholder:text-[#696969]/50">
                                                <SelectValue placeholder="Select project type" />
                                            </SelectTrigger>
                                            <SelectContent>
                      <SelectItem value="kitchen">
                        Kitchen Renovation
                      </SelectItem>
                      <SelectItem value="bathroom">
                        Bathroom Renovation
                      </SelectItem>
                                                <SelectItem value="addition">Home Addition</SelectItem>
                      <SelectItem value="whole-house">
                        Whole House Renovation
                      </SelectItem>
                                                <SelectItem value="exterior">Exterior Work</SelectItem>
                      <SelectItem value="basement">
                        Basement Finishing
                      </SelectItem>
                      <SelectItem value="commercial">
                        Commercial Project
                      </SelectItem>
                                                <SelectItem value="custom">Custom Project</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                  <Label className="form-label" htmlFor="squareFootage">
                    Square Footage
                  </Label>
                                        <Input
                                            id="squareFootage"
                                            type="number"
                                            value={formData.squareFootage}
                    onChange={(e) =>
                      handleInputChange("squareFootage", e.target.value)
                    }
                                            placeholder="1500"
                                        />
                                    </div>
                                </div>

                                <div>
                <Label className="form-label" htmlFor="yearBuilt">
                  Year Built
                </Label>
                                    <Input
                                        id="yearBuilt"
                                        type="number"
                                        value={formData.yearBuilt}
                  onChange={(e) =>
                    handleInputChange("yearBuilt", e.target.value)
                  }
                                        placeholder="1985"
                                    />
                                </div>

                                <div>
                <Label className="form-label" htmlFor="currentCondition">
                  Current Condition Assessment
                </Label>
                                    <Textarea
                                        id="currentCondition"
                                        value={formData.currentCondition}
                  onChange={(e) =>
                    handleInputChange("currentCondition", e.target.value)
                  }
                                        placeholder="Describe the current state of the project area..."
                                        rows={3}
                  className="h-[120px] sm:h-[146px] p-3 mt-1"
                                    />
                                </div>

                                <div>
                <Label className="form-label" htmlFor="specialRequirements">
                  Special Requirements or Constraints
                </Label>
                                    <Textarea
                                        id="specialRequirements"
                                        value={formData.specialRequirements}
                  onChange={(e) =>
                    handleInputChange("specialRequirements", e.target.value)
                  }
                                        placeholder="Any special requirements, constraints, or considerations..."
                                        rows={3}
                  className="h-[120px] sm:h-[146px] p-3 mt-1"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* 📋 Detailed Scope Breakdown */}
                        <DetailedScopeBreakdown
                            formData={formData}
                            updateMaterialItem={updateMaterialItem}
                            removeMaterialItem={removeMaterialItem}
                            toggleEquipmentRental={toggleEquipmentRental}
                            togglePermitRequirement={togglePermitRequirement}
                            addMaterialItem={addMaterialItem}
                            removeLaborItem={removeLaborItem}
                            updateLaborItem={updateLaborItem}
                            addLaborItem={addLaborItem}
                        />
                    </>
                ) : activePage === 2 ? (
                    <>
                        {/* 💲 Enhanced Cost Structure */}
          <Card className={`${cardClass} px-4 sm:px-6 pt-4 sm:pt-6 pb-8 sm:pb-[55px] mb-8 sm:mb-[55px]`}>
                            <CardHeader>
                                <CardTitle className={cardTitle}>
                <img src={dollarbid} alt="Dollar Sign" className="w-5 h-5 sm:w-6 sm:h-6 text-royalBlue" />
                                    Enhanced Cost Structure
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                  <Label className="form-label" htmlFor="materialMarkup">
                    Material Markup (%)
                  </Label>
                                        <Input
                                            id="materialMarkup"
                                            type="number"
                                            value={formData.materialMarkup}
                    onChange={(e) =>
                      handleInputChange(
                        "materialMarkup",
                        parseFloat(e.target.value) || 0
                      )
                    }
                                            placeholder="15"
                                        />
                                    </div>
                                    <div>
                  <Label className="form-label" htmlFor="equipmentCost">
                    Equipment Rental Cost ($)
                  </Label>
                                        <Input
                                            id="equipmentCost"
                                            type="number"
                                            value={formData.equipmentCost}
                    onChange={(e) =>
                      handleInputChange(
                        "equipmentCost",
                        parseFloat(e.target.value) || 0
                      )
                    }
                                            placeholder="2500"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                  <Label className="form-label" htmlFor="permitFees">
                    Permit & Inspection Fees ($)
                  </Label>
                                        <Input
                                            id="permitFees"
                                            type="number"
                                            value={formData.permitFees}
                    onChange={(e) =>
                      handleInputChange(
                        "permitFees",
                        parseFloat(e.target.value) || 0
                      )
                    }
                                            placeholder="1200"
                                        />
                                    </div>
                                    <div>
                  <Label className="form-label" htmlFor="overheadPercentage">
                    Overhead Percentage (%)
                  </Label>
                                        <Input
                                            id="overheadPercentage"
                                            type="number"
                                            value={formData.overheadPercentage}
                    onChange={(e) =>
                      handleInputChange(
                        "overheadPercentage",
                        parseFloat(e.target.value) || 0
                      )
                    }
                                            placeholder="20"
                                        />
                                    </div>
                                </div>

                                <div>
                <Label className="form-label" htmlFor="profitMargin">
                  Profit Margin (%)
                </Label>
                                    <Input
                                        id="profitMargin"
                                        type="number"
                                        value={formData.profitMargin}
                  onChange={(e) =>
                    handleInputChange(
                      "profitMargin",
                      parseFloat(e.target.value) || 0
                    )
                  }
                                        placeholder="15"
                                    />
                                </div>

                                <div className="text-base sm:text-lg font-semibold text-darkGray mt-6 sm:mt-[30px]">
                                    Calculated Total: ${calculateTotalCost().toLocaleString()}
                                </div>
                            </CardContent>
                        </Card>

                        {/* ⚠️ Risk & Complexity Factors */}
          <Card className={`${cardClass} px-4 sm:px-6 pt-4 sm:pt-6 pb-8 sm:pb-[55px] mb-8 sm:mb-[55px]`}>
                            <CardHeader>
                                <CardTitle className={cardTitle}>
                                    <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-royalBlue" />
                                    Risk & Complexity Factors
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                  <Label className="form-label" htmlFor="siteAccess">
                    Site Access Difficulty
                  </Label>
                  <Select
                    value={formData.siteAccess}
                    onValueChange={(value) =>
                      handleInputChange("siteAccess", value)
                    }
                  >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="easy">Easy</SelectItem>
                                                <SelectItem value="medium">Medium</SelectItem>
                                                <SelectItem value="hard">Hard</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                  <Label className="form-label" htmlFor="weatherRisk">
                    Weather/Seasonal Risk
                  </Label>
                  <Select
                    value={formData.weatherRisk}
                    onValueChange={(value) =>
                      handleInputChange("weatherRisk", value)
                    }
                  >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                      <SelectItem value="easy">Easy</SelectItem>
                                                <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="hard">Hard</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div>
                <Label className="form-label" htmlFor="structuralComplexity">
                  Structural Complexity (1-5)
                </Label>
                                    <Slider
                                        value={[formData.structuralComplexity]}
                  onValueChange={(value) =>
                    handleInputChange("structuralComplexity", value[0])
                  }
                                        max={5}
                                        min={1}
                                        step={1}
                                        className="mt-2"
                                    />
                                    <div className="text-sm text-gray-500 mt-1">
                                        Current: {formData.structuralComplexity}/5
                                    </div>
                                </div>

                                <div>
                <Label className="form-label" htmlFor="timelineConstraints">
                  Timeline Constraints
                </Label>
                                    <Textarea
                                        id="timelineConstraints"
                                        value={formData.timelineConstraints}
                  onChange={(e) =>
                    handleInputChange("timelineConstraints", e.target.value)
                  }
                                        placeholder="Any deadline pressures or scheduling constraints..."
                                        rows={2}
                  className="h-[100px] sm:h-[140px]"
                                    />
                                </div>

                                <div>
                <Label className="form-label" htmlFor="specialSkills">
                  Special Skill Requirements
                </Label>
                                    <Textarea
                                        id="specialSkills"
                                        value={formData.specialSkills}
                  onChange={(e) =>
                    handleInputChange("specialSkills", e.target.value)
                  }
                                        placeholder="Any specialized skills or certifications required..."
                                        rows={2}
                  className="h-[100px] sm:h-[140px]"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </>
                ) : activePage === 3 ? (
                    <>
                        {/* 👤 Client & Business Details */}
          <Card className={`${cardClass} px-4 sm:px-6 pt-4 sm:pt-6 pb-8 sm:pb-[55px] mb-8 sm:mb-[55px]`}>
                            <CardHeader>
                                <CardTitle className={cardTitle}>
                                    <User className="w-5 h-5 sm:w-6 sm:h-6 text-royalBlue" />
                                    Client & Business Details
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div>
                  <Label className="form-label" htmlFor="clientName">
                    Client Name *
                  </Label>
                                        <Input
                                            id="clientName"
                                            value={formData.clientName}
                    onChange={(e) =>
                      handleInputChange("clientName", e.target.value)
                    }
                                            placeholder="John Smith"
                                        />
                                    </div>
                                    <div>
                  <Label className="form-label" htmlFor="clientEmail">
                    Client Email
                  </Label>
                                        <Input
                    id="clientName"
                                            type="email"
                                            value={formData.clientEmail}
                    onChange={(e) =>
                      handleInputChange("clientEmail", e.target.value)
                    }
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    <div>
                  <Label className="form-label" htmlFor="clientPhone">
                    Client Phone
                  </Label>
                                        <Input
                                            id="clientPhone"
                                            value={formData.clientPhone}
                    onChange={(e) =>
                      handleInputChange("clientPhone", e.target.value)
                    }
                                            placeholder="(555) 123-4567"
                                        />
                                    </div>
                                </div>

                                <div>
                <Label className="form-label" htmlFor="projectAddress">
                  Project Address *
                </Label>
                                    <Input
                                        id="projectAddress"
                                        value={formData.projectAddress}
                  onChange={(e) =>
                    handleInputChange("projectAddress", e.target.value)
                  }
                                        placeholder="123 Main Street, Austin, TX 78701"
                                    />
                                </div>

                                <Separator />

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    <div>
                  <Label className="form-label" htmlFor="companyName">
                    Company Name
                  </Label>
                                        <Input
                                            id="companyName"
                                            value={formData.companyName}
                    onChange={(e) =>
                      handleInputChange("companyName", e.target.value)
                    }
                                            placeholder="ABC Construction"
                                        />
                                    </div>
                                    <div>
                  <Label className="form-label" htmlFor="companyPhone">
                    Company Phone
                  </Label>
                                        <Input
                                            id="companyPhone"
                                            value={formData.companyPhone}
                    onChange={(e) =>
                      handleInputChange("companyPhone", e.target.value)
                    }
                                            placeholder="(555) 987-6543"
                                        />
                                    </div>
                                    <div>
                  <Label className="form-label" htmlFor="companyEmail">
                    Company Email
                  </Label>
                                        <Input
                                            id="companyEmail"
                                            type="email"
                                            value={formData.companyEmail}
                    onChange={(e) =>
                      handleInputChange("companyEmail", e.target.value)
                    }
                                            placeholder="info@abcconstruction.com"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                  <Label className="form-label" htmlFor="licenseInfo">
                    License Information
                  </Label>
                                        <Input
                                            id="licenseInfo"
                                            value={formData.licenseInfo}
                    onChange={(e) =>
                      handleInputChange("licenseInfo", e.target.value)
                    }
                                            placeholder="License #12345"
                                        />
                                    </div>
                                    <div>
                  <Label className="form-label" htmlFor="insuranceInfo">
                    Insurance Information
                  </Label>
                                        <Input
                                            id="insuranceInfo"
                                            value={formData.insuranceInfo}
                    onChange={(e) =>
                      handleInputChange("insuranceInfo", e.target.value)
                    }
                                            placeholder="$2M General Liability"
                                        />
                                    </div>
                                </div>

                                <div>
                <Label className="form-label" htmlFor="warrantyTerms">
                  Warranty Terms
                </Label>
                                    <Textarea
                                        id="warrantyTerms"
                                        value={formData.warrantyTerms}
                  onChange={(e) =>
                    handleInputChange("warrantyTerms", e.target.value)
                  }
                                        placeholder="1-year warranty on workmanship, manufacturer warranty on materials..."
                                        rows={2}
                  className="h-[100px] sm:h-[140px]"
                                    />
                                </div>
                            </CardContent>
                        </Card>

                        {/* 💳 Enhanced Payment Terms */}
          <Card className={`${cardClass} px-4 sm:px-6 pt-4 sm:pt-6 pb-8 sm:pb-[55px] mb-8 sm:mb-[55px]`}>
                            <CardHeader>
                                <CardTitle className={cardTitle}>
                                    <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-royalBlue" />
                                    Enhanced Payment Terms
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                  <Label className="text-base font-medium text-darkGray">
                    Payment Milestones
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addPaymentMilestone}
                  >
                                            <Plus className="w-4 h-4 mr-1" />
                                            Add Milestone
                                        </Button>
                                    </div>
                                    <div className="space-y-3">
                  {formData.paymentMilestones.map(
                    (milestone: any, index: any) => (
                      <div
                        key={index}
                        className="grid md:grid-cols-[repeat(2,1fr)_auto]  gap-3 items-center"
                      >
                                                <Input
                                                    placeholder="Description"
                                                    value={milestone.description}
                          onChange={(e) =>
                            updatePaymentMilestone(
                              index,
                              "description",
                              e.target.value
                            )
                          }
                                                />
                                                <Input
                                                    type="number"
                                                    placeholder="Percentage"
                                                    value={milestone.percentage}
                          onChange={(e) =>
                            updatePaymentMilestone(
                              index,
                              "percentage",
                              parseInt(e.target.value) || 0
                            )
                          }
                                                />
                                                {/* <div className="text-sm text-gray-500">
                                        ${((milestone.percentage / 100) * calculateTotalCost()).toLocaleString()}
                                    </div> */}

                                                <div className="flex gap-2">
                                                    <Button
                                                        className="bg-[#FF0000]/20 px-[18px] py-[10px] h-[44px]"
                                                        type="button"
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => removePaymentMilestone(index)}
                                                    >
                                                        <Trash2 className="w-4 h-4 text-[#FF0000]" />
                                                    </Button>
                                                </div>
                                            </div>
                    )
                  )}
                                    </div>
                                </div>

                                <div>
                <Label className="form-label" htmlFor="changeOrderTerms">
                  Change Order Terms
                </Label>
                                    <Textarea
                                        id="changeOrderTerms"
                                        value={formData.changeOrderTerms}
                  onChange={(e) =>
                    handleInputChange("changeOrderTerms", e.target.value)
                  }
                                        placeholder="Change orders must be approved in writing prior to work..."
                                        rows={2}
                  className="h-[100px] sm:h-[140px]"
                                    />
                                </div>

                                <div>
                <Label className="form-label" htmlFor="materialAllowances">
                  Material Allowances / Finish Selections
                </Label>
                                    <Textarea
                                        id="materialAllowances"
                                        value={formData.materialAllowances}
                  onChange={(e) =>
                    handleInputChange("materialAllowances", e.target.value)
                  }
                                        placeholder="Flooring allowance: $8/sq ft, Cabinet allowance: $15,000..."
                                        rows={2}
                  className="h-[100px] sm:h-[140px]"
                                    />
                                </div>

                                <div>
                <Label className="form-label" htmlFor="cleanupPolicy">
                  Cleanup/Disposal Policy
                </Label>
                                    <Textarea
                                        id="cleanupPolicy"
                                        value={formData.cleanupPolicy}
                  onChange={(e) =>
                    handleInputChange("cleanupPolicy", e.target.value)
                  }
                                        placeholder="Daily cleanup included, final deep clean upon completion..."
                                        rows={2}
                  className="h-[100px] sm:h-[140px]"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </>
                ) : (
        <Card className={`${cardClass} px-4 sm:px-6 pt-4 sm:pt-6 pb-8 sm:pb-[55px] mb-8 sm:mb-[55px]`}>
                        <CardHeader>
                            <CardTitle className={cardTitle}>
              <img src={pic} alt="File" className="w-5 h-5 sm:w-6 sm:h-6" />
                                Professional Presentation
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
              <Label className="form-label" htmlFor="customTerms">
                Custom Terms & Conditions
              </Label>
                                <Textarea
                                    id="customTerms"
                                    value={formData.customTerms}
                onChange={(e) =>
                  handleInputChange("customTerms", e.target.value)
                }
                                    placeholder="Additional terms and conditions specific to this project..."
                                    rows={3}
                className="h-[100px] sm:h-[140px]"
                                />
                            </div>

                            <div>
              <Label className="form-label" htmlFor="projectReferences">
                Past Project References
              </Label>
                                <Textarea
                                    id="projectReferences"
                                    value={formData.projectReferences}
                onChange={(e) =>
                  handleInputChange("projectReferences", e.target.value)
                }
                                    placeholder="Similar project references or portfolio highlights..."
                                    rows={3}
                className="h-[100px] sm:h-[140px]"
                                />
                            </div>

                            <div>
              <Label className="form-label" htmlFor="certifications">
                Certifications / Licenses
              </Label>
                                <Textarea
                                    id="certifications"
                                    value={formData.certifications}
                onChange={(e) =>
                  handleInputChange("certifications", e.target.value)
                }
                                    placeholder="Professional certifications, trade licenses, awards..."
                                    rows={2}
                className="h-[100px] sm:h-[140px]"
                                />
                            </div>
                        </CardContent>
                    </Card>
      )}

            <div>
        {activePage === 4 ? (
          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6 sm:mt-10">
                            <CustomButton
              variant="outlined"
                                onClick={handleBack}
                                className="w-full sm:w-[125px] gap-2 rounded-[12px] sm:rounded-[14px] flex items-center justify-center h-12 sm:h-14 text-sm sm:text-lg"
                            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                                Back
                            </CustomButton>

                            <Button
                                onClick={generateBid}
                                disabled={isGenerating}
              className="w-full sm:w-fit rounded-[12px] sm:rounded-[14px] h-[48px] sm:h-[54px] px-6 sm:px-8 text-sm sm:text-[16px] bg-royalBlue hover:bg-royalBlue hover:opacity-90"
                            >
              {isGenerating
                ? "Generating Professional Bid..."
                : "Generate Advanced Professional Bid"}
                            </Button>
                        </div>
                    ) : (
          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6 sm:mt-10">
                            <CustomButton
              variant="outlined"
                                onClick={handleBack}
                                className="w-full sm:w-[125px] gap-2 rounded-[12px] sm:rounded-[14px] flex items-center justify-center h-12 sm:h-14 text-sm sm:text-lg"
                            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                                Back
                            </CustomButton>

                            <Button
                                disabled={activePage == totalPages}
                                onClick={handleNext}
                                className="w-full sm:w-fit rounded-[12px] sm:rounded-[14px] h-[48px] sm:h-12 px-6 sm:px-8 flex items-center justify-center text-sm sm:text-lg bg-royalBlue hover:bg-royalBlue hover:opacity-90"
                            >
                                Next
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                            </Button>
                        </div>
        )}
            </div>
    </>
  );
};

export default AdvanceForm;
