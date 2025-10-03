import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";

export function HelpTooltip({ content }: { content: string }) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <span className="ml-1 text-slate-400 hover:text-slate-600 cursor-pointer">
                    <HelpCircle className="w-4 h-4 inline" />
                </span>
            </TooltipTrigger>
            <TooltipContent className="max-w-lg whitespace-normal text-sm p-2 bg-white border shadow-md rounded-md">
                {content}
            </TooltipContent>
        </Tooltip>
    );
}
