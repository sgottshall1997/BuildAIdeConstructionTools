import { Button } from "@/components/ui/button";
import { Play, CheckCircle } from "lucide-react";
import ContractorPro from "../contractor-pro";
import HomeownerInversterCard from "../homeowner-invester";
import { useLocation } from "wouter";
import { ModeSelectionSectionProps } from "@/types";

const ModeSelectionSection = ({
    onWaitlistClick,
}: ModeSelectionSectionProps) => {
    const [, setLocation] = useLocation();


    const handleConsumerMode = () => {
        setLocation("/consumer");
    };

    const handleProMode = () => {
        setLocation("/pro");
    };

    const handleDemoAccess = () => {
        setLocation("/dashboard?demo=true");
    };

    return (
        <>
            <div className="flex flex-col items-center mb-12 px-4">
                {/* Mode Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full max-w-4xl mb-8">
                    <ContractorPro onClick={handleProMode} />
                    <HomeownerInversterCard onClick={handleConsumerMode} />
                </div>

                {/* Secondary Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <div className="text-center">
                        <Button
                            onClick={() => setLocation("/consumer")}
                            variant="outline"
                            size="lg"
                            className="border-2 border-slate-300 hover:border-blue-500 px-6 py-3 text-base mt-6 font-semibold transition-all duration-300"
                        >
                            <Play className="mr-2 w-4 h-4" />
                            Try Interactive Demo
                        </Button>
                        <p className="text-xs text-slate-500 mt-1">coming soon</p>
                    </div>

                    <Button
                        onClick={onWaitlistClick}
                        variant="ghost"
                        size="lg"
                        className="text-blue-600 hover:text-blue-700 px-6 py-3 text-base font-semibold"
                    >
                        Join Early Access List
                    </Button>
                </div>
            </div>

            {/* CTA Highlights */}
            <div className="flex items-center justify-center space-x-8 text-sm text-slate-500">
                <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    No Credit Card
                </div>
                <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    Free Trial
                </div>
                <div className="flex items-center">
                    <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                    Early Access Pricing
                </div>
            </div>
        </>
    );
};

export default ModeSelectionSection;
