import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Delete, Minus, PaintBucket, Plus, Settings, Trash, Trash2 } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

const DetailedScopeBreakdown = ({ formData, updateMaterialItem, removeMaterialItem, toggleEquipmentRental, togglePermitRequirement, addMaterialItem, removeLaborItem, updateLaborItem, addLaborItem }: any) => {
    return (
        <Card className='rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826]'>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-darkGray text-xl font-semibold">
                    <Settings className="w-6 h-6 text-royalBlue" />
                    Detailed Scope Breakdown
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Labor Items */}
                <div>
                    <div className="flex items-center justify-between mb-3">
                        <Label className="text-base font-medium">Labor Categories</Label>

                    </div>
                    <div className="space-y-3">
                        {formData.laborItems.map((item: any, index: any) => (
                            <div key={index} className="grid md:grid-cols-[repeat(3,1fr)_auto] gap-3 items-center">
                                <Input
                                    className='col-span-1.5'
                                    placeholder="Labor category"
                                    value={item.category}
                                    onChange={(e) => updateLaborItem(index, "category", e.target.value)}
                                />
                                <Input
                                    className='col-span-1.5'
                                    type="number"
                                    placeholder="Hours"
                                    value={item.hours}
                                    onChange={(e) => updateLaborItem(index, "hours", parseInt(e.target.value) || 0)}
                                />
                                <Input
                                    className='col-span-'
                                    type="number"
                                    placeholder="Rate/hr"
                                    value={item.rate}
                                    onChange={(e) => updateLaborItem(index, "rate", parseFloat(e.target.value) || 0)}
                                />
                                <div className='flex col-span-1 gap-2'>
                                    <Button className='bg-[#1D3679]/10 px-[18px] py-[10px] h-[44px] border border-royalBlue/30 flex items-center' type="button" variant="outline" size="sm" onClick={addLaborItem}>
                                        <Plus className="w-4 h-4 text-royalBlue" />
                                    </Button>
                                    <Button className='bg-[#FF0000]/20 px-[18px] py-[10px] h-[44px]' type="button" variant="outline" size="sm" onClick={() => removeLaborItem(index)}>
                                        <Trash2 className="w-4 h-4 text-[#FF0000]" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Material Items */}
                <div>
                    <div className="flex items-center justify-between">
                        <Label className="text-base font-medium">Material Items</Label>
                    </div>
                    <div className="space-y-3">
                        {formData.materialItems.map((item: any, index: any) => (
                            <div
                                key={index}
                                className="grid md:grid-cols-[repeat(4,1fr)_auto] gap-3 items-center"
                            >
                                <Input
                                    placeholder="Material type"
                                    value={item.type}
                                    onChange={(e) =>
                                        updateMaterialItem(index, "type", e.target.value)
                                    }
                                />
                                <Input
                                    type="number"
                                    placeholder="Qty"
                                    value={item.quantity}
                                    onChange={(e) =>
                                        updateMaterialItem(index, "quantity", parseInt(e.target.value) || 0)
                                    }
                                />
                                <Input
                                    placeholder="Specifications"
                                    value={item.specs}
                                    onChange={(e) =>
                                        updateMaterialItem(index, "specs", e.target.value)
                                    }
                                />
                                <Input
                                    type="number"
                                    placeholder="Cost"
                                    value={item.cost}
                                    onChange={(e) =>
                                        updateMaterialItem(index, "cost", parseFloat(e.target.value) || 0)
                                    }
                                />

                                <div className="flex gap-2">
                                    <Button
                                        className="bg-[#1D3679]/10 px-[18px] py-[10px] h-[44px] border border-royalBlue/30 flex items-center"
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={addMaterialItem}
                                    >
                                        <Plus className="w-4 h-4 text-royalBlue" />
                                    </Button>
                                    <Button
                                        className="bg-[#FF0000]/20 px-[18px] py-[10px] h-[44px]"
                                        type="button"
                                        variant="outline"
                                        size="sm"
                                        onClick={() => removeMaterialItem(index)}
                                    >
                                        <Trash2 className="w-4 h-4 text-[#FF0000]" />
                                    </Button>
                                </div>
                            </div>

                        ))}
                    </div>
                </div>

                {/* Equipment Rentals */}
                <div className='mt-[30px]'>
                    <Label className="text-base font-medium text-darkGray">Equipment / Tool Rentals</Label>
                    <div className="grid grid-cols-2 gap-3 mt-[10px]">
                        {["Excavator", "Dumpster", "Scaffolding", "Generator", "Air Compressor", "Lift/Crane"].map((equipment) => (
                            <div key={equipment} className="flex items-center space-x-2">
                                <Checkbox
                                    className='border-royalBlue'
                                    id={equipment}
                                    checked={formData.equipmentRentals.includes(equipment)}
                                    onCheckedChange={() => toggleEquipmentRental(equipment)}
                                />
                                <Label htmlFor={equipment} className="text-sm text-dimGray">{equipment}</Label>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Permit Requirements */}
                <div>
                    <Label className="text-base font-medium text-darkGray">Permit Requirements</Label>
                    <div className="grid grid-cols-2 gap-3 mt-2">
                        {["Building Permit", "Electrical Permit", "Plumbing Permit", "Mechanical Permit", "Demolition Permit", "Zoning Approval"].map((permit) => (
                            <div key={permit} className="flex items-center space-x-2">
                                <Checkbox
                                    className='border border-darkGray'
                                    id={permit}
                                    checked={formData.permitRequirements.includes(permit)}
                                    onCheckedChange={() => togglePermitRequirement(permit)}
                                />
                                <Label htmlFor={permit} className="text-sm text-dimGray">{permit}</Label>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>)
}

export default DetailedScopeBreakdown