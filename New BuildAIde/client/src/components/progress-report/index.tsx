"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { CheckCircle, PieChart, Target } from "lucide-react"
import { ProgressCardProps } from "@/interfaces"


export const ProgressCard = ({
    userProgress,
    onStart,
    startUrl = "/budget-planner",
    title = "Your Progress",
    description = "Track your renovation planning journey",
    ctaText = "Begin Planning",
}: ProgressCardProps) => {
    const handleClick = () => {
        if (onStart) {
            onStart()
        } else {
            window.location.href = startUrl
        }
    }

    return (
        <Card className="shadow-lg border-0 bg-white dark:bg-slate-700">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900 dark:text-white">
                    <Target className="w-5 h-5 text-green-600 dark:text-green-400" />
                    {title}
                </CardTitle>
                <CardDescription className="dark:text-slate-300">
                    {description}
                </CardDescription>
            </CardHeader>
            <CardContent>
                {userProgress ? (
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                Planning Steps Completed
                            </span>
                            <span className="text-sm text-slate-500 dark:text-slate-400">
                                {userProgress.completed}/{userProgress.total}
                            </span>
                        </div>
                        <Progress
                            value={(userProgress.completed / userProgress.total) * 100}
                            className="h-3"
                        />
                        <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                            <CheckCircle className="w-4 h-4" />
                            <span>Great progress! Keep going.</span>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-6">
                        <PieChart className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-3" />
                        <p className="text-slate-600 dark:text-slate-300 mb-4">
                            Start using our tools to track your renovation planning progress
                        </p>
                        <Button
                            onClick={handleClick}
                            className="bg-green-600 hover:bg-green-700"
                        >
                            {ctaText}
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
