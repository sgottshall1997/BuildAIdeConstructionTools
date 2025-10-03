import LogoText from '@/components/logo-text'
import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Hammer, House } from 'lucide-react'
import ToolCard from '@/components/home-new/tool-card/tool-card'
import { homeownerTool, professionalTool } from '@/mock-data'
import { tokenService } from '@/lib/token-service';
import { useAuthGuard } from '@/hooks/useAuthGuard';

const WhatWeDo = ({ onMenuClick }: { onMenuClick?: (page: string) => void }) => {
    const [activeTab, setActiveTab] = useState("professional")
    const [lastClickedTab, setLastClickedTab] = useState<string | null>(null)
    const { redirectToLogin } = useAuthGuard()

    const handleProfessionalTabClick = () => {
        if (activeTab !== "professional") {
            // Switch to professional tab
            setActiveTab("professional")
            setLastClickedTab(null) // Reset click state
        } else {
            // Professional tab is already active
            if (lastClickedTab === "professional") {
                // Second click on professional tab - navigate to dashboard
                console.log("🔍 [WHAT WE DO] Professional tab double-clicked");
                
                // Check if user is authenticated
                const isAuthenticated = tokenService.isAuthenticated();
                const accessToken = tokenService.getAccessToken();
                console.log("🔍 [WHAT WE DO] Authentication check:", { isAuthenticated, hasAccessToken: !!accessToken });
                
                if (!isAuthenticated) {
                    console.log("❌ [WHAT WE DO] User not authenticated, redirecting to login");
                    redirectToLogin();
                    return;
                }

                console.log("✅ [WHAT WE DO] User is authenticated, calling onMenuClick");
                onMenuClick && onMenuClick("Contractor Tools")
            } else {
                // First click on professional tab - just mark as clicked
                setLastClickedTab("professional")
            }
        }
    }

    const handleHomeownerTabClick = () => {
        if (activeTab !== "homeowner") {
            // Switch to homeowner tab
            setActiveTab("homeowner")
            setLastClickedTab(null) // Reset click state
        } else {
            // Homeowner tab is already active
            if (lastClickedTab === "homeowner") {
                // Second click on homeowner tab - navigate to dashboard
                console.log("🔍 [WHAT WE DO] Homeowner tab double-clicked");
                
                // Check if user is authenticated
                const isAuthenticated = tokenService.isAuthenticated();
                const accessToken = tokenService.getAccessToken();
                console.log("🔍 [WHAT WE DO] Authentication check:", { isAuthenticated, hasAccessToken: !!accessToken });
                
                if (!isAuthenticated) {
                    console.log("❌ [WHAT WE DO] User not authenticated, redirecting to login");
                    redirectToLogin();
                    return;
                }

                console.log("✅ [WHAT WE DO] User is authenticated, calling onMenuClick");
                onMenuClick && onMenuClick("Homeowner Tools")
            } else {
                // First click on homeowner tab - just mark as clicked
                setLastClickedTab("homeowner")
            }
        }
    }

    return (
        <div className='py-[73px] bg-gray-50 padding-container'>
            <div className='text-center mb-12'>
                <LogoText text='WHAT WE DO' title='' />
                <p className="text-3xl md:text-4xl font-bold text-darkGray max-w-4xl mx-auto">
                    What You Can Do with Build<span className='text-yellow'>AI</span>de
                </p>
            </div>

            <div className=" px-4 mt-[30px]">
                <Tabs value={activeTab} className="w-full">
                    <TabsList className="grid w-full p-1 sm:p-2 h-[60px] sm:h-[72px] bg-[#F3F4F6] max-w-sm sm:max-w-md mx-auto grid-cols-2 mb-8 sm:mb-12">
                        <TabsTrigger 
                            value="professional" 
                            className="text-sm sm:text-base h-full font-medium flex rounded-lg items-center gap-1 sm:gap-2 data-[state=active]:text-royalBlue cursor-pointer px-1 sm:px-2"
                            onClick={handleProfessionalTabClick}
                        >
                            <Hammer className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                            <span className="truncate">Professional Tools</span>
                        </TabsTrigger>
                        <TabsTrigger 
                            value="homeowner" 
                            className="text-sm sm:text-base h-full font-medium flex rounded-lg items-center gap-1 sm:gap-2 data-[state=active]:text-royalBlue cursor-pointer px-1 sm:px-2"
                            onClick={handleHomeownerTabClick}
                        >
                            <House className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> 
                            <span className="truncate">Homeowner Tools</span>
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="professional" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
                            {professionalTool.map((tool, index) => (
                                <ToolCard key={index} tool={tool} onMenuClick={onMenuClick} />
                            ))}
                        </div>
                    </TabsContent>

                    <TabsContent value="homeowner" className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6">
                            {homeownerTool.map((tool, index) => (
                                <ToolCard key={index} tool={tool} onMenuClick={onMenuClick} />
                            ))}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    )
}

export default WhatWeDo
