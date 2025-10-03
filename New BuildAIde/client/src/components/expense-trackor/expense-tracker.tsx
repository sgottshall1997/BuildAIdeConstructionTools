import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, DollarSign, Download, PieChart, Plus, Receipt, Search, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";


const ExpenseTrackerTab = ({ summary,
    filteredExpenses,
    exportExpensesMutation,
    showAddExpense,
    setShowAddExpense,
    searchQuery,
    setSearchQuery,
    filterCategory,
    setFilterCategory,
    dateRange,
    setDateRange,
    newExpense,
    setNewExpense,
    addExpenseMutation,
    handleAddExpense,
    deleteExpenseMutation,
    categoryIcons,
    categoryColors }: any) => {
    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Total Spent</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    ${summary?.totalSpent ? summary?.totalSpent?.toLocaleString() : '0'}
                                </p>
                            </div>
                            <DollarSign className="w-8 h-8 text-blue-600" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">This Month</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    ${summary?.monthlyTrend[0]?.amount?.toLocaleString() || '0'}
                                </p>
                            </div>
                            <Calendar className="w-8 h-8 text-green-600" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Entries</p>
                                <p className="text-2xl font-bold text-gray-900">
                                    {filteredExpenses.length}
                                </p>
                            </div>
                            <Receipt className="w-8 h-8 text-purple-600" />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-600">Top Category</p>
                                <p className="text-lg font-bold text-gray-900">
                                    {summary && Object.entries(summary.categoryBreakdown).sort(([, a]: any, [, b]: any) => b - a)[0]?.[0] || 'Materials'}
                                </p>
                            </div>
                            <PieChart className="w-8 h-8 text-orange-600" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Controls */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Expense Management</CardTitle>
                        <div className="flex gap-2">
                            <Button
                                onClick={() => exportExpensesMutation.mutate()}
                                variant="outline"
                                disabled={exportExpensesMutation.isPending}
                            >
                                <Download className="w-4 h-4 mr-2" />
                                Export Report
                            </Button>
                            <Dialog open={showAddExpense} onOpenChange={setShowAddExpense}>
                                <DialogTrigger asChild>
                                    <Button className="bg-blue-600 hover:bg-blue-700">
                                        <Plus className="w-4 h-4 mr-2" />
                                        Add Expense
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Add New Expense</DialogTitle>
                                        <DialogDescription>
                                            Track a new expense for your construction project
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <Label htmlFor="category">Category *</Label>
                                                <Select value={newExpense.category} onValueChange={(value) => setNewExpense((prev: any) => ({ ...prev, category: value }))}>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select category" />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="Materials">Materials</SelectItem>
                                                        <SelectItem value="Labor">Labor</SelectItem>
                                                        <SelectItem value="Permits">Permits</SelectItem>
                                                        <SelectItem value="Subs">Subcontractors</SelectItem>
                                                        <SelectItem value="Misc">Miscellaneous</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div>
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
                                        <div>
                                            <Label htmlFor="description">Description *</Label>
                                            <Input
                                                id="description"
                                                placeholder="Describe the expense"
                                                value={newExpense.description}
                                                onChange={(e) => setNewExpense((prev: any) => ({ ...prev, description: e.target.value }))}
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <Label htmlFor="date">Date</Label>
                                                <Input
                                                    id="date"
                                                    type="date"
                                                    value={newExpense.date}
                                                    onChange={(e) => setNewExpense((prev: any) => ({ ...prev, date: e.target.value }))}
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor="vendor">Vendor</Label>
                                                <Input
                                                    id="vendor"
                                                    placeholder="Vendor name"
                                                    value={newExpense.vendor}
                                                    onChange={(e) => setNewExpense((prev: any) => ({ ...prev, vendor: e.target.value }))}
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <Label htmlFor="projectName">Project Name</Label>
                                            <Input
                                                id="projectName"
                                                placeholder="Associated project"
                                                value={newExpense.projectName}
                                                onChange={(e) => setNewExpense((prev: any) => ({ ...prev, projectName: e.target.value }))}
                                            />
                                        </div>
                                        <div className="flex gap-2 pt-4">
                                            <Button
                                                onClick={handleAddExpense}
                                                disabled={addExpenseMutation.isPending}
                                                className="flex-1"
                                            >
                                                {addExpenseMutation.isPending ? 'Adding...' : 'Add Expense'}
                                            </Button>
                                            <Button
                                                variant="outline"
                                                onClick={() => setShowAddExpense(false)}
                                                className="flex-1"
                                            >
                                                Cancel
                                            </Button>
                                        </div>
                                    </div>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {/* Filters */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                        <div>
                            <Label>Search</Label>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                <Input
                                    placeholder="Search expenses..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>
                        <div>
                            <Label>Category</Label>
                            <Select value={filterCategory} onValueChange={setFilterCategory}>
                                <SelectTrigger>
                                    <SelectValue placeholder="All categories" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Categories</SelectItem>
                                    <SelectItem value="Materials">Materials</SelectItem>
                                    <SelectItem value="Labor">Labor</SelectItem>
                                    <SelectItem value="Permits">Permits</SelectItem>
                                    <SelectItem value="Subs">Subcontractors</SelectItem>
                                    <SelectItem value="Misc">Miscellaneous</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label>Start Date</Label>
                            <Input
                                type="date"
                                value={dateRange.start}
                                onChange={(e) => setDateRange((prev: any) => ({ ...prev, start: e.target.value }))}
                            />
                        </div>
                        <div>
                            <Label>End Date</Label>
                            <Input
                                type="date"
                                value={dateRange.end}
                                onChange={(e) => setDateRange((prev: any) => ({ ...prev, end: e.target.value }))}
                            />
                        </div>
                    </div>

                    {/* Expense List */}
                    <div className="space-y-4">
                        {filteredExpenses.length === 0 ? (
                            <div className="text-center py-8 text-gray-500">
                                <Receipt className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                                <p>No expenses found matching your filters</p>
                            </div>
                        ) : (
                            filteredExpenses.map((expense: any) => {
                                const CategoryIcon = categoryIcons[expense.category];
                                return (
                                    <div key={expense.id} className="flex items-center justify-between p-4 bg-white rounded-lg border">
                                        <div className="flex items-center gap-4">
                                            <div className="p-2 rounded-lg bg-gray-100">
                                                <CategoryIcon className="w-5 h-5 text-gray-600" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2">
                                                    <h3 className="font-medium text-gray-900">{expense.description}</h3>
                                                    <Badge className={categoryColors[expense.category]}>
                                                        {expense.category}
                                                    </Badge>
                                                </div>
                                                <p className="text-sm text-gray-600">
                                                    {expense.vendor && `${expense.vendor} • `}
                                                    {new Date(expense.date).toLocaleDateString()}
                                                    {expense.projectName && ` • ${expense.projectName}`}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-lg font-semibold text-gray-900">
                                                ${expense?.amount?.toLocaleString() || 0}
                                            </span>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => deleteExpenseMutation.mutate(expense.id)}
                                                disabled={deleteExpenseMutation.isPending}
                                            >
                                                <Trash2 className="w-4 h-4 text-red-500" />
                                            </Button>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                </CardContent>
            </Card >

        </>
    )
}

export default ExpenseTrackerTab;