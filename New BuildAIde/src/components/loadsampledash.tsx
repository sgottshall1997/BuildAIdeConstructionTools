import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  Users,
  AlertTriangle,
  Brain,
  Plus,
  Eye,
  SquarePen,
  Trash2,
  Clock5,
  FileText,
} from "lucide-react";
import PaymentTimeline from "@/components/payment-timeline";
import { dollars, kitchen, line, material, viewedit } from "@/assets/svg";
import projmgIcon from "@/assets/svg/projmg.svg";

interface SampleProjectLoaderProps {
  onLoadSample: () => void;
  taskSchedule: any[];
  currentProject: any;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onViewProject: (project: any) => void;
  onEditProject: (project: any) => void;
  onDeleteProject: (projectId: string) => void;
  schedules: any[];
  openTaskEditor: (task: any) => void;
  onCreateNewProject: () => void;
}

export default function SampleProjectLoader({
  onLoadSample,
  taskSchedule,
  currentProject,
  activeTab,
  setActiveTab,
  onViewProject,
  onEditProject,
  onDeleteProject,
  schedules,
  openTaskEditor,
  onCreateNewProject,
}: SampleProjectLoaderProps) {
  return (
    <>
      {/* Project Management View with Tabs - Only show when sample is loaded */}
      {taskSchedule.length > 0 && (
        <Card
          className="mb-6 bg-white mt-6 w-full"
          style={{
            border: "1px solid #DEE8FD80",
            boxShadow: "0px 4px 16px 0px #A9B8C826",
          }}
        >
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <img src={line} alt="Project Management" className="w-6 h-6" />
                Project Management - Bathroom Remodel Demo
              </CardTitle>
              <div className="flex items-center gap-2">
                <div
                  className="text-red-500 text-xs px-2 py-1 rounded-full flex items-center gap-1"
                  style={{ backgroundColor: "#DF04081A" }}
                >
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                  <span>
                    {taskSchedule.filter((task) => task.conflict).length}{" "}
                    conflicts detected
                  </span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="">
            <Tabs
              defaultValue="timeline"
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-full"
            >
              <TabsList className="grid  bg-white pt-3  w-2/3 grid-cols-2 gap-2 mx-auto">
                <TabsTrigger
                  value="timeline"
                  className="flex text-[#696969] items-center gap-2 rounded-lg px-6 py-2 data-[state=active]:bg-royalBlue data-[state=active]:text-white data-[state=inactive]:bg-[#DEE8FD63]"
                >
                  <Calendar className="w-4 h-4" />
                  Task Timeline
                </TabsTrigger>
                <TabsTrigger
                  value="payments"
                  className="flex items-center text-[#696969] gap-2 rounded-lg px-6 py-2 data-[state=active]:bg-royalBlue data-[state=active]:text-white data-[state=inactive]:bg-[#DEE8FD63]"
                >
                  {activeTab === "payments" ? (
                    <img src={material} alt="Dollar" className="w-5 h-5" />
                  ) : (
                    <img src={dollars} alt="Dollar" className="w-5 h-5" />
                  )}
                  Payment Schedule
                </TabsTrigger>
              </TabsList>

              <TabsContent value="timeline" className="pt-10">
                <div className="space-y-3">
                  {taskSchedule.map((task, index) => (
                    <div
                      key={task.id}
                      className="flex items-center gap-3 p-3 rounded-lg bg-white"
                      style={{
                        border: "1px solid #DEE8FD",
                        boxShadow: "0px 4px 16px 0px #A9B8C826",
                      }}
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4
                            className={`font-medium ${
                              new Date(task.end) > new Date("2025-06-25")
                                ? "text-red-600"
                                : "text-slate-900"
                            }`}
                          >
                            {task.task}
                            {new Date(task.end) > new Date("2025-06-25") && (
                              <span className="ml-2 text-red-500 text-xs font-bold">
                                ⚠️ OVERFLOWS DEADLINE
                              </span>
                            )}
                          </h4>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => openTaskEditor(task)}
                            className="hover:bg-transparent"
                          >
                            <div className="flex text-[#1877F2] cursor-pointer font-semibold gap-1">
                              <img
                                src={viewedit}
                                alt="Edit"
                                className="cursor-pointer  transition-opacity"
                              />
                              <span>Edit</span>
                            </div>
                          </Button>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-slate-600 mt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {task.start} to {task.end}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            {task.crew}
                          </span>
                          {task.dependency && (
                            <span className="text-xs text-slate-500">
                              Depends on: {task.dependency}
                            </span>
                          )}
                        </div>

                        {task.conflict && (
                          <div className="mt-2 p-2 bg-red-50 rounded text-sm text-red-700">
                            <AlertTriangle className="w-4 h-4 -mt-1 inline mr-1 text-red-600" />{" "}
                            <strong>AI Warning:</strong>{" "}
                            {task.id === "3"
                              ? "Extending plumbing will delay tile installation by 3 days"
                              : "Schedule conflict detected - overlaps with other work"}
                          </div>
                        )}

                        {task.optimized && (
                          <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded text-sm text-green-700">
                            ✅ AI Optimized: Schedule adjusted for better flow
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                  <h4 className="font-medium text-slate-700 mb-2">
                    AI Schedule Insights
                  </h4>
                  <p className="text-sm text-slate-600">
                    Total project duration: 20 days • Critical path identified •
                    {taskSchedule.filter((task) => task.conflict).length > 0
                      ? " Conflicts need resolution for optimal timeline"
                      : " Schedule optimized with no conflicts"}
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="payments" className="mt-6">
                <PaymentTimeline
                  projectCost={currentProject?.estimatedCost || 18500}
                  startDate={currentProject?.startDate || "2025-06-01"}
                  endDate={
                    taskSchedule.length > 0
                      ? taskSchedule[taskSchedule.length - 1].end
                      : "2025-06-20"
                  }
                  tasks={taskSchedule}
                  onPaymentUpdate={(milestoneId, status) => {
                    // Handle payment updates if needed
                  }}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </>
  );
}
