import { Search } from 'lucide-react'
import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { bluesearch } from '@/assets/svg';

const MaterialSearch = ({
    handleMaterialSearch,
    materialSearchQuery,
    setMaterialSearchQuery,
    materialLocation,
    materialSearchMutation,
    setMaterialLocation }: any) => {
    return (
        <Card className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-900">
                    <img src={bluesearch} alt="search icon" className="h-6 w-6" />
                    AI Material Search
                </CardTitle>
                <p className="text-blue-700">Search for any construction material to get current pricing, suppliers, and market insights</p>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="md:col-span-2">
                        <Label htmlFor="material-search" className="text-sm font-medium text-slate-700 mb-2 block">
                            Material Name
                        </Label>
                        <Input
                            id="material-search"
                            placeholder="e.g., Sparila wood siding, James Hardie board siding, Trex decking..."
                            value={materialSearchQuery}
                            onChange={(e) => setMaterialSearchQuery(e.target.value)}
                            className="w-full"
                        />
                    </div>
                    <div>
                        <Label htmlFor="location-search" className="text-sm font-medium text-slate-700 mb-2 block">
                            Location (Optional)
                        </Label>
                        <Input
                            id="location-search"
                            placeholder="e.g., Maryland, California..."
                            value={materialLocation}
                            onChange={(e) => setMaterialLocation(e.target.value)}
                            className="w-full"
                        />
                    </div>
                </div>
                <Button
                    onClick={handleMaterialSearch}
                    disabled={!materialSearchQuery.trim() || materialSearchMutation.isPending}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                    {materialSearchMutation.isPending ? (
                        <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Searching...
                        </>
                    ) : (
                        <>
                            <Search className="h-4 w-4 mr-2" />
                            Search Material Pricing
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>
    )
}

export default MaterialSearch