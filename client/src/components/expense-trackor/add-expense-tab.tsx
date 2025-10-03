import React from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from '../ui/button';

const AddExpenseDialogue = ({ newExpense, projects, showAddExpense, setShowAddExpense, setNewExpense, handleAddExpense, addExpenseMutation }: any) => {
    return (
        <Dialog open={showAddExpense} onOpenChange={setShowAddExpense}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Add New Expense</DialogTitle>
                    <DialogDescription>
                        Record a new expense for your project or business operations
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-4">
                    {/* Expense Type Selection */}
                    <div className="space-y-2">
                        <Label>Expense Type</Label>
                        <div className="flex gap-4">
                            <label className="flex items-center space-x-2">
                                <input
                                    type="radio"
                                    name="expenseType"
                                    value="project"
                                    checked={newExpense.expenseType === 'project'}
                                    onChange={(e) => setNewExpense((prev: any) => ({ ...prev, expenseType: e.target.value as 'project' | 'business' }))}
                                    className="rounded border-gray-300"
                                />
                                <span>Project Expense</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input
                                    type="radio"
                                    name="expenseType"
                                    value="business"
                                    checked={newExpense.expenseType === 'business'}
                                    onChange={(e) => setNewExpense((prev: any) => ({ ...prev, expenseType: e.target.value as 'project' | 'business' }))}
                                    className="rounded border-gray-300"
                                />
                                <span>Business Expense</span>
                            </label>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="category">Category *</Label>
                            <Select
                                value={newExpense.category}
                                onValueChange={(value) => setNewExpense((prev: any) => ({ ...prev, category: value }))}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {newExpense.expenseType === 'project' ? (
                                        <>
                                            <SelectItem value="Materials">Materials</SelectItem>
                                            <SelectItem value="Labor">Labor</SelectItem>
                                            <SelectItem value="Permits">Permits</SelectItem>
                                            <SelectItem value="Subs">Subcontractors</SelectItem>
                                            <SelectItem value="Equipment">Equipment</SelectItem>
                                        </>
                                    ) : (
                                        <>
                                            <SelectItem value="Office">Office Supplies</SelectItem>
                                            <SelectItem value="Travel">Travel</SelectItem>
                                            <SelectItem value="Marketing">Marketing</SelectItem>
                                            <SelectItem value="Insurance">Insurance</SelectItem>
                                            <SelectItem value="Utilities">Utilities</SelectItem>
                                        </>
                                    )}
                                    <SelectItem value="Misc">Miscellaneous</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="amount">Amount *</Label>
                            <Input
                                id="amount"
                                type="number"
                                step="0.01"
                                placeholder="0.00"
                                value={newExpense.amount}
                                onChange={(e) => setNewExpense((prev: any) => ({ ...prev, amount: e.target.value }))}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="description">Description *</Label>
                        <Input
                            id="description"
                            placeholder="Describe the expense"
                            value={newExpense.description}
                            onChange={(e) => setNewExpense((prev: any) => ({ ...prev, description: e.target.value }))}
                        />
                    </div>

                    {newExpense.expenseType === 'project' && (
                        <div className="space-y-2">
                            <Label htmlFor="project">Project</Label>
                            <Select
                                value={newExpense.projectId}
                                onValueChange={(value) => setNewExpense((prev: any) => ({ ...prev, projectId: value }))}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select project (optional)" />
                                </SelectTrigger>
                                <SelectContent>
                                    {projects.map((project: any) => (
                                        <SelectItem key={project.id} value={project.id}>
                                            {project.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    {newExpense.expenseType === 'business' && (
                        <div className="space-y-2">
                            <Label htmlFor="businessCategory">Business Category</Label>
                            <Select
                                value={newExpense.businessCategory}
                                onValueChange={(value) => setNewExpense((prev:any) => ({ ...prev, businessCategory: value }))}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select business category" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="operations">Operations</SelectItem>
                                    <SelectItem value="marketing">Marketing</SelectItem>
                                    <SelectItem value="administrative">Administrative</SelectItem>
                                    <SelectItem value="equipment">Equipment</SelectItem>
                                    <SelectItem value="travel">Travel</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="vendor">Vendor</Label>
                            <Input
                                id="vendor"
                                placeholder="Vendor name (optional)"
                                value={newExpense.vendor}
                                onChange={(e) => setNewExpense((prev: any) => ({ ...prev, vendor: e.target.value }))}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="date">Date</Label>
                            <Input
                                id="date"
                                type="date"
                                value={newExpense.date}
                                onChange={(e) => setNewExpense((prev:any) => ({ ...prev, date: e.target.value }))}
                            />
                        </div>
                    </div>

                    {newExpense.expenseType === 'business' && (
                        <div className="flex gap-4">
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={newExpense.taxDeductible}
                                    onChange={(e) => setNewExpense((prev: any) => ({ ...prev, taxDeductible: e.target.checked }))}
                                    className="rounded border-gray-300"
                                />
                                <span className="text-sm">Tax Deductible</span>
                            </label>
                            <label className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    checked={newExpense.reimbursable}
                                    onChange={(e) => setNewExpense((prev: any) => ({ ...prev, reimbursable: e.target.checked }))}
                                    className="rounded border-gray-300"
                                />
                                <span className="text-sm">Reimbursable</span>
                            </label>
                        </div>
                    )}
                </div>

                <div className="flex gap-3 pt-4">
                    <Button
                        variant="outline"
                        onClick={() => setShowAddExpense(false)}
                        className="flex-1"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleAddExpense}
                        disabled={addExpenseMutation.isPending}
                        className="flex-1"
                    >
                        {addExpenseMutation.isPending ? 'Adding...' : 'Add Expense'}
                    </Button>
                </div>
            </DialogContent>
        </Dialog>)
}

export default AddExpenseDialogue