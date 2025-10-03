import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const BasicForm = ({ formData, handleInputChange, generateBid, isGenerating }: any) => {
    return (
        <Card className='px-4 sm:px-6 pt-4 sm:pt-6 mb-8 sm:mb-[55px] rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]'>
            <CardHeader className='mb-6 sm:mb-[30px]'>
                <CardTitle className="flex items-center gap-2 text-darkGray text-base sm:text-[20px]">
                    <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
                    Basic Bid Information
                </CardTitle>
                <p className='text-sm sm:text-base text-dimGray'>Get a comprehensive cost breakdown with detailed labor hours, materials, permits, and more.</p>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <Label className='form-label' htmlFor="clientName">Client Name *</Label>
                        <Input
                            id="clientName"
                            value={formData.clientName}
                            onChange={(e) => handleInputChange("clientName", e.target.value)}
                            placeholder="Enter name"
                        />
                    </div>
                    <div>
                        <Label className='form-label' htmlFor="projectTitle">Project Title *</Label>
                        <Input
                            id="projectTitle"
                            value={formData.projectTitle}
                            onChange={(e) => handleInputChange("projectTitle", e.target.value)}
                            placeholder="Enter Title"
                        />
                    </div>
                </div>

                <div>
                    <Label className='form-label' htmlFor="location">Location *</Label>
                    <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        placeholder="Austin, TX"
                    />
                </div>

                <div>
                    <Label className='form-label' htmlFor="projectScope">Project Scope *</Label>
                    <Textarea
                        id="projectScope"
                        value={formData.projectScope}
                        onChange={(e) => handleInputChange("projectScope", e.target.value)}
                        placeholder="Describe your project scope in detail...e.g, I want to remodel.."
                        rows={3}
                        className='h-[120px] sm:h-[146px] p-3'
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <Label className='form-label' htmlFor="estimatedCost">Estimated Cost ($) *</Label>
                        <Input
                            id="estimatedCost"
                            type="number"
                            value={formData.estimatedCost}
                            onChange={(e) => handleInputChange("estimatedCost", e.target.value)}
                            placeholder="350"
                        />
                    </div>
                    <div>
                        <Label className='form-label' htmlFor="timelineEstimate">Timeline Estimate *</Label>
                        <Input
                            id="timelineEstimate"
                            value={formData.timelineEstimate}
                            onChange={(e) => handleInputChange("timelineEstimate", e.target.value)}
                            placeholder="e.g., 48 hours, 6 weeks, 3 months"
                        />
                    </div>
                </div>

                <div>
                    <Label className='text-base sm:text-lg text-[#081722] font-semibold'>Payment Structure</Label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
                        <div>
                            <Label htmlFor="upfrontPercent" className='form-label'>% Upfront</Label>
                            <Input
                                id="upfrontPercent"
                                type="number"
                                min="0"
                                max="100"
                                value={formData.upfrontPercent}
                                onChange={(e) => handleInputChange("upfrontPercent", e.target.value)}
                                placeholder="25"
                            />
                        </div>
                        <div>
                            <Label className='form-label' htmlFor="midProjectPercent" >% Mid-Project</Label>
                            <Input
                                id="midProjectPercent"
                                type="number"
                                min="0"
                                max="100"
                                value={formData.midProjectPercent}
                                onChange={(e) => handleInputChange("midProjectPercent", e.target.value)}
                                placeholder="50"
                            />
                        </div>
                        <div>
                            <Label htmlFor="completionPercent" className='form-label'>% Upon Completion</Label>
                            <Input
                                id="completionPercent"
                                type="number"
                                min="0"
                                max="100"
                                value={formData.completionPercent}
                                onChange={(e) => handleInputChange("completionPercent", e.target.value)}
                                placeholder="25"
                            />
                        </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                        Total: {parseInt(formData.upfrontPercent || "0") + parseInt(formData.midProjectPercent || "0") + parseInt(formData.completionPercent || "0")}%
                    </p>
                </div>

                <div>
                    <Label className='form-label' htmlFor="legalLanguagePreference">Legal Language Style</Label>
                    <Select
                        value={formData.legalLanguagePreference}
                        onValueChange={(value) => handleInputChange("legalLanguagePreference", value)}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Select language style" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="formal">Formal (Traditional contract language)</SelectItem>
                            <SelectItem value="casual">Casual (Friendly, approachable tone)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                <Button
                    onClick={generateBid}
                    disabled={isGenerating}
                    className="w-full h-[48px] sm:h-[54px] mt-6 sm:mt-[40px] text-sm sm:text-[16px] md:w-[279px] flex ml-auto rounded-[12px] sm:rounded-[14px] bg-royalBlue hover:bg-royalBlue hover:opacity-90 "
                >
                    {isGenerating ? "Generating Bid..." : "Generate Professional Bid"}
                </Button>
            </CardContent>
        </Card>
    )
}

export default BasicForm;