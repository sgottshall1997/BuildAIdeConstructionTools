import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormValidationWrapper, FieldError } from '../ui/form-validation';
import { Bot, Calculator, MessageCircle, Send, Target } from 'lucide-react';
import { HelpTooltip } from '../tooltip';
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

const ProjectDetails = ({ errors, setChatInput, isCalculating, formData, handleUpgradeToggle, isChatLoading, calculateBudget, updateField, selectedUpgrades, chatInput, handleChatSubmit, touched, availableUpgrades, touchField, materialQualities, chatMessages }: any) => {
    return (
        <div className="lg:col-span-2 space-y-6">
            <FormValidationWrapper errors={errors}>
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calculator className="w-5 h-5 text-blue-600" />
                            Project Details
                            <HelpTooltip content="Enter details about your renovation to get a tailored budget estimate." />
                        </CardTitle>
                        <CardDescription>
                            Tell us about your project to get accurate budget planning
                        </CardDescription>
                        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                            <p className="text-sm text-blue-700">
                                💡 Enter your details to get an instant estimate with timeline and cost breakdown
                            </p>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4 sm:space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="sm:col-span-2 md:col-span-1">
                                <Label htmlFor="project-type" className="text-sm font-medium">
                                    Project Type
                                    <HelpTooltip content="Choose the type of renovation, like a kitchen remodel or home addition." />
                                </Label>
                                <Input
                                    id="project-type"
                                    placeholder="e.g., Kitchen Renovation, Bathroom Remodel, Home Addition"
                                    value={formData.projectType}
                                    onChange={(e) => updateField('projectType', e.target.value)}
                                    className="w-full mt-1"
                                />
                                <FieldError error={errors.projectType} touched={touched.projectType} />
                            </div>

                            <div className="sm:col-span-2 md:col-span-1">
                                <Label htmlFor="square-footage" className="text-sm font-medium">
                                    Square Footage
                                    <HelpTooltip content="Enter the total area (in square feet) of the space being renovated." />
                                </Label>
                                <Input
                                    id="square-footage"
                                    type="number"
                                    placeholder="250"
                                    className="w-full mt-1"
                                    value={formData.squareFootage}
                                    onChange={(e) => updateField('squareFootage', e.target.value)}
                                    onBlur={() => touchField('squareFootage')}
                                />
                                <FieldError error={errors.squareFootage} touched={touched.squareFootage} />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="material-quality">
                                Material Quality
                                <HelpTooltip content="Select the quality level of materials (Basic, Standard, or Premium) to match your budget and style." />
                            </Label>
                            <Select
                                value={formData.materialQuality}
                                onValueChange={(value) => updateField('materialQuality', value)}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select quality level" />
                                </SelectTrigger>
                                <SelectContent>
                                    {materialQualities.map((quality: any) => (
                                        <SelectItem key={quality.id} value={quality.id}>
                                            <div>
                                                <div className="font-medium">{quality.name}</div>
                                                <div className="text-xs text-slate-500">{quality.description}</div>
                                            </div>
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <FieldError error={errors.materialQuality} touched={touched.materialQuality} />
                        </div>
                    </CardContent>
                </Card>

                {/* Conversational Project Assistant */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MessageCircle className="w-5 h-5 text-blue-600" />
                            💬 Conversational Budget Assistant
                            <HelpTooltip content="Ask questions about your project budget, materials, or timeline for personalized advice." />
                        </CardTitle>
                        <CardDescription>
                            Describe your project in detail to get personalized budget insights and recommendations
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        {/* Chat Messages */}
                        <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                            {chatMessages.length === 0 ? (
                                <div className="text-center py-8 text-slate-500">
                                    <Bot className="w-8 h-8 mx-auto mb-2 text-slate-400" />
                                    <p className="text-sm">Ask me anything about your renovation budget!</p>
                                    <p className="text-xs mt-1">Example: "What should I budget for electrical work in a kitchen remodel?"</p>
                                </div>
                            ) : (
                                chatMessages.map((message: any, index: any) => (
                                    <div key={index} className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[80%] p-3 rounded-lg ${message.type === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-900'}`}>
                                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                                        </div>
                                    </div>
                                ))
                            )}
                            {isChatLoading && (
                                <div className="flex gap-3 justify-start">
                                    <div className="bg-slate-100 p-3 rounded-lg">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                            <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Chat Input */}
                        <div className="flex gap-2">
                            <Input
                                placeholder="Ask about costs, materials, timeline, or any budget questions..."
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && !isChatLoading && handleChatSubmit()}
                                className="flex-1"
                            />
                            <Button
                                onClick={handleChatSubmit}
                                disabled={!chatInput.trim() || isChatLoading}
                                size="sm"
                                className="bg-blue-600 hover:bg-blue-700"
                            >
                                <Send className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Optional Upgrades */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Target className="w-5 h-5 text-green-600" />
                            Optional Upgrades
                            <HelpTooltip content="Add extra features like smart appliances or premium finishes to your project." />
                        </CardTitle>
                        <CardDescription>
                            Select additional features to include in your budget
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {availableUpgrades.map((upgrade: any) => (
                                <div key={upgrade.id} className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-slate-50">
                                    <Checkbox
                                        id={upgrade.id}
                                        checked={selectedUpgrades.includes(upgrade.id)}
                                        onCheckedChange={() => handleUpgradeToggle(upgrade.id)}
                                    />
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor={upgrade.id} className="font-medium">
                                                {upgrade.name}
                                                <HelpTooltip content={upgrade.description} />
                                            </Label>
                                            <Badge variant="outline">
                                                ${upgrade.cost.toLocaleString()}
                                            </Badge>
                                        </div>
                                        <p className="text-sm text-slate-600 mt-1">{upgrade.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                <Button
                    onClick={calculateBudget}
                    disabled={isCalculating}
                    className="w-full bg-blue-600 hover:bg-blue-700 py-3 text-lg"
                >
                    {isCalculating ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Calculating...
                        </>
                    ) : (
                        <>
                            <Calculator className="w-5 h-5 mr-2" />
                            Calculate Budget Plan
                        </>
                    )}
                </Button>
            </FormValidationWrapper>
        </div>
    )
}

export default ProjectDetails;