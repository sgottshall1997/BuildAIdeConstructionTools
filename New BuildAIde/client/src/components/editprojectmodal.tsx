import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Edit, X, Calendar } from "lucide-react"
import { userSchbIcon } from "@/assets/svg"
import { DialogClose } from "@radix-ui/react-dialog"
import { useState } from "react"
const inputStyle = "text-[#696969] mt-1.5 bg-gray-100 placeholder:text-[#696969]";
const EditProjectModal = ({ 
  open, 
  setOpen, 
  projectForm, 
  setProjectForm, 
  onSave 
}:{ 
  open:any, 
  setOpen:any, 
  projectForm:any, 
  setProjectForm:any, 
  onSave:any
}) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0 [&>button.absolute]:hidden rounded-2xl">
       <div className="flex-shrink-0 p-6 py-4 border-b border-gray-200">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-[50px] h-[50px] rounded-lg flex items-center justify-center bg-[#1877F21A]">
          <img src={userSchbIcon} alt="User Schedule" className="w-[50px] h-[50px]" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Edit Project Details</h2>
          <p className="text-sm font-normal text-gray-500">Change the details</p>
        </div>
      </div>
      <DialogClose asChild>
        <X className="h-7 w-7 text-gray-800 cursor-pointer" />
      </DialogClose>
    </div>
  </div>
          <div className="flex-1 min-h-0 overflow-y-auto p-6 pt-4
      [&::-webkit-scrollbar]:w-2
      [&::-webkit-scrollbar-thumb]:bg-gray-300
      [&::-webkit-scrollbar-thumb]:rounded-full
      [&::-webkit-scrollbar-thumb]:hover:bg-gray-400
  ">
        <div className="space-y-8 pr-2">
          {/* ---------- PROJECT DETAILS ---------- */}
          <div>
            <h3 className="font-semibold text-[#2A2A2A] text-lg  mb-5">Project Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold" >Project Name *</Label>
                <Input
                  value={projectForm.projectName}
                  onChange={(e) => setProjectForm((prev:any) => ({ ...prev, projectName: e.target.value }))}
                  placeholder="Kitchen Renovation - 123 Oak St"
                  className={inputStyle}
                />
              </div>
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Client Name</Label>
                <Input
                  value={projectForm.clientName}
                  onChange={(e) => setProjectForm((prev:any) => ({ ...prev, clientName: e.target.value }))}
                  placeholder="John Smith"
                  className={inputStyle}
                />
              </div>
            </div>

            <div className="mt-4">
              <Label className="text-[#2A2A2A] text-[15px] font-semibold">Property Address</Label>
              <Input
                value={projectForm.propertyAddress}
                onChange={(e) => setProjectForm((prev:any) => ({ ...prev, propertyAddress: e.target.value }))}
                placeholder="123 Main St, Austin, TX"
                className={inputStyle}
              />
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Project Type</Label>
                <Input
                  value={projectForm.projectType}
                  onChange={(e) => setProjectForm((prev:any) => ({ ...prev, projectType: e.target.value }))}
                  placeholder="Kitchen Renovation"
                  className={inputStyle}
                />
              </div>
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Project Size</Label>
                <Input
                  value={projectForm.size}
                  onChange={(e) => setProjectForm((prev:any)=> ({ ...prev, size: e.target.value }))}
                  placeholder="300 sq ft"
                  className={inputStyle}
                />
              </div>
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Start Date</Label>
                <div className="relative">
                  <Input
                    type="text"
                    placeholder="dd/mm/yyyy"
                    value={projectForm.startDate}
                    onChange={(e) => setProjectForm((prev:any) => ({ ...prev, startDate: e.target.value }))}
                    className={`${inputStyle} pr-10`}
                  />
                  <input
                    type="date"
                    value={projectForm.startDate}
                    onChange={(e) => setProjectForm((prev:any) => ({ ...prev, startDate: e.target.value }))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Calendar
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-600 cursor-pointer hover:text-gray-800 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Duration (weeks)</Label>
                <Input
                  type="number"
                  value={projectForm.duration}
                  className={inputStyle}
                  onChange={(e) => setProjectForm((prev:any)=> ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
                />
              </div>
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Crew Members</Label>
                <Input
                  type="number"
                  value={projectForm.crew}
                  className={inputStyle}
                  onChange={(e) => setProjectForm((prev:any) => ({ ...prev, crew: parseInt(e.target.value) || 0 }))}
                />
              </div>
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Payment Terms</Label>
                <Select
                
                  value={projectForm.paymentTerms}
                 
                  onValueChange={(val) => setProjectForm((prev:any) => ({ ...prev, paymentTerms: val }))}
                >
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Net 30">Net 30</SelectItem>
                    <SelectItem value="Net 45">Net 45</SelectItem>
                    <SelectItem value="Net 60">Net 60</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-4">
              <Label className="text-[#2A2A2A] text-[15px] font-semibold">Additional Notes</Label>
              <Textarea
                value={projectForm.notes}
                className={inputStyle}
                onChange={(e) => setProjectForm((prev:any) => ({ ...prev, notes: e.target.value }))}
                placeholder="Any notes..."
              />
            </div>
          </div>

          {/* ---------- FINANCIAL DETAILS ---------- */}
          <div>
            <h3 className="font-semibold text-[#2A2A2A] text-lg mt-2 mb-5">Financial Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Estimated Budget ($)</Label>
                <Input
                  type="number"
                  className={inputStyle}
                  value={projectForm.estimatedBudget}
                  onChange={(e) => setProjectForm((prev:any) => ({ ...prev, estimatedBudget: parseFloat(e.target.value) || 0 }))}
                />
              </div>
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Projected Profit ($)</Label>
                <Input
                  type="number"
                  className={inputStyle}
                  value={projectForm.projectedProfit}
                  onChange={(e) => setProjectForm((prev:any) => ({ ...prev, projectedProfit: parseFloat(e.target.value) || 0 }))}
                />
              </div>
            </div>
          </div>

          {/* ---------- PAYMENT SCHEDULE ---------- */}
          <div>
            <h3 className="font-semibold text-[#2A2A2A] text-lg mt-2 mb-5">Payment Schedule</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Upfront Payment (%)</Label>
                <Input
                  type="number"
                  value={projectForm.upfrontPercent}
                  className={inputStyle}
                  onChange={(e) => setProjectForm((prev:any)=> ({ ...prev, upfrontPercent: parseInt(e.target.value) || 0 }))}
                />
              </div>
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Mid-Project Payment (%)</Label>
                <Input
                  type="number"
                  className={inputStyle}
                  value={projectForm.midProjectPercent}
                  onChange={(e) => setProjectForm((prev:any)=> ({ ...prev, midProjectPercent: parseInt(e.target.value) || 0 }))}
                />
              </div>
              <div>
                <Label className="text-[#2A2A2A] text-[15px] font-semibold">Final Payment (%)</Label>
                <Input
                  type="number"
                  className={inputStyle}
                  value={projectForm.finalPercent}
                  onChange={(e) => setProjectForm((prev:any) => ({ ...prev, finalPercent: parseInt(e.target.value) || 0 }))}
                />
              </div>
            </div>
          </div>

          {/* ---------- ACTION BUTTONS ---------- */}
          <div className="flex gap-3 pt-4 justify-end">
            <Button
              variant="outline"
              className="w-48"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={onSave}
              className="bg-[#1D3679] hover:bg-[#1D3679] w-48"
            >
              Save Changes
            </Button>
          </div>
        </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default EditProjectModal
