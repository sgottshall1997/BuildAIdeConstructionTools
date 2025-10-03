import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Building, DollarSign, Info, Package, ShoppingCart, TrendingUpIcon } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const SearchResult = ({ searchResults, setSelectedPrice, selectedPrice, setMarkupPercentage, markupPercentage }: any) => {
    return (
        <Card className="mb-8 border-green-200 bg-green-50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-900">
                    <Package className="h-5 w-5" />
                    Search Results: {searchResults.materialName}
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                {/* Price Range */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-white rounded-lg border">
                        <div className="text-sm text-slate-500 mb-1">Low</div>
                        <div className="text-2xl font-bold text-green-600">
                            ${searchResults.priceRange.low}
                        </div>
                        <div className="text-xs text-slate-500">per {searchResults.priceRange.unit}</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
                        <div className="text-sm text-slate-500 mb-1">Average</div>
                        <div className="text-2xl font-bold text-blue-600">
                            ${searchResults.priceRange.average}
                        </div>
                        <div className="text-xs text-slate-500">per {searchResults.priceRange.unit}</div>
                    </div>
                    <div className="text-center p-4 bg-white rounded-lg border">
                        <div className="text-sm text-slate-500 mb-1">High</div>
                        <div className="text-2xl font-bold text-red-600">
                            ${searchResults.priceRange.high}
                        </div>
                        <div className="text-xs text-slate-500">per {searchResults.priceRange.unit}</div>
                    </div>
                </div>

                {/* Markup/Discount Calculator */}
                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        Price Calculator (Markup/Discount)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <Label htmlFor="base-price" className="text-xs text-slate-600 mb-1 block">
                                Base Price
                            </Label>
                            <Select onValueChange={(value) => setSelectedPrice(parseFloat(value))}>
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Select price" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value={searchResults.priceRange.low.toString()}>
                                        Low: ${searchResults.priceRange.low}
                                    </SelectItem>
                                    <SelectItem value={searchResults.priceRange.average.toString()}>
                                        Average: ${searchResults.priceRange.average}
                                    </SelectItem>
                                    <SelectItem value={searchResults.priceRange.high.toString()}>
                                        High: ${searchResults.priceRange.high}
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="markup-percentage" className="text-xs text-slate-600 mb-1 block">
                                Markup/Discount (%)
                            </Label>
                            <Input
                                id="markup-percentage"
                                type="number"
                                placeholder="10 (markup) or -10 (discount)"
                                value={markupPercentage}
                                onChange={(e) => setMarkupPercentage(e.target.value)}
                                className="w-full"
                            />
                            <div className="text-xs text-slate-500 mt-1">
                                Positive = markup, Negative = discount
                            </div>
                        </div>
                        <div>
                            <Label className="text-xs text-slate-600 mb-1 block">
                                Final Price
                            </Label>
                            <div className="h-10 bg-white border rounded-md px-3 flex items-center justify-center font-semibold text-lg">
                                {selectedPrice && markupPercentage ? (
                                    <span className={parseFloat(markupPercentage) >= 0 ? "text-red-600" : "text-green-600"}>
                                        ${(selectedPrice * (1 + parseFloat(markupPercentage) / 100)).toFixed(2)}
                                    </span>
                                ) : (
                                    <span className="text-slate-400">$0.00</span>
                                )}
                            </div>
                            <div className="text-xs text-slate-500 mt-1">
                                per {searchResults.priceRange.unit}
                            </div>
                        </div>
                    </div>
                    {selectedPrice && markupPercentage && (
                        <div className="mt-3 p-3 bg-white rounded border text-sm">
                            <div className="grid grid-cols-3 gap-4 text-center">
                                <div>
                                    <div className="text-slate-500">Base Price</div>
                                    <div className="font-semibold">${selectedPrice}</div>
                                </div>
                                <div>
                                    <div className="text-slate-500">
                                        {parseFloat(markupPercentage) >= 0 ? "Markup" : "Discount"}
                                    </div>
                                    <div className={`font-semibold ${parseFloat(markupPercentage) >= 0 ? "text-red-600" : "text-green-600"}`}>
                                        {Math.abs(parseFloat(markupPercentage))}%
                                    </div>
                                </div>
                                <div>
                                    <div className="text-slate-500">
                                        {parseFloat(markupPercentage) >= 0 ? "Added" : "Saved"}
                                    </div>
                                    <div className={`font-semibold ${parseFloat(markupPercentage) >= 0 ? "text-red-600" : "text-green-600"}`}>
                                        ${Math.abs(selectedPrice * (parseFloat(markupPercentage) / 100)).toFixed(2)}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Specifications */}
                <div className="bg-white p-4 rounded-lg border">
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                        <Info className="h-4 w-4" />
                        Product Specifications
                    </h4>
                    <p className="text-slate-700">{searchResults.specifications}</p>
                </div>

                {/* Suppliers */}
                <div className="bg-white p-4 rounded-lg border">
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                        <Building className="h-4 w-4" />
                        Where to Buy
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        {searchResults.suppliers.map((supplier: any, index: number) => (
                            <div key={index} className="flex items-center gap-2 text-slate-700">
                                <ShoppingCart className="h-3 w-3" />
                                {supplier}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Installation Cost */}
                {searchResults.installationCost.pricePerUnit > 0 && (
                    <div className="bg-white p-4 rounded-lg border">
                        <h4 className="font-semibold text-slate-900 mb-2">Installation Cost</h4>
                        <p className="text-lg font-semibold text-blue-600">
                            ${searchResults.installationCost.pricePerUnit} per {searchResults.installationCost.unit}
                        </p>
                        <p className="text-sm text-slate-600 mt-1">{searchResults.installationCost.notes}</p>
                    </div>
                )}

                {/* Market Trends */}
                <div className="bg-white p-4 rounded-lg border">
                    <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                        <TrendingUpIcon className="h-4 w-4" />
                        Market Trends
                    </h4>
                    <p className="text-slate-700">{searchResults.marketTrends}</p>
                </div>

                {/* Alternatives */}
                {searchResults.alternatives.length > 0 && (
                    <div className="bg-white p-4 rounded-lg border">
                        <h4 className="font-semibold text-slate-900 mb-2">Alternative Options</h4>
                        <div className="space-y-2">
                            {searchResults.alternatives.map((alt: any, index: number) => (
                                <div key={index} className="border-l-4 border-blue-200 pl-3">
                                    <div className="font-medium text-slate-900">{alt.name}</div>
                                    <div className="text-sm text-blue-600">{alt.priceRange}</div>
                                    <div className="text-sm text-slate-600">{alt.notes}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="text-xs text-slate-500 text-center">
                    Last updated: {new Date(searchResults.lastUpdated).toLocaleString()}
                </div>
            </CardContent>
        </Card>

    )
}

export default SearchResult