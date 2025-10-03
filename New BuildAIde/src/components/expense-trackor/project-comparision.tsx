import React from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const ProjectComparisonTab = ({ projectComparisons, getVarianceStatus,categoryIcons }: any) => {
    return (
        <>
            {projectComparisons.length === 0 ? (
                <Card>
                    <CardContent className="text-center py-8">
                        <Building className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                        <p className="text-gray-500">No project comparisons available yet</p>
                        <p className="text-sm text-gray-400 mt-2">
                            Link expenses to projects to see budget variance analysis
                        </p>
                    </CardContent>
                </Card>
            ) : (
                projectComparisons.map((project: any) => (
                    <Card key={project.projectId}>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>{project.projectName}</CardTitle>
                                <div className="flex items-center gap-2">
                                    {(() => {
                                        const status = getVarianceStatus(project.variancePercent.total);
                                        const StatusIcon = status.icon;
                                        return (
                                            <>
                                                <StatusIcon className={`w-5 h-5 ${status.color}`} />
                                                <span className={`text-sm font-medium ${status.color}`}>
                                                    {status.label}
                                                </span>
                                            </>
                                        );
                                    })()}
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {/* Overall Summary */}
                            <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                                <div className="text-center">
                                    <p className="text-sm text-gray-600">Estimated</p>
                                    <p className="text-xl font-bold text-gray-900">
                                        ${project?.estimated?.total?.toLocaleString() || '0'}
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-gray-600">Actual</p>
                                    <p className="text-xl font-bold text-gray-900">
                                        ${project?.actual?.total?.toLocaleString() || '0'}
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-gray-600">Variance</p>
                                    <p className={`text-xl font-bold ${project.variance.total >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                                        {project.variance.total >= 0 ? '+' : ''}${project?.variance?.total?.toLocaleString() || '0'}
                                    </p>
                                    <p className={`text-sm ${project.variancePercent.total >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                                        ({project.variancePercent.total >= 0 ? '+' : ''}{project.variancePercent.total.toFixed(1)}%)
                                    </p>
                                </div>
                            </div>

                            {/* Category Breakdown */}
                            <div className="space-y-3">
                                {Object.entries(project.estimated).filter(([category]) => category !== 'total').map(([category, estimated]) => {
                                    const actual = project.actual[category as keyof typeof project.actual];
                                    const variance = project.variance[category as keyof typeof project.variance];
                                    const variancePercent = project.variancePercent[category as keyof typeof project.variancePercent];
                                    const CategoryIcon = categoryIcons[category as keyof typeof categoryIcons];

                                    return (
                                        <div key={category} className="flex items-center justify-between p-3 bg-white rounded border">
                                            <div className="flex items-center gap-3">
                                                <CategoryIcon className="w-4 h-4 text-gray-600" />
                                                <span className="font-medium">{category}</span>
                                            </div>
                                            <div className="grid grid-cols-4 gap-4 text-sm">
                                                <div className="text-right">
                                                    <div className="text-gray-600">Est: ${estimated?.toLocaleString() || '0'}</div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-gray-900">Act: ${actual?.toLocaleString() || '0'}</div>
                                                </div>
                                                <div className="text-right">
                                                    <div className={variance >= 0 ? 'text-red-600' : 'text-green-600'}>
                                                        {variance >= 0 ? '+' : ''}${variance?.toLocaleString() || '0'}
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <Badge
                                                        className={
                                                            variancePercent <= 0 ? 'bg-green-100 text-green-800' :
                                                                variancePercent <= 20 ? 'bg-yellow-100 text-yellow-800' :
                                                                    'bg-red-100 text-red-800'
                                                        }
                                                    >
                                                        {variancePercent >= 0 ? '+' : ''}{variancePercent.toFixed(1)}%
                                                    </Badge>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </CardContent>
                    </Card>
                ))
            )}
        </>)
}

export default ProjectComparisonTab