import React, { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import FeedbackButton from "@/components/feedback-button";
import PaymentTimeline from "@/components/payment-timeline";
import {
  Calendar,
  Clock,
  Users,
  AlertTriangle,
  Zap,
  Edit,
  CheckCircle,
  Plus,
  BarChart3,
  Brain,
  TrendingUp,
  Timer,
  DollarSign,
  FileText,
  Trash2,
  SquarePen,
  Eye,
  Clock1,
  Clock10,
  Clock5,
  X,
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { kitchen } from "@/assets/svg";
import ViewDetails from "@/components/viewdetailscheduler";
import SampleProjectLoader from "@/components/loadsampledash";
import OptimizationResultsDialog from "@/components/optimizeresultdash";
import CreateNewProjectDialog from "@/components/createnewprojectdash";
import {
  mockSchedules,
  sampleBathroomSchedule,
} from "@/components/datascheduler/schduler";
import ProjectList from "@/components/projectlistdash";
import StepEditForm from "@/components/stepeditformdash";

export default function Scheduler() {
  const [schedules, setSchedules] = useState(mockSchedules);
  const [selectedSchedule, setSelectedSchedule] = useState<string | null>(null);
  const [taskSchedule, setTaskSchedule] = useState<any[]>([]);
  const [isOptimizing, setIsOptimizing] = useState<boolean>(false);
  const [optimizationResults, setOptimizationResults] = useState<any>(null);
  const [showOptimizationDialog, setShowOptimizationDialog] =
    useState<boolean>(false);
  const [showProjectForm, setShowProjectForm] = useState<boolean>(false);
  const [processingTime, setProcessingTime] = useState<string>("");
  const [isGeneratingTimeline, setIsGeneratingTimeline] = useState(false);
  const [currentProject, setCurrentProject] = useState<any>(null);
  const [showEditDialog, setShowEditDialog] = useState<boolean>(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState<boolean>(false);
  const [showViewDialog, setShowViewDialog] = useState<boolean>(false);
  const [editingProject, setEditingProject] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<string>("timeline");
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(
    null
  );
  const [viewingProject, setViewingProject] = useState<any>(null);
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const { toast } = useToast();

  // Project form state
  const [projectForm, setProjectForm] = useState({
    projectName: "",
    projectType: "",
    size: "",
    startDate: "",
    budget: "",
    majorTasks: [] as string[],
    clientName: "",
    propertyAddress: "",
    estimatedDuration: 0,
    crewMembers: 2,
    estimatedBudget: 0,
    projectedProfit: 0,
    notes: "",
    upfrontPercent: 25,
    midProjectPercent: 50,
    finalPercent: 25,
    paymentTerms: "Net 30",
    useDetailedSteps: false,
    projectSteps: [] as any[],
  });

  const [showStepsDialog, setShowStepsDialog] = useState(false);
  const [editingStep, setEditingStep] = useState<any>(null);
  const [showStepEditDialog, setShowStepEditDialog] = useState(false);

  // Load sample bathroom remodel schedule for demo
  const loadBathroomRemodel = () => {
    setTaskSchedule(sampleBathroomSchedule);
    setSelectedSchedule("bathroom-demo");
    toast({
      title: "Sample Schedule Loaded! 🛁",
      description:
        "Bathroom remodel timeline with 7 tasks and conflict detection",
    });
  };

  // AI Timeline Generation Mutation
  const generateTimelineMutation = useMutation({
    mutationFn: async (projectData: any) => {
      const response = await apiRequest(
        "POST",
        "/api/generate-project-timeline",
        projectData
      );

      if (!response.ok) {
        throw new Error("Failed to generate timeline");
      }

      return response.json();
    },
    onSuccess: (data) => {
      // Convert AI timeline to task schedule format
      const generatedTasks = data.timeline.map((task: any, index: number) => ({
        id: `task-${index + 1}`,
        task: task.task,
        start: calculateStartDate(projectForm.startDate, task.startWeek),
        end: calculateEndDate(projectForm.startDate, task.endWeek),
        status: "pending",
        crew: "TBD",
        dependency: task.dependencies?.[0] || null,
        conflict: false,
        category: task.category,
        criticalPath: task.criticalPath,
      }));

      setTaskSchedule(generatedTasks);
      setCurrentProject({
        ...projectForm,
        timeline: data,
        estimatedCost: calculateProjectCost(
          projectForm.projectType,
          projectForm.size,
          projectForm.budget
        ),
      });
      setSelectedSchedule(`custom-${Date.now()}`);
      setIsGeneratingTimeline(false);
      setShowProjectForm(false);

      toast({
        title: "Timeline Generated Successfully!",
        description: `Created ${generatedTasks.length} tasks with ${data.totalDuration} week duration`,
      });
    },
    onError: (error: any) => {
      setIsGeneratingTimeline(false);
      toast({
        title: "Timeline Generation Failed",
        description:
          error?.message ||
          "Unable to generate project timeline. Please try again.",
        variant: "destructive",
      });
    },
  });

  // AI Schedule Optimization Mutation
  const optimizeMutation = useMutation({
    mutationFn: async ({
      tasks,
      projectDeadline,
    }: {
      tasks: any[];
      projectDeadline: string;
    }) => {
      const startTime = Date.now();
      const response = await apiRequest("POST", "/api/optimize-schedule", {
        tasks,
        projectDeadline,
      });

      if (!response.ok) {
        throw new Error("Failed to optimize schedule");
      }

      const data = await response.json();
      const endTime = Date.now();
      setProcessingTime(`${((endTime - startTime) / 1000).toFixed(1)}s`);
      return data;
    },
    onSuccess: (data) => {
      setOptimizationResults(data.optimization);
      setShowOptimizationDialog(true);
      setIsOptimizing(false);

      toast({
        title: "AI Schedule Analysis Complete!",
        description: `Found ${data.optimization.conflicts?.length || 0
          } conflicts and ${data.optimization.improvements?.length || 0
          } optimizations`,
      });
    },
    onError: (error: any) => {
      setIsOptimizing(false);
      toast({
        title: "Analysis Failed",
        description:
          error?.message || "Unable to optimize schedule. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Helper functions for date calculations
  const calculateStartDate = (projectStart: string, weekNumber: number) => {
    const start = new Date(projectStart);
    start.setDate(start.getDate() + (weekNumber - 1) * 7);
    return start.toISOString().split("T")[0];
  };

  const calculateEndDate = (projectStart: string, weekNumber: number) => {
    const start = new Date(projectStart);
    start.setDate(start.getDate() + weekNumber * 7 - 1);
    return start.toISOString().split("T")[0];
  };

  const calculateProjectCost = (
    projectType: string,
    size: string,
    budget: string
  ) => {
    const budgetNum = parseFloat(budget) || 0;
    if (budgetNum > 0) return budgetNum;

    // Fallback estimation based on project type and size
    const baseCosts: any = {
      kitchen: 25000,
      bathroom: 15000,
      addition: 50000,
      basement: 30000,
      "whole-house": 150000,
      exterior: 20000,
    };

    const sizeMultipliers: any = {
      small: 0.7,
      medium: 1.0,
      large: 1.5,
      "extra-large": 2.0,
    };

    return (baseCosts[projectType] || 25000) * (sizeMultipliers[size] || 1.0);
  };

  // Project form handlers
  const handleCreateProject = () => {
    if (
      !projectForm.projectName ||
      !projectForm.projectType ||
      !projectForm.startDate
    ) {
      toast({
        title: "Missing Information",
        description: "Please fill in project name, type, and start date",
        variant: "destructive",
      });
      return;
    }

    setIsGeneratingTimeline(true);
    generateTimelineMutation.mutate({
      projectType: projectForm.projectType,
      size: projectForm.size || "medium",
      startDate: projectForm.startDate,
      majorTasks:
        projectForm.majorTasks.length > 0 ? projectForm.majorTasks : [],
    });
  };

  const createNewProject = () => {
    const newProject = {
      id: `project-${Date.now()}`,
      projectName: projectForm.projectName,
      startDate: projectForm.startDate,
      endDate: "", // Will be calculated based on timeline
      status: "Planning",
      crew: [],
      phase: "Planning",
      tasks: [],
      // Additional properties for the new project
      projectType: projectForm.projectType,
      size: projectForm.size || "medium",
      estimatedBudget: parseFloat(projectForm.budget) || 0,
      clientName: projectForm.clientName || "",
      propertyAddress: projectForm.propertyAddress || "",
      estimatedDuration: 0,
      crewMembers: projectForm.crewMembers || 2,
      projectedProfit: 0,
      notes: projectForm.notes || "",
      upfrontPercent: projectForm.upfrontPercent || 25,
      midProjectPercent: projectForm.midProjectPercent || 50,
      finalPercent: projectForm.finalPercent || 25,
      paymentTerms: projectForm.paymentTerms || "Net 30",
      createdAt: new Date().toISOString(),
      timeline: null,
      estimatedCost: calculateProjectCost(
        projectForm.projectType,
        projectForm.size,
        projectForm.budget
      ),
    };

    setSchedules((prev) => [newProject, ...prev]);
    setShowProjectForm(false);
    
    // Reset form
    setProjectForm({
      projectName: "",
      projectType: "",
      size: "",
      startDate: "",
      budget: "",
      majorTasks: [],
      clientName: "",
      propertyAddress: "",
      estimatedDuration: 0,
      crewMembers: 2,
      estimatedBudget: 0,
      projectedProfit: 0,
      notes: "",
      upfrontPercent: 25,
      midProjectPercent: 50,
      finalPercent: 25,
      paymentTerms: "Net 30",
      useDetailedSteps: false,
      projectSteps: [],
    });

    toast({
      title: "Project Created Successfully! 🎉",
      description: `${newProject.projectName} has been added to your project list`,
    });
  };

  const addMajorTask = (task: string) => {
    if (task.trim() && !projectForm.majorTasks.includes(task.trim())) {
      setProjectForm((prev) => ({
        ...prev,
        majorTasks: [...prev.majorTasks, task.trim()],
      }));
    }
  };

  const removeMajorTask = (taskToRemove: string) => {
    setProjectForm((prev) => ({
      ...prev,
      majorTasks: prev.majorTasks.filter((task) => task !== taskToRemove),
    }));
  };

  const optimizeSchedule = () => {
    if (taskSchedule.length === 0) return;

    setIsOptimizing(true);

    // Simulate API processing time
    setTimeout(() => {
      // Mock optimization results
      const mockResults = {
        optimization: {
          conflicts: [
            {
              description:
                "Electrical rough-in overlaps with rough plumbing by 2 days",
            },
          ],
          improvements: [
            {
              taskId: "3",
              recommendation:
                "Adjust 'Electrical rough-in' to start immediately after 'Rough plumbing' completion.",
            },
            {
              taskId: "2",
              recommendation:
                "Consider using different crews for 'Rough plumbing' and 'Fixture installation' if possible.",
            },
            {
              taskId: "5",
              recommendation:
                "Daily review meetings to monitor 'Rough plumbing' and 'Tile installation' progress.",
            },
          ],
        },
      };

      setOptimizationResults(mockResults.optimization);
      setShowOptimizationDialog(true);
      setIsOptimizing(false);
      setProcessingTime("8.9s");

      toast({
        title: "AI Schedule Analysis Complete!",
        description: `Found ${mockResults.optimization.conflicts.length} conflicts and ${mockResults.optimization.improvements.length} optimizations`,
      });
    }, 2000); // 2 second delay to simulate processing
  };

  const applyOptimizations = () => {
    if (!optimizationResults) return;

    const optimizedTasks = taskSchedule.map((task) => ({
      ...task,
      optimized: true,
      conflict: false,
      aiRecommendation:
        optimizationResults.improvements?.find(
          (imp: any) => imp.taskId === task.id
        )?.recommendation || null,
    }));

    setTaskSchedule(optimizedTasks);
    setShowOptimizationDialog(false);

    toast({
      title: "✅ Optimizations Applied!",
      description: "Schedule updated with AI recommendations",
    });
  };

  // Project management functions
  const openEditProject = (project: any) => {
    setEditingProject(project);
    setProjectForm({
      ...projectForm,
      projectName: project.projectName || "",
      projectType: project.projectType || "",
      size: project.size || "",
      startDate: project.startDate || "",
      budget: project.estimatedBudget?.toString() || "",
      clientName: project.clientName || "",
      propertyAddress: project.propertyAddress || "",
      estimatedDuration: project.estimatedDuration || 0,
      crewMembers: project.crewMembers || 2,
      estimatedBudget: project.estimatedBudget || 0,
      projectedProfit: project.projectedProfit || 0,
      notes: project.notes || "",
      upfrontPercent: project.upfrontPercent || 25,
      midProjectPercent: project.midProjectPercent || 50,
      finalPercent: project.finalPercent || 25,
      paymentTerms: project.paymentTerms || "Net 30",
    });
    setShowEditDialog(true);
  };

  const openViewProject = (project: any) => {
    setViewingProject(project);
    setShowViewDialog(true);
  };

  const openDeleteDialog = (projectId: string) => {
    setDeletingProjectId(projectId);
    setShowDeleteDialog(true);
  };

  const deleteProject = () => {
    if (!deletingProjectId) return;

    setSchedules((prev) => prev.filter((p) => p.id !== deletingProjectId));
    setShowDeleteDialog(false);
    setDeletingProjectId(null);

    toast({
      title: "Project Deleted",
      description: "Project has been successfully removed",
    });
  };

  const deletingProject = schedules.find((p) => p.id === deletingProjectId);

  const saveProjectEdit = () => {
    if (!editingProject) return;

    const updatedProject = {
      ...editingProject,
      ...projectForm,
      estimatedBudget: parseFloat(projectForm.budget) || 0,
      profitMargin:
        projectForm.estimatedBudget > 0
          ? (
            (projectForm.projectedProfit / projectForm.estimatedBudget) *
            100
          ).toFixed(1)
          : "0",
    };

    setSchedules((prev) =>
      prev.map((p) => (p.id === editingProject.id ? updatedProject : p))
    );

    setShowEditDialog(false);
    setEditingProject(null);

    toast({
      title: "Project Updated",
      description: "Project details have been saved successfully",
    });
  };

  // Step management functions
  const addProjectStep = () => {
    const newStep = {
      id: Date.now().toString(),
      name: "",
      description: "",
      estimatedDuration: 1,
      cost: 0,
      paymentPercent: 0,
      startDate: "",
      endDate: "",
      status: "pending",
      subtasks: [],
      notes: "",
      dependencies: [],
    };

    setProjectForm((prev) => ({
      ...prev,
      projectSteps: [...prev.projectSteps, newStep],
    }));
  };

  const removeProjectStep = (stepId: string) => {
    setProjectForm((prev) => ({
      ...prev,
      projectSteps: prev.projectSteps.filter((step) => step.id !== stepId),
    }));
  };

  const editProjectStep = (step: any) => {
    setEditingStep(step);
    setShowStepEditDialog(true);
  };

  const saveStepEdit = (updatedStep: any) => {
    setProjectForm((prev) => ({
      ...prev,
      projectSteps: prev.projectSteps.map((step) =>
        step.id === updatedStep.id ? updatedStep : step
      ),
    }));
    setShowStepEditDialog(false);
    setEditingStep(null);

    toast({
      title: "Step Updated",
      description: "Project step has been saved successfully",
    });
  };

  const addSubtask = (stepId: string, subtaskName: string) => {
    if (!subtaskName.trim()) return;

    setProjectForm((prev) => ({
      ...prev,
      projectSteps: prev.projectSteps.map((step) =>
        step.id === stepId
          ? {
            ...step,
            subtasks: [
              ...(step.subtasks || []),
              {
                id: Date.now().toString(),
                name: subtaskName.trim(),
                completed: false,
                notes: "",
              },
            ],
          }
          : step
      ),
    }));
  };

  const removeSubtask = (stepId: string, subtaskId: string) => {
    setProjectForm((prev) => ({
      ...prev,
      projectSteps: prev.projectSteps.map((step) =>
        step.id === stepId
          ? {
            ...step,
            subtasks: (step.subtasks || []).filter(
              (subtask: any) => subtask.id !== subtaskId
            ),
          }
          : step
      ),
    }));
  };

  const calculateStepPayments = () => {
    const totalPercent = projectForm.projectSteps.reduce(
      (sum, step) => sum + (step.paymentPercent || 0),
      0
    );
    return {
      totalPercent,
      isValid: totalPercent === 100,
      remaining: 100 - totalPercent,
    };
  };

  // Get task status styling
  const getTaskStatusColor = (status: string, conflict: boolean) => {
    if (conflict) return "bg-red-500 text-white";
    switch (status) {
      case "completed":
        return "bg-green-500 text-white";
      case "in-progress":
        return "bg-blue-500 text-white";
      case "pending":
        return "bg-slate-300 text-slate-700";
      default:
        return "bg-slate-200 text-slate-600";
    }
  };

  // Edit task details
  const openTaskEditor = (task: any) => {
    toast({
      title: `Edit: ${task.task}`,
      description: "Task editor would open here for detailed modifications",
    });
  };

  return (
    <div className="min-h-screen px-2 sm:px-4">
      <div className="">
        {!showViewDialog && (
          <>
            {/* Header */}
            <div className="pt-4 sm:pt-6">
              <h1 className="text-lg sm:text-xl md:text-2xl text-darkGray font-semibold">
                Project Timeline Planner
              </h1>
              <p className="text-sm sm:text-base text-dimGray">
                Create optimized project schedules with crew assignments,
                resource planning, and AI-powered timeline optimization.{" "}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap justify-end gap-3 sm:gap-[10px] mb-6 sm:mb-10 mt-4 sm:mt-6">
              {taskSchedule.length > 0 && (
                <Button
                  onClick={optimizeSchedule}
                  disabled={isOptimizing}
                  className="bg-darkGray hover:bg-darkGray h-[48px] sm:h-[54px] w-full sm:w-[238px] rounded-[12px] sm:rounded-2xl text-sm sm:text-base"
                >
                  <Brain className="w-5 h-5 sm:w-[24px] sm:h-[24px]" />
                  <span className="sm:hidden">Optimize</span>
                  <span className="hidden sm:inline">Optimize Schedule</span>
                </Button>
              )}
              <Button
                onClick={loadBathroomRemodel}
                className="bg-[#6B7280] hover:bg-[#6B7280]/90 h-[48px] sm:h-[54px] w-full sm:w-[238px] rounded-[12px] sm:rounded-[14px] text-sm sm:text-base"
              >
                <Plus className="w-5 h-5 sm:w-[24px] sm:h-[24px]" />
                <span className="sm:hidden">Sample</span>
                <span className="hidden sm:inline">Load Sample Project</span>
              </Button>
              <Button
                onClick={() => setShowProjectForm(true)}
                className="bg-royalBlue hover:bg-royalBlue hover:opacity-90 h-[48px] sm:h-[54px] w-full sm:w-[238px] rounded-[12px] sm:rounded-[14px] text-sm sm:text-base"
              >
                <FileText className="w-5 h-5 sm:w-[24px] sm:h-[24px]" />
                <span className="sm:hidden">New Project</span>
                <span className="hidden sm:inline">Create New Project</span>
              </Button>

              <SampleProjectLoader
                onLoadSample={loadBathroomRemodel}
                taskSchedule={taskSchedule}
                currentProject={currentProject}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onViewProject={openViewProject}
                onEditProject={openEditProject}
                onDeleteProject={openDeleteDialog}
                schedules={schedules}
                openTaskEditor={openTaskEditor}
                onCreateNewProject={() => setShowProjectForm(true)}
              />
            </div>

            {/* Project List */}
            <ProjectList
              schedules={schedules}
              openViewProject={openViewProject}
              openEditProject={openEditProject}
              openDeleteDialog={openDeleteDialog}
              showDeleteDialog={showDeleteDialog}
              setShowDeleteDialog={setShowDeleteDialog}
              deletingProject={deletingProject}
              deleteProject={deleteProject}
              showEditDialog={showEditDialog}
              setShowEditDialog={setShowEditDialog}
              projectForm={projectForm}
              setProjectForm={setProjectForm}
              saveProjectEdit={saveProjectEdit}
              kitchen={kitchen}
            />
          </>
        )}
        {showViewDialog && viewingProject && (
          <ViewDetails
            project={viewingProject}
            onClose={() => setShowViewDialog(false)}
            onEdit={(project) => {
              setShowViewDialog(false);
              openEditProject(project);
            }}
          />
        )}

        {/* AI Optimization Results Dialog */}
        {showOptimizationDialog && optimizationResults && (
          <OptimizationResultsDialog
            open={showOptimizationDialog}
            onOpenChange={setShowOptimizationDialog}
            processingTime={processingTime}
            conflicts={optimizationResults.conflicts || []}
            improvements={optimizationResults.improvements || []}
            onApplyOptimizations={applyOptimizations}
          />
        )}

        {/* Project Creation Form Dialog */}
        <CreateNewProjectDialog
          open={showProjectForm}
          onOpenChange={setShowProjectForm}
          projectForm={projectForm}
          setProjectForm={setProjectForm}
          isGeneratingTimeline={isGeneratingTimeline}
          handleCreateProject={handleCreateProject}
          createNewProject={createNewProject}
          addMajorTask={addMajorTask}
          removeMajorTask={removeMajorTask}
          addProjectStep={addProjectStep}
          removeProjectStep={removeProjectStep}
          editProjectStep={editProjectStep}
          calculateStepPayments={calculateStepPayments}
        />

        {/* Step Edit Dialog */}
        <Dialog open={showStepEditDialog} onOpenChange={setShowStepEditDialog}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto mx-2 sm:mx-4">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-base sm:text-lg">
                <Edit className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                Edit Project Step
              </DialogTitle>
            </DialogHeader>
            {editingStep && (
              <StepEditForm
                step={editingStep}
                onSave={saveStepEdit}
                onCancel={() => setShowStepEditDialog(false)}
                addSubtask={addSubtask}
                removeSubtask={removeSubtask}
                projectBudget={projectForm.estimatedBudget}
              />
            )}
          </DialogContent>
        </Dialog>

        {/* <FeedbackButton /> */}
      </div>
    </div>
  );
}

// Step Edit Form Component
// function StepEditForm({
//   step,
//   onSave,
//   onCancel,
//   addSubtask,
//   removeSubtask,
//   projectBudget,
// }: {
//   step: any;
//   onSave: (step: any) => void;
//   onCancel: () => void;
//   addSubtask: (stepId: string, subtaskName: string) => void;
//   removeSubtask: (stepId: string, subtaskId: string) => void;
//   projectBudget: number;
// }) {
//   const [editForm, setEditForm] = useState({
//     ...step,
//     subtasks: step.subtasks || [],
//   });
//   const [newSubtaskName, setNewSubtaskName] = useState("");

//   const handleSave = () => {
//     onSave(editForm);
//   };

//   const addNewSubtask = () => {
//     if (!newSubtaskName.trim()) return;

//     const newSubtask = {
//       id: Date.now().toString(),
//       name: newSubtaskName.trim(),
//       completed: false,
//       notes: "",
//     };

//     setEditForm((prev: any) => ({
//       ...prev,
//       subtasks: [...prev.subtasks, newSubtask],
//     }));
//     setNewSubtaskName("");
//   };

//   const removeSubtaskLocal = (subtaskId: string) => {
//     setEditForm((prev: any) => ({
//       ...prev,
//       subtasks: prev.subtasks.filter((task: any) => task.id !== subtaskId),
//     }));
//   };

//   const updateSubtask = (subtaskId: string, updates: any) => {
//     setEditForm((prev: any) => ({
//       ...prev,
//       subtasks: prev.subtasks.map((task: any) =>
//         task.id === subtaskId ? { ...task, ...updates } : task
//       ),
//     }));
//   };

//   return (
//     <div className="space-y-6">
//       <Tabs defaultValue="basic" className="w-full">
//         <TabsList className="grid w-full grid-cols-3">
//           <TabsTrigger value="basic">Basic Details</TabsTrigger>
//           <TabsTrigger value="subtasks">Subtasks</TabsTrigger>
//           <TabsTrigger value="payment">Payment & Notes</TabsTrigger>
//         </TabsList>

//         <TabsContent value="basic" className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <Label htmlFor="step-name">Step Name *</Label>
//               <Input
//                 id="step-name"
//                 value={editForm.name}
//                 onChange={(e) =>
//                   setEditForm((prev: any) => ({
//                     ...prev,
//                     name: e.target.value,
//                   }))
//                 }
//                 placeholder="e.g., Kitchen Demolition"
//               />
//             </div>
//             <div>
//               <Label htmlFor="step-status">Status</Label>
//               <Select
//                 value={editForm.status}
//                 onValueChange={(value) =>
//                   setEditForm((prev: any) => ({ ...prev, status: value }))
//                 }
//               >
//                 <SelectTrigger>
//                   <SelectValue placeholder="Select status" />
//                 </SelectTrigger>
//                 <SelectContent>
//                   <SelectItem value="pending">Pending</SelectItem>
//                   <SelectItem value="in-progress">In Progress</SelectItem>
//                   <SelectItem value="completed">Completed</SelectItem>
//                   <SelectItem value="on-hold">On Hold</SelectItem>
//                 </SelectContent>
//               </Select>
//             </div>
//           </div>

//           <div>
//             <Label htmlFor="step-description">Description</Label>
//             <Textarea
//               id="step-description"
//               value={editForm.description}
//               onChange={(e) =>
//                 setEditForm((prev: any) => ({
//                   ...prev,
//                   description: e.target.value,
//                 }))
//               }
//               placeholder="Detailed description of this project step"
//               rows={3}
//             />
//           </div>

//           <div className="grid grid-cols-3 gap-4">
//             <div>
//               <Label htmlFor="step-duration">Duration (days)</Label>
//               <Input
//                 id="step-duration"
//                 type="number"
//                 min="1"
//                 value={editForm.estimatedDuration}
//                 onChange={(e) =>
//                   setEditForm((prev: any) => ({
//                     ...prev,
//                     estimatedDuration: parseInt(e.target.value) || 1,
//                   }))
//                 }
//                 placeholder="3"
//               />
//             </div>
//             <div>
//               <Label htmlFor="step-startDate">Start Date</Label>
//               <Input
//                 id="step-startDate"
//                 type="date"
//                 value={editForm.startDate}
//                 onChange={(e) =>
//                   setEditForm((prev: any) => ({
//                     ...prev,
//                     startDate: e.target.value,
//                   }))
//                 }
//               />
//             </div>
//             <div>
//               <Label htmlFor="step-endDate">End Date</Label>
//               <Input
//                 id="step-endDate"
//                 type="date"
//                 value={editForm.endDate}
//                 onChange={(e) =>
//                   setEditForm((prev: any) => ({
//                     ...prev,
//                     endDate: e.target.value,
//                   }))
//                 }
//               />
//             </div>
//           </div>
//         </TabsContent>

//         <TabsContent value="subtasks" className="space-y-4">
//           <div className="flex items-center justify-between">
//             <Label>Subtasks for this step</Label>
//             <Badge variant="outline">
//               {editForm.subtasks.length} subtask(s)
//             </Badge>
//           </div>

//           <div className="flex gap-2">
//             <Input
//               value={newSubtaskName}
//               onChange={(e) => setNewSubtaskName(e.target.value)}
//               placeholder="Enter subtask name (e.g., Remove cabinets)"
//               onKeyPress={(e) => {
//                 if (e.key === "Enter") {
//                   addNewSubtask();
//                 }
//               }}
//             />
//             <Button onClick={addNewSubtask} disabled={!newSubtaskName.trim()}>
//               <Plus className="w-4 h-4 mr-1" />
//               Add
//             </Button>
//           </div>

//           <div className="space-y-3">
//             {editForm.subtasks.length === 0 ? (
//               <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
//                 <p className="text-gray-500">No subtasks defined</p>
//                 <p className="text-xs text-gray-400">
//                   Add subtasks to break down this step into smaller tasks
//                 </p>
//               </div>
//             ) : (
//               editForm.subtasks.map((subtask: any) => (
//                 <div
//                   key={subtask.id}
//                   className="p-3 border rounded-lg bg-gray-50"
//                 >
//                   <div className="flex items-center justify-between mb-2">
//                     <div className="flex items-center gap-2">
//                       <input
//                         type="checkbox"
//                         checked={subtask.completed}
//                         onChange={(e) =>
//                           updateSubtask(subtask.id, {
//                             completed: e.target.checked,
//                           })
//                         }
//                         className="rounded border-gray-300"
//                       />
//                       <Input
//                         value={subtask.name}
//                         onChange={(e) =>
//                           updateSubtask(subtask.id, { name: e.target.value })
//                         }
//                         className="font-medium"
//                         placeholder="Subtask name"
//                       />
//                     </div>
//                     <Button
//                       size="sm"
//                       variant="destructive"
//                       onClick={() => removeSubtaskLocal(subtask.id)}
//                     >
//                       <AlertTriangle className="w-3 h-3" />
//                     </Button>
//                   </div>
//                   <Textarea
//                     value={subtask.notes}
//                     onChange={(e) =>
//                       updateSubtask(subtask.id, { notes: e.target.value })
//                     }
//                     placeholder="Notes for this subtask (optional)"
//                     rows={2}
//                     className="text-sm"
//                   />
//                 </div>
//               ))
//             )}
//           </div>
//         </TabsContent>

//         <TabsContent value="payment" className="space-y-4">
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <Label htmlFor="step-cost">Estimated Cost ($)</Label>
//               <Input
//                 id="step-cost"
//                 type="number"
//                 min="0"
//                 value={editForm.cost}
//                 onChange={(e) =>
//                   setEditForm((prev: any) => ({
//                     ...prev,
//                     cost: parseFloat(e.target.value) || 0,
//                   }))
//                 }
//                 placeholder="5000"
//               />
//             </div>
//             <div>
//               <Label htmlFor="step-payment">Payment Percentage (%)</Label>
//               <Input
//                 id="step-payment"
//                 type="number"
//                 min="0"
//                 max="100"
//                 value={editForm.paymentPercent}
//                 onChange={(e) =>
//                   setEditForm((prev: any) => ({
//                     ...prev,
//                     paymentPercent: parseInt(e.target.value) || 0,
//                   }))
//                 }
//                 placeholder="25"
//               />
//             </div>
//           </div>

//           {projectBudget > 0 && editForm.paymentPercent > 0 && (
//             <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
//               <div className="flex items-center gap-2 mb-2">
//                 <DollarSign className="w-4 h-4 text-blue-600" />
//                 <span className="font-medium text-blue-800">
//                   Payment Calculation
//                 </span>
//               </div>
//               <div className="text-sm text-blue-700">
//                 <div>
//                   Step Payment: $
//                   {(
//                     (projectBudget * editForm.paymentPercent) /
//                     100
//                   ).toLocaleString()}
//                 </div>
//                 <div>Percentage of Total: {editForm.paymentPercent}%</div>
//               </div>
//             </div>
//           )}

//           <div>
//             <Label htmlFor="step-notes">Step Notes</Label>
//             <Textarea
//               id="step-notes"
//               value={editForm.notes}
//               onChange={(e) =>
//                 setEditForm((prev: any) => ({ ...prev, notes: e.target.value }))
//               }
//               placeholder="Additional notes, special requirements, or important information for this step"
//               rows={4}
//             />
//           </div>

//           <div>
//             <Label htmlFor="step-dependencies">Dependencies</Label>
//             <Input
//               id="step-dependencies"
//               value={
//                 editForm.dependencies ? editForm.dependencies.join(", ") : ""
//               }
//               onChange={(e) =>
//                 setEditForm((prev: any) => ({
//                   ...prev,
//                   dependencies: e.target.value
//                     .split(",")
//                     .map((dep) => dep.trim())
//                     .filter((dep) => dep),
//                 }))
//               }
//               placeholder="List steps that must be completed first (comma-separated)"
//             />
//             <p className="text-xs text-gray-500 mt-1">
//               e.g., "Foundation work, Electrical rough-in"
//             </p>
//           </div>
//         </TabsContent>
//       </Tabs>

//       <div className="flex gap-3 pt-4">
//         <Button variant="outline" onClick={onCancel} className="flex-1">
//           Cancel
//         </Button>
//         <Button
//           onClick={handleSave}
//           className="flex-1 bg-blue-600 hover:bg-blue-700"
//           disabled={!editForm.name.trim()}
//         >
//           Save Step
//         </Button>
//       </div>
//     </div>
//   );
// }
