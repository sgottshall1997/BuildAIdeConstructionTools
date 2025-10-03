import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building } from 'lucide-react';

interface AddProjectDialogProps {
  showAddProjectDialog: boolean;
  setShowAddProjectDialog: (open: boolean) => void;
  newProject: {
    name: string;
    description: string;
    budget: string;
    status: 'active' | 'completed' | 'on-hold';
    startDate: string;
  };
  setNewProject: (project: AddProjectDialogProps['newProject']) => void;
  handleAddProject: () => void;
  addProjectMutation: {
    isPending: boolean;
  };
}

const AddProjectDialog: React.FC<AddProjectDialogProps> = ({
  showAddProjectDialog,
  setShowAddProjectDialog,
  newProject,
  setNewProject,
  handleAddProject,
  addProjectMutation,
}) => {
  return (
    <Dialog open={showAddProjectDialog} onOpenChange={setShowAddProjectDialog}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Building className="w-5 h-5 text-blue-600" />
            Add New Project
          </DialogTitle>
          <DialogDescription>
            Create a new project to track expenses and budget allocation
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="projectName">Project Name *</Label>
            <Input
              id="projectName"
              placeholder="e.g., Kitchen Renovation"
              value={newProject.name}
              onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectDescription">Description</Label>
            <Input
              id="projectDescription"
              placeholder="Brief project description"
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="projectBudget">Budget *</Label>
              <Input
                id="projectBudget"
                type="number"
                step="0.01"
                placeholder="25000"
                value={newProject.budget}
                onChange={(e) => setNewProject({ ...newProject, budget: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="projectStatus">Status</Label>
              <Select
                value={newProject.status}
                onValueChange={(value) =>
                  setNewProject({ ...newProject, status: value as 'active' | 'completed' | 'on-hold' })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectStartDate">Start Date</Label>
            <Input
              id="projectStartDate"
              type="date"
              value={newProject.startDate}
              onChange={(e) => setNewProject({ ...newProject, startDate: e.target.value })}
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button variant="outline" onClick={() => setShowAddProjectDialog(false)} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handleAddProject}
            disabled={addProjectMutation.isPending}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            {addProjectMutation.isPending ? 'Creating...' : 'Create Project'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddProjectDialog;
