import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Brain, Timer, AlertTriangle, TrendingUp, CheckCircle } from "lucide-react";

interface OptimizationResultsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  processingTime: string;
  conflicts: any[];
  improvements: any[];
  onApplyOptimizations: () => void;
}

export default function OptimizationResultsDialog({
  open,
  onOpenChange,
  processingTime,
  conflicts,
  improvements,
  onApplyOptimizations
}: OptimizationResultsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl [&>button.absolute]:hidden">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-lg flex items-center justify-center bg-[#1877F21A]">
                <Brain className="w-5 h-5 text-[#1877F2]" />
              </div>
              <div>
                <DialogTitle>AI Schedule Optimization Results</DialogTitle>
                <p className="text-[16px] text-gray-600 mt-1.5">Results in {processingTime}</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="h-14 w-14 p-0 text-gray-800 hover:bg-transparent"
            >
              <span className="sr-only">Close</span>
              <svg
                className="h-10 w-10"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </Button>
          </div>
        </DialogHeader>
        
        {/* Border separator */}
        <div className="my-3 -mx-6 border border-[#E2E8F080]"></div>

        <div className="space-y-4">
          {/* Conflicts Detected */}
          {conflicts && conflicts.length > 0 && (
            <div className="p-4 bg-[#DF04081A] rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-medium text-[#DF0408]">
                  Conflicts Detected ({conflicts.length})
                </span>
              </div>
              <div className="space-y-2">
                {conflicts.map((conflict: any, index: number) => (
                  <div key={index} className="text-sm text-[#DF0408]/70">
                    • {conflict.description}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Optimization Opportunities */}
          {improvements && improvements.length > 0 && (
            <div className="p-4 bg-[#0080001A] rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-medium text-[#16A34A]">
                  Optimization Opportunities ({improvements.length})
                </span>
              </div>
              <div className="space-y-2">
                {improvements.map((improvement: any, index: number) => (
                  <div key={index} className="text-sm text-[#16A34A]">
                    • {improvement.recommendation}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Summary */}
          <div className="p-4 bg-[#1877F21A] rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-medium text-[#1877F2]">
                Summary
              </span>
            </div>
            <p className="text-sm text-[#1877F2]">
              By resolving task overlaps and aligning resources effectively, the project maintains momentum and reduces idle time, preventing potential delays. Strategic crew management and continuous monitoring will be key to ensure timely project completion by the 2025-06-25 deadline.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-6">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="border-[#1D3679] text-[#1D3679] hover:bg-gray-50 py-3 rounded-xl w-40"
            >
              Close
            </Button>
            <Button
              onClick={onApplyOptimizations}
              className="bg-[#1D3679] hover:bg-[#1D3679]/90 text-white py-3 rounded-xl w-70"
            >
              Apply Recommendations
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}