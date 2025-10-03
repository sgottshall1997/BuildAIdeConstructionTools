import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
const ProjectInfo = ({ projectType, zipCode, setZipCode, setProjectType }: any) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <MapPin className="w-5 h-5" />
                    <span>Project Information</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="projectType">Project Type</Label>
                        <Input
                            id="projectType"
                            value={projectType}
                            onChange={(e) => setProjectType(e.target.value)}
                            placeholder="e.g., Kitchen Remodel, Bathroom Renovation, Roof Replacement"
                        />
                    </div>
                    <div>
                        <Label htmlFor="zipCode">ZIP Code (Optional)</Label>
                        <Input
                            id="zipCode"
                            value={zipCode}
                            onChange={(e) => setZipCode(e.target.value)}
                            placeholder="Enter ZIP code for local pricing insights"
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default ProjectInfo