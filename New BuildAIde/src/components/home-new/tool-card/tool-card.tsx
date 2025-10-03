import React from 'react'
import { Badge } from "@/components/ui/badge"
import { useLocation } from 'wouter'
import { tokenService } from '@/lib/token-service';
import { useAuthGuard } from '@/hooks/useAuthGuard';

const ToolCard = ({ tool, onMenuClick }: any) => {
    const IconComponent = tool.icon
    const [, setLocation] = useLocation()
    const { redirectToLogin } = useAuthGuard()

    const handleClick = () => {
        console.log("🔍 [TOOL CARD] Tool clicked:", tool.title);
        
        // Check if user is authenticated
        const isAuthenticated = tokenService.isAuthenticated();
        const accessToken = tokenService.getAccessToken();
        console.log("🔍 [TOOL CARD] Authentication check:", { isAuthenticated, hasAccessToken: !!accessToken });
        
        if (!isAuthenticated) {
            console.log("❌ [TOOL CARD] User not authenticated, redirecting to login");
            redirectToLogin();
            return;
        }

        console.log("✅ [TOOL CARD] User is authenticated, proceeding with navigation");
        
        if (tool.menuText) {
            // Check if this is a homeowner tool by looking at the menuText
            const homeownerTools = [
                "Budget Planner", "ROI Calculator", "Permit Research Tool", 
                "Renovation Concierge", "Home Renovation Assistant", 
                "Construction Lead Finder", "Contractor Quote Comparison", "AI Expense Tracker"
            ];
            
            if (homeownerTools.includes(tool.menuText)) {
                // Navigate to homeowner dashboard with page parameter
                setLocation(`/homeowner-dashboard?page=${encodeURIComponent(tool.menuText)}`);
            } else if (onMenuClick) {
                // Use sidebar navigation for professional tools
                onMenuClick(tool.menuText);
            }
        } else if (tool.link) {
            // Use direct routing for homeowner tools
            setLocation(tool.link)
        } else if (tool.menuText && onMenuClick) {
            // Use sidebar navigation for professional tools
            onMenuClick(tool.menuText)
        }
    }

    return (
        <div
            onClick={handleClick}
            className="bg-white rounded-[24px] p-6 w-full max-w-[382px] mx-auto shadow-lg transition-all duration-300 transform hover:scale-105 hover:shadow-md cursor-pointer"
        >
            <div className="flex items-start justify-between mb-4">
                <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center">
                    <IconComponent className="w-6 h-6 text-royalBlue" />
                </div>
                {tool.isNew && (
                    <Badge className="bg-yellow text-darkGray text-[10px] font-semibold px-2 py-1">
                        NEW
                    </Badge>
                )}
            </div>
            <h3 className="text-lg font-semibold text-darkGray mb-[10px]">
                {tool.title}
            </h3>
            <p className="text-sm text-dimGray leading-relaxed">
                {tool.description}
            </p>
        </div>
    )
}


export default ToolCard