import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock } from "lucide-react";
import { viewedit } from "@/assets/svg";


interface ViewDetailsProps {
  project: any;
  onClose: () => void;
  onEdit: (project: any) => void;
}

export default function ViewDetails({ project, onClose, onEdit }: ViewDetailsProps) {
  const [viewingProject, setViewingProject] = useState(project);

  const handleEdit = () => {
    onEdit(viewingProject);
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setViewingProject({
      ...viewingProject,
      notes: e.target.value,
    });
  };

  return (
    <div className="bg-white overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24">
              <path
                d="M19 12H5M12 19l-7-7 7-7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Button>
          <h1 className="text-xl font-semibold text-gray-900">
            {viewingProject.projectName}
          </h1>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-6">
        <div className="grid grid-cols-1 gap-6">
          {/* Project Details Section */}
          <div className="p-6 hover:shadow-lg transition-shadow border border-[#DEE8FD80] rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-black">
                Project Details
              </h2>
              <div  onClick={handleEdit} className="flex text-[#1877F2] cursor-pointer font-semibold gap-1">
              <img
                src={viewedit}
                alt="Edit"
               
                className="cursor-pointer hover:opacity-80 transition-opacity"
              />
              <span>Edit</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div className="space-y-5">
                <div>
                  <Label className="text-sm font-medium text-black">
                    Project Name
                  </Label>
                  <p className="text-sm text-[#696969]">
                    {viewingProject.projectName}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-black">
                    Project Type
                  </Label>
                  <p className="text-sm text-[#696969]">
                    {viewingProject.projectType || "Not specified"}
                  </p>
                </div>
              </div>
              <div className="space-y-5">
                <div>
                  <Label className="text-sm font-medium text-black">
                    Client Name
                  </Label>
                  <p className="text-sm text-[#696969]">
                    {viewingProject.clientName || "Not specified"}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-black">
                    Timeline
                  </Label>
                  <p className="text-sm text-[#696969]">
                    {viewingProject.startDate} to {viewingProject.endDate}
                  </p>
                </div>
              </div>
              <div className="space-y-5">
                <div>
                  <Label className="text-sm font-medium text-black">
                    Property Address
                  </Label>
                  <p className="text-sm text-[#696969]">
                    {viewingProject.propertyAddress || "Not specified"}
                  </p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-black">
                    Current Position
                  </Label>{" "}
                  <br />
                  <Badge className="inline-flex items-center bg-blue-100 text-blue-600 border border-blue-200 rounded-full px-3 py-1 text-xs font-medium">
                    <Clock className="w-3 h-3 mr-1" />
                    {viewingProject.status}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Details Section */}
          <div className="flex gap-6">
            <div className="p-6 flex-1 hover:shadow-lg transition-shadow border border-[#DEE8FD80] rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-black">
                  Financial Details
                </h2>
                <div  onClick={handleEdit} className="flex text-[#1877F2] cursor-pointer font-semibold gap-1">
              <img
                src={viewedit}
                alt="Edit"
               
                className="cursor-pointer hover:opacity-80 transition-opacity"
              />
              <span>Edit</span>
              </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-7">
                  <div>
                    <Label className="text-sm font-medium text-black">
                      Estimated Budget
                    </Label>
                    <p className="text-sm text-[#696969]">
                      $
                      {(
                        viewingProject.estimatedBudget || 0
                      ).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-black">
                      Projected Profit
                    </Label>
                    <p className="text-sm text-[#696969]">
                      $
                      {(
                        viewingProject.projectedProfit || 0
                      ).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="space-y-7">
                  <div>
                    <Label className="text-sm font-medium text-black">
                      Profit Margin
                    </Label>
                    <p className="text-sm text-[#696969]">
                      {viewingProject.estimatedBudget > 0
                        ? (
                            ((viewingProject.projectedProfit || 0) /
                              viewingProject.estimatedBudget) *
                            100
                          ).toFixed(1)
                        : "0"}
                      %
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-black">
                      Payment Terms
                    </Label>
                    <p className="text-sm text-[#696969]">
                      {viewingProject.paymentTerms || "Net 30"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Project Team Section */}
            <div className="p-6 flex-1 hover:shadow-lg transition-shadow border border-[#DEE8FD80] rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-black">
                  Project Team
                </h2>
               <div  onClick={handleEdit} className="flex text-[#1877F2] cursor-pointer font-semibold gap-1">
              <img
                src={viewedit}
                alt="Edit"
               
                className="cursor-pointer hover:opacity-80 transition-opacity"
              />
              <span>Edit</span>
              </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-7">
                  <div>
                    <Label className="text-sm font-medium text-black">
                      Crew Members
                    </Label>
                    <p className="text-sm text-[#696969]">
                      {viewingProject.crewMembers || 2} workers
                    </p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-black">
                      Current Phase
                    </Label>
                    <p className="text-sm text-[#696969]">
                      {viewingProject.phase}
                    </p>
                  </div>
                </div>
                <div className="space-y-7">
                  <div>
                    <Label className="text-sm font-medium text-black">
                      Team
                    </Label>
                    <div className="mt-1">
                      {viewingProject.crew?.map(
                        (member: string, idx: number) => (
                          <span
                            key={idx}
                            className="text-sm text-[#696969]"
                          >
                            {member}
                            {idx < viewingProject.crew.length - 1
                              ? ", "
                              : ""}
                          </span>
                        )
                      ) || (
                        <span className="text-sm text-gray-500">
                          Team not assigned
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project Notes Section */}
          <div className="p-6 hover:shadow-lg transition-shadow border border-[#DEE8FD80] rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-black">
                Project Notes
              </h2>
              <div  onClick={handleEdit} className="flex text-[#1877F2] cursor-pointer font-semibold gap-1">
              <img
                src={viewedit}
                alt="Edit"
               
                className="cursor-pointer hover:opacity-80 transition-opacity"
              />
              <span>Edit</span>
              </div>
            </div>
            <div className="min-h-[100px]">
              <Textarea
                placeholder="No additional notes provided for this project."
                value={viewingProject.notes || ""}
                onChange={handleNotesChange}
                className="min-h-[110px] resize-none border-gray-200 -pb-6"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}