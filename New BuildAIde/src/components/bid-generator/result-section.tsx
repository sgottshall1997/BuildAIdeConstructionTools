import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Calendar, CheckCircle, DollarSign, FileText } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const ResultSection = ({ bidData }: any) => {
    return (
        <div className="space-y-6">
            {bidData && (
                <>
                    {/* Summary */}
                    <Card className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
                                Bid Summary
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <p className="font-semibold text-base sm:text-lg">{bidData.topInsight}</p>
                                <div className="flex items-center gap-2">
                                    <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
                                    <span className="text-xl sm:text-2xl font-bold text-green-600">
                                        ${bidData.totalBid?.toLocaleString() || bidData.estimatedCost.toLocaleString()}
                                    </span>
                                </div>
                                <p className="text-xs sm:text-sm text-gray-600">{bidData.summaryMarkdown || bidData.scopeSummary}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Line Items */}
                    <Card className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
                        <CardHeader>
                            <CardTitle className="text-base sm:text-lg">Cost Breakdown</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-2">
                                {bidData.lineItems && bidData.lineItems.length > 0 ? (
                                    bidData.lineItems.map((item: any, idx: any) => (
                                        <div key={idx} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 bg-gray-50 rounded gap-2">
                                            <div className="flex-1">
                                                <div className="font-medium text-sm sm:text-base">{item.description}</div>
                                                <Badge variant="outline" className="text-xs">{item.category}</Badge>
                                            </div>
                                            <span className="font-semibold text-sm sm:text-base">${item.amount.toLocaleString()}</span>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-4 text-gray-500 text-sm sm:text-base">
                                        No line items available
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Payment Schedule */}
                    <Card className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-base sm:text-lg">
                                <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                                Payment Schedule
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                {bidData.paymentSchedule && bidData.paymentSchedule.length > 0 ? (
                                    bidData.paymentSchedule.map((payment: any, idx: any) => (
                                        <div key={idx} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3 border rounded gap-2">
                                            <div className="flex-1">
                                                <div className="font-medium text-sm sm:text-base">{payment.milestone}</div>
                                                <div className="text-xs sm:text-sm text-gray-600">{payment.dueDate}</div>
                                            </div>
                                            <div className="text-left sm:text-right">
                                                <div className="font-semibold text-sm sm:text-base">{payment.amount}</div>
                                                <div className="text-xs sm:text-sm text-gray-600">{payment.percentage}%</div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-4 text-gray-500 text-sm sm:text-base">
                                        No payment schedule available
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Contract Clauses */}
                    <Card className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
                        <CardHeader>
                            <CardTitle className="text-base sm:text-lg">Contract Clauses</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <ul className="space-y-2">
                                {bidData.contractClauses && bidData.contractClauses.length > 0 ? (
                                    bidData.contractClauses.map((clause: any, idx: any) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                            <span className="text-sm sm:text-base">{clause}</span>
                                        </li>
                                    ))
                                ) : (
                                    <div className="text-center py-4 text-gray-500 text-sm sm:text-base">
                                        No contract clauses available
                                    </div>
                                )}
                            </ul>
                        </CardContent>
                    </Card>

                    {/* Warnings */}
                    {bidData.warnings && bidData.warnings.length > 0 && (
                        <Card className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-orange-600 text-base sm:text-lg">
                                    <AlertTriangle className="h-4 w-4 sm:h-5 sm:w-5" />
                                    Important Notices
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <ul className="space-y-2">
                                    {bidData.warnings && bidData.warnings.map((warning: any, idx: any) => (
                                        <li key={idx} className="flex items-start gap-2 text-orange-700">
                                            <AlertTriangle className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                            <span className="text-xs sm:text-sm">{warning}</span>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    )}

                    {/* Legal Disclaimer */}
                    <Card className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
                        <CardHeader>
                            <CardTitle className="text-base sm:text-lg">Legal Disclaimer</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-xs sm:text-sm text-gray-600">{bidData.legalDisclaimer}</p>
                        </CardContent>
                    </Card>
                </>
            )}

            {!bidData && (
                <Card className="border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
                    <CardContent className="text-center py-8 sm:py-12">
                        <FileText className="h-10 w-10 sm:h-12 sm:w-12 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-base sm:text-lg font-semibold text-gray-600 mb-2">Ready to Generate</h3>
                        <p className="text-sm sm:text-base text-gray-500">Fill in the project details to create your professional bid proposal</p>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}

export default ResultSection;