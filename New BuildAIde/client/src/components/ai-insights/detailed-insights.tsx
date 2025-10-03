import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Calendar, Home, MessageSquare } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const DetailedInsights = ({
    flipInsights,
    getStatusColor,
    getStatusIcon,
    getTrendIcon,
    getCategoryEmoji,
    scheduleInsights,
    chatInsights,
    trendInsights }: any) => {
    return (
        <Tabs defaultValue="properties" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 max-w-2xl mx-auto">
                <TabsTrigger value="properties">🏠 Properties</TabsTrigger>
                <TabsTrigger value="schedule">📅 Schedule</TabsTrigger>
                <TabsTrigger value="chat">💬 Chat Trends</TabsTrigger>
                <TabsTrigger value="alerts">⚠️ Alerts</TabsTrigger>
            </TabsList>

            <TabsContent value="properties" className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Home className="w-5 h-5 text-green-600" />
                            Recent Property Analyses
                        </CardTitle>
                        <CardDescription>
                            AI-powered flip analysis results and ROI insights
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {flipInsights.map((insight: any) => (
                            <div key={insight.id} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-slate-900 mb-1">{insight.propertyAddress}</h3>
                                        <div className="flex items-center gap-4 text-sm text-slate-600">
                                            <span>ROI: {insight.roiPercentage.toFixed(1)}%</span>
                                            <span>Profit: ${insight.estimatedProfit.toLocaleString()}</span>
                                            <span>{new Date(insight.analyzedAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                    <Badge className={`${getStatusColor(insight.status)} border`}>
                                        {getStatusIcon(insight.status)} {insight.status.toUpperCase()}
                                    </Badge>
                                </div>
                                <div className="space-y-1">
                                    {insight.keyPoints.map((point: any, index: number) => (
                                        <div key={index} className="text-sm text-slate-600 flex items-center gap-2">
                                            <div className="w-1.5 h-1.5 bg-slate-400 rounded-full"></div>
                                            {point}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="schedule" className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-blue-600" />
                            Schedule Intelligence
                        </CardTitle>
                        <CardDescription>
                            AI-detected delays, optimizations, and conflicts
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {scheduleInsights.map((insight: any) => (
                            <div key={insight.id} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-slate-900 mb-1">{insight.projectName}</h3>
                                        <div className="text-sm text-slate-600 mb-2">{insight.description}</div>
                                    </div>
                                    <Badge variant="outline" className={
                                        insight.issueType === 'delay' ? 'border-red-200 text-red-700' :
                                            insight.issueType === 'optimization' ? 'border-green-200 text-green-700' :
                                                'border-yellow-200 text-yellow-700'
                                    }>
                                        {insight.issueType === 'delay' ? '⏰' : insight.issueType === 'optimization' ? '⚡' : '⚠️'}
                                        {insight.issueType.toUpperCase()}
                                    </Badge>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <div><strong>Impact:</strong> {insight.impact}</div>
                                    <div><strong>AI Suggestion:</strong> {insight.suggestion}</div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="chat" className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <MessageSquare className="w-5 h-5 text-purple-600" />
                            Top AI Chat Questions
                        </CardTitle>
                        <CardDescription>
                            Most frequently asked questions and trending topics
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {chatInsights.map((insight: any) => (
                            <div key={insight.id} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="text-lg">{getCategoryEmoji(insight.category)}</span>
                                            <h3 className="font-semibold text-slate-900">{insight.question}</h3>
                                        </div>
                                        <div className="flex items-center gap-4 text-sm text-slate-600">
                                            <span>Asked {insight.frequency} times</span>
                                            <span>Last: {new Date(insight.lastAsked).toLocaleDateString()}</span>
                                            <Badge variant="secondary" className="text-xs">
                                                {insight.category}
                                            </Badge>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="alerts" className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-orange-600" />
                            Market & Permit Alerts
                        </CardTitle>
                        <CardDescription>
                            Important trends and warnings affecting your projects
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {trendInsights.map((insight: any) => (
                            <div key={insight.id} className="p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                                <div className="flex items-start justify-between mb-3">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            {getTrendIcon(insight.trend)}
                                            <h3 className="font-semibold text-slate-900">{insight.title}</h3>
                                        </div>
                                        <p className="text-sm text-slate-600 mb-2">{insight.description}</p>
                                        <div className="text-xs text-slate-500">
                                            Updated: {new Date(insight.updatedAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <Badge className={
                                        insight.severity === 'high' ? 'bg-red-100 text-red-800 border-red-200' :
                                            insight.severity === 'medium' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
                                                'bg-blue-100 text-blue-800 border-blue-200'
                                    }>
                                        {insight.severity === 'high' ? '🚨' : insight.severity === 'medium' ? '⚠️' : '📢'}
                                        {insight.severity.toUpperCase()}
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>

    )
}

export default DetailedInsights