import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, CalendarCheck, CheckCircle, ClipboardList, Clock, FileText } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLocation } from 'wouter';

const SchedulerSection = () => {

    const [, setLocation] = useLocation();


    return (
        <Card className="border-amber-200 bg-amber-50/50">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                    <CalendarCheck className="h-6 w-6 text-amber-600" />
                    Permit & Inspection Scheduler
                    <Badge variant="secondary" className="bg-amber-100 text-amber-700">Planning Tool</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-slate-700 leading-relaxed">
                    Stay ahead of deadlines and never miss critical inspections. Track permits, schedule inspections, and manage compliance timelines across all your active projects.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <ClipboardList className="h-5 w-5 text-amber-600" />
                        <span className="text-slate-700">Permit application tracking</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <CalendarCheck className="h-5 w-5 text-blue-600" />
                        <span className="text-slate-700">Inspection scheduling & reminders</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <AlertTriangle className="h-5 w-5 text-orange-600" />
                        <span className="text-slate-700">Deadline alerts and notifications</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="text-slate-700">Compliance status tracking</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <FileText className="h-5 w-5 text-purple-600" />
                        <span className="text-slate-700">Document management</span>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
                        <Clock className="h-5 w-5 text-slate-600" />
                        <span className="text-slate-700">Timeline optimization</span>
                    </div>
                </div>

                <div className="flex gap-4 mt-6">
                    <Button
                        onClick={() => setLocation("/scheduler")}
                        className="bg-amber-600 hover:bg-amber-700"
                    >
                        <CalendarCheck className="h-4 w-4 mr-2" />
                        Schedule Inspection
                    </Button>
                </div>
            </CardContent>
        </Card>

    )
}

export default SchedulerSection