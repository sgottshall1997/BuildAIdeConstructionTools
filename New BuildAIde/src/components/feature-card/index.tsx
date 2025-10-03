import { Card, CardContent } from "@/components/ui/card";
import { FeatureCardProps } from "@/types";
import React from "react";


export const FeatureCard = ({
    icon,
    title,
    description,
    hoverBorderColor = "hover:border-blue-300",
}: FeatureCardProps) => (
    <Card
        className={`border-2 border-slate-200 dark:border-slate-600 ${hoverBorderColor} hover:shadow-lg transition-all duration-300 dark:bg-slate-700 h-full`}
    >
        <CardContent className="p-6 text-center flex flex-col h-full">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
                {icon}
            </div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{description}</p>
        </CardContent>
    </Card>
);
