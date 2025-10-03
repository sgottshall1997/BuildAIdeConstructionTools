import React from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ai, calculator_white, estimator, sparkle_gray } from '@/assets/svg';
import { Button } from "@/components/ui/button";

const EstimatorTabs = ({ setEstimatorMode, estimatorMode }: any
) => {
    return (
        <div className='flex flex-col sm:flex-row gap-3 sm:gap-[14px] w-full items-stretch sm:items-center justify-left mt-6 sm:mt-[40px] mb-4 sm:mb-[36px]'>
            <Button onClick={() => { setEstimatorMode('project_estimator') }} className={`${estimatorMode === "project_estimator" ? "bg-royalBlue hover:bg-royalBlue/70 text-white" : "bg-lightGray hover:bg-lightGray text-dimGray"} px-4 sm:px-[108px] py-3 sm:py-[11px] text-xs sm:text-sm flex items-center justify-center gap-2`}>
                <span><img src={estimatorMode === "project_estimator" ? ai : sparkle_gray} alt="" className="w-4 h-4 sm:w-5 sm:h-5" /></span>
                <span className="sm:hidden">AI Estimator</span>
                <span className="hidden sm:inline">AI Project Estimator</span>
            </Button>
            <Button onClick={() => { setEstimatorMode('professional_project_estimator') }} className={`${estimatorMode === "professional_project_estimator" ? "bg-royalBlue hover:bg-royalBlue/70 text-white" : "bg-lightGray hover:bg-lightGray text-dimGray"} px-4 sm:px-[108px] py-3 sm:py-[11px] text-xs sm:text-sm flex items-center justify-center gap-2`}>
                <span><img src={estimatorMode === "professional_project_estimator" ? calculator_white : estimator} alt="" className="w-4 h-4 sm:w-5 sm:h-5" /></span>
                <span className="sm:hidden">Pro Estimator</span>
                <span className="hidden sm:inline">Professional Project Estimator</span>
            </Button>
        </div>
    )
}

export default EstimatorTabs;