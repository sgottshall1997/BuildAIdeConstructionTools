// components/ToolCard.tsx
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { tokenService } from "@/lib/token-service";
import { useAuthGuard } from "@/hooks/useAuthGuard";

export const ToolCard = ({ href, Icon, className, title, description, badgeText, cardClass }: any) => {
    const { redirectToLogin } = useAuthGuard();

    const handleClick = (e: React.MouseEvent) => {
        console.log("🔍 [TOOL CARD] Tool clicked:", title);
        
        // Check if user is authenticated
        if (!tokenService.isAuthenticated()) {
            console.log("❌ [TOOL CARD] User not authenticated, redirecting to login");
            e.preventDefault();
            redirectToLogin();
            return;
        }

        console.log("✅ [TOOL CARD] User is authenticated, proceeding with navigation");
    };

    return (
        <Link href={href} onClick={handleClick}>
            <Card
                className={`bg-white  auto-rows-fr dark:bg-slate-700  p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 ${cardClass} cursor-pointer`}
            >
                <div className="flex  items-center mb-3">
                    <Icon className={className} />
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white ml-3">{title}</h4>
                    {badgeText && (
                        <span className="ml-2 bg-green-100 text-green-800 text-xs rounded px-2 py-0.5">{badgeText}</span>
                    )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{description}</p>
            </Card>
        </Link>
    );
};
