import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Clock, Clock5, Eye, SquarePen, Trash2 } from "lucide-react";
import DeleteModal from "./deleteModal";
import EditProjectModal from "./editprojectmodal";


interface Schedule {
  id: string;
  projectName: string;
  startDate: string;
  endDate: string;
  status: string;
  crew: string[];
  phase: string;
}

interface ProjectListProps {
  schedules: Schedule[];
  openViewProject: (schedule: Schedule) => void;
  openEditProject: (schedule: Schedule) => void;
  openDeleteDialog: (id: string) => void;
  showDeleteDialog: boolean;
  setShowDeleteDialog: (open: boolean) => void;
  deletingProject:any;
  deleteProject: () => void;
  showEditDialog: boolean;
  setShowEditDialog: (open: boolean) => void;
  projectForm: any;
  setProjectForm: (form: any) => void;
  saveProjectEdit: () => void;
  kitchen: string; // image ka prop bhi pass hoga
}

export default function ProjectList({
  schedules,
  openViewProject,
  openEditProject,
  openDeleteDialog,
  showDeleteDialog,
  setShowDeleteDialog,
  deletingProject,
  deleteProject,
  showEditDialog,
  setShowEditDialog,
  projectForm,
  setProjectForm,
  saveProjectEdit,
  kitchen,
}: ProjectListProps) {
  return (
    <div className="space-y-6 sm:space-y-[30px]">
      {schedules.map((schedule) => (
        <Card
          key={schedule.id}
          className="hover:shadow-lg shadow-[0px_4px_16px_0px_#A9B8C826] transition-shadow cursor-pointer border border-[#DEE8FD80] rounded-[12px] sm:rounded-[14px]"
        >
          <CardHeader className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start justify-between gap-3 sm:gap-0">
              <div className="flex-1">
                <CardTitle className="text-base sm:text-lg flex gap-2 text-darkGray font-semibold">
                  <span>
                    <img src={kitchen} alt="" className="w-5 h-5 sm:w-6 sm:h-6" />
                  </span>
                  {schedule.projectName}
                </CardTitle>
                <CardDescription className="flex items-center text-sm sm:text-base gap-2 mt-2 sm:mt-3 text-dimGray">
                  <Calendar className="w-4 h-4 text-darkGray flex-shrink-0" />
                  <span className="break-words">{schedule.startDate} {schedule.endDate ? `to ${schedule.endDate}` : '(Timeline pending)'}</span>
                </CardDescription>
              </div>
              <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2">
                <Badge
                  className={`py-[6px] px-[10px] text-xs sm:text-sm ${
                    schedule.status === "In Progress"
                      ? "text-[#167EE6] hover:text-white hover:bg-[#167EE6] bg-[#167EE6]/10"
                      : schedule.status === "Planning"
                      ? "text-[#DE9A00] bg-[#DE9A00]/10 hover:bg-[#DE9A00] hover:text-white"
                      : "secondary"
                  } gap-[6px]`}
                >
                  <Clock5 className="h-3 w-3 sm:h-4 sm:w-4" />
                  {schedule.status}
                </Badge>
                {!schedule.endDate && (
                  <Badge className="bg-green-100 text-green-700 border border-green-200 text-xs">
                    New Project
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-4 sm:p-6 pt-0">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
                <Users className="w-4 h-4 text-darkGray flex-shrink-0" />
                <span className="text-dimGray text-sm sm:text-base">
                  Crew:{" "}
                  {schedule.crew.length > 0 ? (
                    schedule.crew.map((member, idx) => (
                      <span key={idx} className="ml-1">
                        {member}
                        {idx < schedule.crew.length - 1 ? "," : ""}
                      </span>
                    ))
                  ) : (
                    <span className="ml-1 text-gray-400">Not assigned yet</span>
                  )}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
                <Clock className="w-4 h-4 text-darkGray flex-shrink-0" />
                <span>Current Phase: {schedule.phase || 'Planning'}</span>
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-2 pt-2">
                <Button
                  size="sm"
                  className="bg-[#1D36791A] hover:bg-[#1D36791A] h-[44px] sm:h-[50px] text-[#1D3679] rounded-[8px] sm:rounded-[10px] px-3 sm:px-[20px] py-2 sm:py-[18px] text-xs sm:text-sm w-full sm:w-auto"
                  onClick={() => openViewProject(schedule)}
                >
                  <Eye className="w-4 h-4" />
                  <span className="sm:hidden">View</span>
                  <span className="hidden sm:inline">View Details</span>
                </Button>

                <Button
                  size="sm"
                  variant="outline"
                  className="px-3 sm:px-[45px] py-2 sm:py-[18px] h-[44px] sm:h-[50px] bg-[#6969691A] rounded-[8px] sm:rounded-[10px] text-[#696969] text-xs sm:text-sm w-full sm:w-auto"
                  onClick={() => openEditProject(schedule)}
                >
                  <SquarePen className="w-4 h-4" />
                  Edit
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => openDeleteDialog(schedule.id)}
                  className="rounded-[8px] sm:rounded-[10px] px-3 sm:px-[34px] bg-[#F504081A] text-[#F50408] h-[44px] sm:h-[50px] py-2 sm:py-[18px] text-xs sm:text-sm w-full sm:w-auto"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Modals */}
      <DeleteModal
        open={showDeleteDialog}
        close={setShowDeleteDialog}
        onCancel={() => setShowDeleteDialog(false)}
        onDelete={deleteProject}
        projectName={deletingProject?.projectName}
      />
      <EditProjectModal
        open={showEditDialog}
        setOpen={setShowEditDialog}
        projectForm={projectForm}
        setProjectForm={setProjectForm}
        onSave={saveProjectEdit}
      />
    </div>
  );
}
