import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Calendar, Plus, Edit, AlertTriangle, Timer, CheckCircle } from "lucide-react";
import { userSchbIcon } from "@/assets/svg";
import { X } from "lucide-react";
import { DialogClose } from "@radix-ui/react-dialog";

interface CreateNewProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectForm: ProjectForm;
  setProjectForm: (
    form: ProjectForm | ((prev: ProjectForm) => ProjectForm)
  ) => void;
  isGeneratingTimeline: boolean;
  handleCreateProject: () => void;
  createNewProject: () => void;
  addMajorTask: (task: string) => void;
  removeMajorTask: (task: string) => void;
  addProjectStep: () => void;
  removeProjectStep: (stepId: string) => void;
  editProjectStep: (step: any) => void;
  calculateStepPayments: () => any;
}

// Add type alias for projectForm
type ProjectForm = {
  projectName: string;
  projectType: string;
  size: string;
  startDate: string;
  budget: string;
  majorTasks: string[];
  clientName: string;
  propertyAddress: string;
  estimatedDuration: number;
  crewMembers: number;
  estimatedBudget: number;
  projectedProfit: number;
  notes: string;
  upfrontPercent: number;
  midProjectPercent: number;
  finalPercent: number;
  paymentTerms: string;
  useDetailedSteps: boolean;
  projectSteps: any[];
};

export default function CreateNewProjectDialog({
  open,
  onOpenChange,
  projectForm,
  setProjectForm,
  isGeneratingTimeline,
  handleCreateProject,
  createNewProject,
  addMajorTask,
  removeMajorTask,
  addProjectStep,
  removeProjectStep,
  editProjectStep,
  calculateStepPayments,
}: CreateNewProjectDialogProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleGenerateTimeline = () => {
    if (
      !projectForm.projectName ||
      !projectForm.projectType ||
      !projectForm.startDate
    ) {
      return;
    }
    setShowConfirmation(true);
  };

  const handleConfirmAndGenerate = () => {
    setShowConfirmation(false);
    createNewProject();
  };

  const handleBackToEdit = () => {
    setShowConfirmation(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent  className="max-w-3xl max-h-[90vh] flex flex-col p-0 [&>button.absolute]:hidden rounded-[12px] sm:rounded-2xl mx-2 sm:mx-4">
        {/* Fixed Header */}
        <div className="flex-shrink-0 p-4 sm:p-6 py-3 sm:py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] rounded-lg flex items-center justify-center bg-[#1877F21A]">
                <img
                  src={userSchbIcon}
                  alt="User Schedule"
                  className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px]"
                />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Create New Project Timeline
                </h2>
                <p className="text-xs sm:text-sm font-normal text-gray-500">
                  Create a new project
                </p>
              </div>
            </div>
            <DialogClose asChild>
              <X className="h-6 w-6 sm:h-7 sm:w-7 text-gray-800 cursor-pointer" />
            </DialogClose>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 pt-3 sm:pt-4 [&::-webkit-scrollbar-track]:hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-gray-400">
          <div className="space-y-4 sm:space-y-6 pr-1 sm:pr-2">
            {/* Project Details Section */}
            <div className="space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                Project Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label
                    htmlFor="projectName"
                    className="text-xs sm:text-sm font-medium text-gray-700"
                  >
                    Project Name *
                  </Label>
                  <Input
                    id="projectName"
                    placeholder="Kitchen Renovation - 123 Oak St"
                    value={projectForm.projectName}
                    onChange={(e) =>
                      setProjectForm((prev: ProjectForm) => ({
                        ...prev,
                        projectName: e.target.value,
                      }))
                    }
                    className="w-full rounded-[8px] sm:rounded-xl text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="projectType"
                    className="text-xs sm:text-sm font-medium text-gray-700"
                  >
                    Project Type *
                  </Label>
                  <Input
                    id="projectType"
                    placeholder="Kitchen Renovation"
                    value={projectForm.projectType}
                    onChange={(e) =>
                      setProjectForm((prev: ProjectForm) => ({
                        ...prev,
                        projectType: e.target.value,
                      }))
                    }
                    className="w-full rounded-[8px] sm:rounded-xl text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="size"
                    className="text-xs sm:text-sm font-medium text-gray-700"
                  >
                    Project Size (sq ft)
                  </Label>
                  <Input
                    id="size"
                    type="number"
                    placeholder="350"
                    value={projectForm.size}
                    onChange={(e) =>
                      setProjectForm((prev: ProjectForm) => ({
                        ...prev,
                        size: e.target.value,
                      }))
                    }
                    className="w-full rounded-[8px] sm:rounded-xl text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label
                    htmlFor="startDate"
                    className="text-sm font-medium text-gray-700"
                  >
                    Start Date *
                  </Label>
                  <div className="relative">
                    <Input
                      id="startDate"
                      placeholder="dd/mm/yyyy"
                      value={projectForm.startDate}
                      onChange={(e) =>
                        setProjectForm((prev: ProjectForm) => ({
                          ...prev,
                          startDate: e.target.value,
                        }))
                      }
                      className="w-full rounded-xl pr-10"
                    />
                    <Calendar
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-black cursor-pointer hover:text-gray-600"
                      onClick={() => setShowDatePicker(!showDatePicker)}
                    />
                    {showDatePicker && (
                      <div className="absolute top-full left-0 right-0 mt-1 z-20 bg-white border border-gray-200 rounded-xl shadow-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <button
                            onClick={() => {
                              const currentDate = new Date();
                              currentDate.setMonth(currentDate.getMonth() - 1);
                              setShowDatePicker(false);
                            }}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                              />
                            </svg>
                          </button>
                          <span className="font-medium text-gray-900">
                            {new Date().toLocaleDateString("en-US", {
                              month: "long",
                              year: "numeric",
                            })}
                          </span>
                          <button
                            onClick={() => {
                              const currentDate = new Date();
                              currentDate.setMonth(currentDate.getMonth() + 1);
                              setShowDatePicker(false);
                            }}
                            className="p-1 hover:bg-gray-100 rounded"
                          >
                            <svg
                              className="w-4 h-4"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                              />
                            </svg>
                          </button>
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-xs text-gray-500 mb-2">
                          {[
                            "Sun",
                            "Mon",
                            "Tue",
                            "Wed",
                            "Thu",
                            "Fri",
                            "Sat",
                          ].map((day) => (
                            <div key={day} className="text-center py-1">
                              {day}
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                          {Array.from({ length: 35 }, (_, i) => {
                            const date = new Date();
                            date.setDate(1);
                            date.setDate(i - date.getDay() + 1);
                            const isCurrentMonth =
                              date.getMonth() === new Date().getMonth();
                            const isToday =
                              date.toDateString() === new Date().toDateString();
                            const isSelected =
                              projectForm.startDate &&
                              date.toDateString() ===
                                new Date(projectForm.startDate).toDateString();

                            return (
                              <button
                                key={i}
                                onClick={() => {
                                  setProjectForm((prev: ProjectForm) => ({
                                    ...prev,
                                    startDate: date.toISOString().split("T")[0],
                                  }));
                                  setShowDatePicker(false);
                                }}
                                className={`p-2 text-xs rounded hover:bg-blue-50 ${
                                  !isCurrentMonth
                                    ? "text-gray-300"
                                    : isToday
                                    ? "bg-blue-100 text-blue-600 font-semibold"
                                    : isSelected
                                    ? "bg-blue-600 text-white"
                                    : "text-gray-700"
                                }`}
                              >
                                {date.getDate()}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label
                    htmlFor="budget"
                    className="text-sm font-medium text-gray-700"
                  >
                    Estimated Budget (Optional)
                  </Label>
                  <Input
                    id="budget"
                    type="number"
                    placeholder="2500"
                    value={projectForm.budget}
                    onChange={(e) =>
                      setProjectForm((prev: ProjectForm) => ({
                        ...prev,
                        budget: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl"
                  />
                  <p className="text-xs text-gray-500">
                    Leave blank for AI estimation based on project type and size
                  </p>
                </div>
              </div>
            </div>

            {/* Detailed Project Steps Option */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="useDetailedSteps"
                  checked={projectForm.useDetailedSteps}
                  onChange={(e) =>
                    setProjectForm((prev: ProjectForm) => ({
                      ...prev,
                      useDetailedSteps: e.target.checked,
                    }))
                  }
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <Label
                  htmlFor="useDetailedSteps"
                  className="text-sm font-medium text-gray-700"
                >
                  Use detailed project steps with custom payment schedule
                </Label>
              </div>
              <p className="text-xs text-gray-500 ml-7">
                Enable this to define specific project phases with individual
                payment schedules and subtasks
              </p>
            </div>

            {!projectForm.useDetailedSteps ? (
              /* Major Tasks Section */
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Major Tasks (Optional)
                </h3>
                <p className="text-sm text-gray-600">
                  Add specific tasks for your project. If left empty, AI will
                  generate standard tasks.
                </p>

                <div className="flex gap-2">
                  <Input
                    placeholder="Enter a task (e.g., install cabinets)"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addMajorTask((e.target as HTMLInputElement).value);
                        (e.target as HTMLInputElement).value = "";
                      }
                    }}
                    className="w-5/6 rounded-xl"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={(e) => {
                      const input =
                        e.currentTarget.parentElement?.querySelector(
                          "input"
                        ) as HTMLInputElement;
                      if (input) {
                        addMajorTask(input.value);
                        input.value = "";
                      }
                    }}
                    className="bg-[#DBEAFE] text-blue-600 border-[#DBEAFE] hover:bg-[#DBEAFE]/90 hover:border-[#DBEAFE]/90 hover:text-blue-900 rounded-xl w-1/6 h-[44px]"
                  >
                    Add
                  </Button>
                </div>

                {projectForm.majorTasks.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-gray-700">
                      Added Tasks:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {projectForm.majorTasks.map(
                        (task: string, index: number) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                            onClick={() => removeMajorTask(task)}
                          >
                            {task} ×
                          </Badge>
                        )
                      )}
                    </div>
                    <p className="text-xs text-gray-500">
                      Click to remove tasks
                    </p>
                  </div>
                )}
              </div>
            ) : (
              /* Project Steps Section */
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Project Steps
                  </h3>
                  <Button
                    type="button"
                    size="sm"
                    onClick={addProjectStep}
                    className="bg-[#DBEAFE] text-blue-600 border-[#DBEAFE] hover:bg-[#DBEAFE]/90 hover:border-[#DBEAFE]/90 hover:text-blue-900 rounded-xl"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Step
                  </Button>
                </div>

                {projectForm.projectSteps.length === 0 ? (
                  <div className="text-center py-8 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                    <p className="text-gray-500">No project steps defined</p>
                    <p className="text-xs text-gray-400">
                      Click "Add Step" to create detailed project phases
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {projectForm.projectSteps.map(
                      (step: any, index: number) => (
                        <div
                          key={step.id}
                          className="p-4 border rounded-lg bg-gray-50"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium text-gray-900">
                                Step {index + 1}
                              </span>
                              <Badge
                                variant="outline"
                                className="bg-blue-50 text-blue-700 border-blue-200"
                              >
                                {step.paymentPercent}% payment
                              </Badge>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => editProjectStep(step)}
                                className="border-gray-300 hover:bg-gray-50"
                              >
                                <Edit className="w-3 h-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => removeProjectStep(step.id)}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                <AlertTriangle className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                          <p className="text-sm text-gray-600">
                            {step.name || "Unnamed step"} -{" "}
                            {step.description || "No description"}
                          </p>
                          {step.subtasks && step.subtasks.length > 0 && (
                            <p className="text-xs text-gray-500 mt-2">
                              {step.subtasks.length} subtask(s) defined
                            </p>
                          )}
                        </div>
                      )
                    )}

                    {(() => {
                      const payments = calculateStepPayments();
                      return (
                        <div
                          className={`p-3 rounded-lg text-sm ${
                            payments.isValid
                              ? "bg-green-50 text-green-700 border border-green-200"
                              : "bg-orange-50 text-orange-700 border border-orange-200"
                          }`}
                        >
                          Payment allocation: {payments.totalPercent}% of total
                          budget
                          {!payments.isValid && (
                            <span className="ml-2">
                              (
                              {payments.remaining > 0
                                ? `${payments.remaining}% remaining`
                                : `${Math.abs(
                                    payments.remaining
                                  )}% over budget`}
                              )
                            </span>
                          )}
                        </div>
                      );
                    })()}
                  </div>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-6">
              <Button
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="border-[#1D3679] text-[#1D3679] hover:bg-gray-50 py-3 rounded-xl w-40"
              >
                Cancel
              </Button>
              <Button
                onClick={handleGenerateTimeline}
                disabled={isGeneratingTimeline}
                className="bg-[#1D3679] hover:bg-[#1D3679]/90 text-white py-3  rounded-xl w-56"
              >
                {isGeneratingTimeline ? (
                  <>
                    <Timer className="w-4 h-4 mr-2 animate-spin" />
                    Generating Timeline...
                  </>
                ) : (
                  "Generate Timeline"
                )}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>

      {/* Confirmation Dialog */}
      {showConfirmation && (
        <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
          <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0 [&>button.absolute]:hidden rounded-2xl">
            {/* Fixed Header */}
            <div className="flex-shrink-0 p-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px] rounded-lg flex items-center justify-center bg-[#1877F21A]">
                      <img
                        src={userSchbIcon}
                        alt="User Schedule"
                        className="w-[40px] h-[40px] sm:w-[50px] sm:h-[50px]"
                      />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                        Confirm Project Details
                      </h2>
                      <p className="text-xs sm:text-sm font-normal text-gray-500">
                        Review your project details before generating timeline
                      </p>
                    </div>
                  </div>
                  <DialogClose asChild>
                    <X className="h-6 w-6 sm:h-7 sm:w-7 text-gray-800 cursor-pointer" />
                  </DialogClose>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 pt-3 sm:pt-4 [&::-webkit-scrollbar-track]:hidden [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:hover:bg-gray-400">
              <div className="space-y-4 sm:space-y-6 pr-1 sm:pr-2">
                {/* Project Summary */}
                <div className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">
                    Project Summary
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm">
                    <div className="space-y-2">
                      <Label className="text-xs sm:text-sm font-medium text-gray-700">
                        Project Name
                      </Label>
                      <p className="text-gray-900 font-medium">{projectForm.projectName}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs sm:text-sm font-medium text-gray-700">
                        Project Type
                      </Label>
                      <p className="text-gray-900 font-medium">{projectForm.projectType}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs sm:text-sm font-medium text-gray-700">
                        Start Date
                      </Label>
                      <p className="text-gray-900 font-medium">{projectForm.startDate}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs sm:text-sm font-medium text-gray-700">
                        Size
                      </Label>
                      <p className="text-gray-900 font-medium">{projectForm.size ? `${projectForm.size} sq ft` : 'Not specified'}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs sm:text-sm font-medium text-gray-700">
                        Budget
                      </Label>
                      <p className="text-gray-900 font-medium">{projectForm.budget ? `$${parseInt(projectForm.budget).toLocaleString()}` : 'AI estimated'}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs sm:text-sm font-medium text-gray-700">
                        Client
                      </Label>
                      <p className="text-gray-900 font-medium">{projectForm.clientName || 'Not specified'}</p>
                    </div>
                  </div>
                </div>

                {/* Major Tasks or Project Steps */}
                {!projectForm.useDetailedSteps ? (
                  <div className="bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Major Tasks
                    </h3>
                    {projectForm.majorTasks.length > 0 ? (
                      <div className="space-y-3">
                        {projectForm.majorTasks.map((task, index) => (
                          <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-gray-700 font-medium">{task}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 italic">AI will generate standard tasks based on project type</p>
                    )}
                  </div>
                ) : (
                  <div className="bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      Project Steps
                    </h3>
                    {projectForm.projectSteps.length > 0 ? (
                      <div className="space-y-3">
                        {projectForm.projectSteps.map((step, index) => (
                          <div key={step.id} className="bg-gray-50 p-4 rounded-lg border">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-medium text-gray-900">
                                Step {index + 1}: {step.name || 'Unnamed step'}
                              </span>
                              <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                                {step.paymentPercent}% payment
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">
                              {step.description || 'No description'}
                            </p>
                            {step.subtasks && step.subtasks.length > 0 && (
                              <p className="text-xs text-gray-500 mt-2">
                                {step.subtasks.length} subtask(s) defined
                              </p>
                            )}
                          </div>
                        ))}
                        {(() => {
                          const payments = calculateStepPayments();
                          return (
                            <div className={`p-4 rounded-lg text-sm ${
                              payments.isValid
                                ? "bg-green-50 text-green-700 border border-green-200"
                                : "bg-orange-50 text-orange-700 border border-orange-200"
                            }`}>
                              Payment allocation: {payments.totalPercent}% of total budget
                              {!payments.isValid && (
                                <span className="ml-2">
                                  ({payments.remaining > 0
                                    ? `${payments.remaining}% remaining`
                                    : `${Math.abs(payments.remaining)}% over budget`}
                                  )
                                </span>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    ) : (
                      <p className="text-gray-500 italic">No detailed steps defined</p>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 sm:pt-6">
                  <Button
                    variant="outline"
                    onClick={handleBackToEdit}
                    className="border-[#1D3679] text-[#1D3679] hover:bg-gray-50 py-2 sm:py-3 rounded-[8px] sm:rounded-xl w-full sm:w-40 text-sm sm:text-base"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleConfirmAndGenerate}
                    disabled={isGeneratingTimeline}
                    className="bg-[#1D3679] hover:bg-[#1D3679]/90 text-white py-2 sm:py-3 rounded-[8px] sm:rounded-xl w-full sm:w-56 text-sm sm:text-base"
                  >
                    {isGeneratingTimeline ? (
                      <>
                        <Timer className="w-4 h-4 mr-2 animate-spin" />
                        <span className="sm:hidden">Generating...</span>
                        <span className="hidden sm:inline">Generating Timeline...</span>
                      </>
                    ) : (
                      "Generate Timeline"
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </Dialog>
  );
}
