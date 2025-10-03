import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DollarSign } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";


const Quotes = ({ addQuote, quotes, removeQuote,updateQuote }: any) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <DollarSign className="w-5 h-5" />
                        <span>Contractor Quotes</span>
                    </div>
                    <Button
                        onClick={addQuote}
                        disabled={quotes.length >= 5}
                        variant="outline"
                        size="sm"
                    >
                        Add Quote
                    </Button>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {quotes.map((quote: any, index: number) => (
                    <div key={quote.id} className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-semibold">Quote #{index + 1}</h3>
                            {quotes.length > 2 && (
                                <Button
                                    onClick={() => removeQuote(quote.id)}
                                    variant="ghost"
                                    size="sm"
                                    className="text-red-600 hover:text-red-700"
                                >
                                    Remove
                                </Button>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label>Contractor Name</Label>
                                <Input
                                    value={quote.contractorName}
                                    onChange={(e) => updateQuote(quote.id, 'contractorName', e.target.value)}
                                    placeholder="Enter contractor name"
                                />
                            </div>
                            <div>
                                <Label>Quote Amount ($)</Label>
                                <Input
                                    type="number"
                                    value={quote.amount || ''}
                                    onChange={(e) => updateQuote(quote.id, 'amount', parseFloat(e.target.value) || 0)}
                                    placeholder="Enter total quote amount"
                                />
                            </div>
                        </div>

                        <div>
                            <Label>Project Description/Scope</Label>
                            <Textarea
                                value={quote.projectDescription}
                                onChange={(e) => updateQuote(quote.id, 'projectDescription', e.target.value)}
                                placeholder="Describe what's included in this quote"
                                rows={3}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label>Estimated Duration</Label>
                                <Input
                                    type="number"
                                    value={quote.estimatedDuration || ''}
                                    onChange={(e) => updateQuote(quote.id, 'estimatedDuration', parseFloat(e.target.value) || 0)}
                                    placeholder="Enter duration"
                                />
                            </div>
                            <div>
                                <Label>Duration Type</Label>
                                <Select
                                    value={quote.durationType}
                                    onValueChange={(value: 'days' | 'weeks') => updateQuote(quote.id, 'durationType', value)}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="days">Days</SelectItem>
                                        <SelectItem value="weeks">Weeks</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div>
                            <Label>Additional Notes (Optional)</Label>
                            <Textarea
                                value={quote.notes || ''}
                                onChange={(e) => updateQuote(quote.id, 'notes', e.target.value)}
                                placeholder="Any additional details about this quote"
                                rows={2}
                            />
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    )
}

export default Quotes