import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, AlertTriangle, DollarSign } from "lucide-react";

interface Subtask {
  id: string;
  name: string;
  completed: boolean;
  notes: string;
}

interface Step {
  id: string;
  name: string;
  description: string;
  estimatedDuration: number;
  cost: number;
  paymentPercent: number;
  startDate: string;
  endDate: string;
  status: string;
  subtasks: Subtask[];
  notes: string;
  dependencies: string[];
}

interface StepEditFormProps {
  step: Step;
  onSave: (step: Step) => void;
  onCancel: () => void;
  addSubtask: (stepId: string, subtaskName: string) => void;
  removeSubtask: (stepId: string, subtaskId: string) => void;
  projectBudget: number;
}

export default function StepEditForm({
  step,
  onSave,
  onCancel,
  addSubtask,
  removeSubtask,
  projectBudget,
}: StepEditFormProps) {
  const [editForm, setEditForm] = useState<Step>({
    ...step,
    subtasks: step.subtasks || [],
  });
  const [newSubtaskName, setNewSubtaskName] = useState("");

  const handleSave = () => onSave(editForm);

  const addNewSubtask = () => {
    if (!newSubtaskName.trim()) return;
    const newSubtask: Subtask = {
      id: Date.now().toString(),
      name: newSubtaskName.trim(),
      completed: false,
      notes: "",
    };
    setEditForm(prev => ({ ...prev, subtasks: [...prev.subtasks, newSubtask] }));
    setNewSubtaskName("");
  };

  const removeSubtaskLocal = (subtaskId: string) => {
    setEditForm(prev => ({
      ...prev,
      subtasks: prev.subtasks.filter(task => task.id !== subtaskId),
    }));
  };

  const updateSubtask = (subtaskId: string, updates: Partial<Subtask>) => {
    setEditForm(prev => ({
      ...prev,
      subtasks: prev.subtasks.map(task =>
        task.id === subtaskId ? { ...task, ...updates } : task
      ),
    }));
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="basic">Basic Details</TabsTrigger>
          <TabsTrigger value="subtasks">Subtasks</TabsTrigger>
          <TabsTrigger value="payment">Payment & Notes</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="step-name">Step Name *</Label>
              <Input
                id="step-name"
                value={editForm.name}
                onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Kitchen Demolition"
              />
            </div>
            <div>
              <Label htmlFor="step-status">Status</Label>
              <Select
                value={editForm.status}
                onValueChange={(value) => setEditForm(prev => ({ ...prev, status: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="on-hold">On Hold</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="step-description">Description</Label>
            <Textarea
              id="step-description"
              value={editForm.description}
              onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Detailed description of this project step"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="step-duration">Duration (days)</Label>
              <Input
                id="step-duration"
                type="number"
                min="1"
                value={editForm.estimatedDuration}
                onChange={(e) => setEditForm(prev => ({ 
                  ...prev, 
                  estimatedDuration: parseInt(e.target.value) || 1 
                }))}
                placeholder="3"
              />
            </div>
            <div>
              <Label htmlFor="step-startDate">Start Date</Label>
              <Input
                id="step-startDate"
                type="date"
                value={editForm.startDate}
                onChange={(e) => setEditForm(prev => ({ ...prev, startDate: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="step-endDate">End Date</Label>
              <Input
                id="step-endDate"
                type="date"
                value={editForm.endDate}
                onChange={(e) => setEditForm(prev => ({ ...prev, endDate: e.target.value }))}
              />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="subtasks" className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Subtasks for this step</Label>
            <Badge variant="outline">{editForm.subtasks.length} subtask(s)</Badge>
          </div>

          <div className="flex gap-2">
            <Input
              value={newSubtaskName}
              onChange={(e) => setNewSubtaskName(e.target.value)}
              placeholder="Enter subtask name (e.g., Remove cabinets)"
              onKeyPress={(e) => e.key === "Enter" && addNewSubtask()}
            />
            <Button onClick={addNewSubtask} disabled={!newSubtaskName.trim()}>
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>

          <div className="space-y-3">
            {editForm.subtasks.length === 0 ? (
              <div className="text-center py-6 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500">No subtasks defined</p>
                <p className="text-xs text-gray-400">
                  Add subtasks to break down this step into smaller tasks
                </p>
              </div>
            ) : (
              editForm.subtasks.map((subtask) => (
                <div key={subtask.id} className="p-3 border rounded-lg bg-gray-50">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={subtask.completed}
                        onChange={(e) => updateSubtask(subtask.id, { completed: e.target.checked })}
                        className="rounded border-gray-300"
                      />
                      <Input
                        value={subtask.name}
                        onChange={(e) => updateSubtask(subtask.id, { name: e.target.value })}
                        className="font-medium"
                        placeholder="Subtask name"
                      />
                    </div>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => removeSubtaskLocal(subtask.id)}
                    >
                      <AlertTriangle className="w-3 h-3" />
                    </Button>
                  </div>
                  <Textarea
                    value={subtask.notes}
                    onChange={(e) => updateSubtask(subtask.id, { notes: e.target.value })}
                    placeholder="Notes for this subtask (optional)"
                    rows={2}
                    className="text-sm"
                  />
                </div>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="payment" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="step-cost">Estimated Cost ($)</Label>
              <Input
                id="step-cost"
                type="number"
                min="0"
                value={editForm.cost}
                onChange={(e) => setEditForm(prev => ({ 
                  ...prev, 
                  cost: parseFloat(e.target.value) || 0 
                }))}
                placeholder="5000"
              />
            </div>
            <div>
              <Label htmlFor="step-payment">Payment Percentage (%)</Label>
              <Input
                id="step-payment"
                type="number"
                min="0"
                max="100"
                value={editForm.paymentPercent}
                onChange={(e) => setEditForm(prev => ({ 
                  ...prev, 
                  paymentPercent: parseInt(e.target.value) || 0 
                }))}
                placeholder="25"
              />
            </div>
          </div>

          {projectBudget > 0 && editForm.paymentPercent > 0 && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-blue-800">Payment Calculation</span>
              </div>
              <div className="text-sm text-blue-700">
                <div>
                  Step Payment: ${((projectBudget * editForm.paymentPercent) / 100).toLocaleString()}
                </div>
                <div>Percentage of Total: {editForm.paymentPercent}%</div>
              </div>
            </div>
          )}

          <div>
            <Label htmlFor="step-notes">Step Notes</Label>
            <Textarea
              id="step-notes"
              value={editForm.notes}
              onChange={(e) => setEditForm(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Additional notes, special requirements, or important information for this step"
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="step-dependencies">Dependencies</Label>
            <Input
              id="step-dependencies"
              value={editForm.dependencies ? editForm.dependencies.join(", ") : ""}
              onChange={(e) => setEditForm(prev => ({
                ...prev,
                dependencies: e.target.value
                  .split(",")
                  .map((dep) => dep.trim())
                  .filter((dep) => dep),
              }))}
              placeholder="List steps that must be completed first (comma-separated)"
            />
            <p className="text-xs text-gray-500 mt-1">
              e.g., "Foundation work, Electrical rough-in"
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <div className="flex gap-3 pt-4">
        <Button variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          className="flex-1 bg-blue-600 hover:bg-blue-700"
          disabled={!editForm.name.trim()}
        >
          Save Step
        </Button>
      </div>
    </div>
  );
}