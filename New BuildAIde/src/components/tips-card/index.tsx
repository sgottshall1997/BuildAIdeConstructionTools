import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TipsCardProps } from "@/interfaces";
import { Lightbulb } from "lucide-react";


export const TipsCard = ({
    title = "Pro Tips for Homeowners",
    description = "Expert advice to help you save time and money",
    leftTips,
    rightTips
}: TipsCardProps) => {
    return (
        <Card className="shadow-lg border-0 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-amber-800">
                    <Lightbulb className="w-5 h-5" />
                    {title}
                </CardTitle>
                <CardDescription className="text-amber-700">
                    {description}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        {leftTips.map((tip, index) => (
                            <div key={index} className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                                <span className="text-amber-800">{tip}</span>
                            </div>
                        ))}
                    </div>
                    <div className="space-y-3">
                        {rightTips.map((tip, index) => (
                            <div key={index} className="flex items-start gap-3">
                                <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0" />
                                <span className="text-amber-800">{tip}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};
