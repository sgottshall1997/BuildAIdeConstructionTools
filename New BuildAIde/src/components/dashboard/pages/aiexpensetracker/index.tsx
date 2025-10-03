"use client";

import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { buildAI, downlo, email2, calenderblackaitracker, projectaitracker, expenseaitracker, dollaraitracker, chartaitracker, dollarbadaitracker, calenderaitracker, pageaitracker, materialaitracker, upgreen, downred, deleteIcon, chartanalytics, brosanalytics, piechartanalytics } from '../../../../assets/svg';
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Receipt, DollarSign, TrendingUp, TrendingDown, Calendar, Download, Search, Filter, AlertTriangle, CheckCircle, XCircle, PieChart as PieChartIcon, BarChart3, Lightbulb, Plus, Trash2, Edit, Building, Hammer, FileText, Users, Package } from "lucide-react";

// Interfaces
interface ExpenseEntry {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
  vendor?: string;
  projectId?: string;
  projectName?: string;
  expenseType: 'project' | 'business';
  businessCategory?: string;
  taxDeductible: boolean;
  reimbursable: boolean;
  createdAt: string;
}

interface ExpenseSummary {
  totalSpent: number;
  monthlyTrend: Array<{ month: string; amount: number }>;
  categoryBreakdown: { [key: string]: number };
  topCategory: string;
  entriesCount: number;
}

interface Project {
  id: string;
  name: string;
  description: string;
  budget: number;
  startDate: string;
  status: 'active' | 'completed' | 'on-hold';
  spent: number;
  createdAt: string;
}

interface ProjectComparison {
  projectId: string;
  projectName: string;
  budget: number;
  spent: number;
  variance: number;
  variancePercentage: number;
  status: 'on-budget' | 'over-budget' | 'critical';
}

interface CostSavingTip {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  potentialSavings: number;
  implementation: string;
  createdAt: string;
}

const AIExpenseTracker = () => {
  const [activeTab, setActiveTab] = useState('Expense Tracker');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // State management
  const [showAddExpense, setShowAddExpense] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  // Form state
  const [newExpense, setNewExpense] = useState({
    category: '',
    description: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    vendor: '',
    projectId: '',
    projectName: '',
    expenseType: 'project' as 'project' | 'business',
    businessCategory: '',
    taxDeductible: false,
    reimbursable: false,
  });

  // Project management state
  const [showAddProjectDialog, setShowAddProjectDialog] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    budget: '',
    startDate: new Date().toISOString().split('T')[0],
    status: 'active' as 'active' | 'completed' | 'on-hold',
  });

  // Category icons and colors
  const categoryIcons = {
    Materials: Package,
    Labor: Hammer,
    Permits: FileText,
    Subs: Users,
    Equipment: Building,
    Office: FileText,
    Travel: Building,
    Marketing: Building,
    Insurance: Building,
    Utilities: Building,
    Misc: Building
  };

  const categoryColors = {
    Materials: 'bg-blue-100 text-blue-800',
    Labor: 'bg-green-100 text-green-800',
    Permits: 'bg-yellow-100 text-yellow-800',
    Subs: 'bg-purple-100 text-purple-800',
    Equipment: 'bg-indigo-100 text-indigo-800',
    Office: 'bg-gray-100 text-gray-800',
    Travel: 'bg-orange-100 text-orange-800',
    Marketing: 'bg-pink-100 text-pink-800',
    Insurance: 'bg-teal-100 text-teal-800',
    Utilities: 'bg-cyan-100 text-cyan-800',
    Misc: 'bg-gray-100 text-gray-800'
  };

  const tabs = [
    { id: "Expense Tracker", name: "Expense Tracker", icon: expenseaitracker },
    { id: "Analytics", name: "Analytics", icon: chartaitracker },
    { id: "Project Comparisons", name: "Project Comparisons", icon: projectaitracker },
    { id: "AI Cost Advisor", name: "AI Cost Advisor", icon: dollaraitracker },
  ];

  // Fetch expenses
  const { data: expenses = [], isLoading: expensesLoading } = useQuery({
    queryKey: ['/api/expenses'],
    queryFn: async () => {
      try {
        const response = await apiRequest('GET', '/api/expenses');
        return await response.json() as ExpenseEntry[];
      } catch (error) {
        // Return mock data if API fails
        return [
          {
            id: '1',
            category: 'Materials',
            description: 'Concrete Foundation',
            amount: 15000,
            date: '2024-01-15',
            vendor: 'ABC Concrete',
            projectId: 'proj-1',
            projectName: 'Building A',
            expenseType: 'project',
            taxDeductible: true,
            reimbursable: false,
            createdAt: '2024-01-15T10:00:00Z'
          },
          {
            id: '2',
            category: 'Labor',
            description: 'Electrical Wiring',
            amount: 12000,
            date: '2024-01-20',
            vendor: 'Electric Pro',
            projectId: 'proj-1',
            projectName: 'Building A',
            expenseType: 'project',
            taxDeductible: true,
            reimbursable: false,
            createdAt: '2024-01-20T14:30:00Z'
          },
          {
            id: '3',
            category: 'Materials',
            description: 'Steel Beams',
            amount: 8500,
            date: '2024-01-25',
            vendor: 'Steel Works',
            projectId: 'proj-1',
            projectName: 'Building A',
            expenseType: 'project',
            taxDeductible: true,
            reimbursable: false,
            createdAt: '2024-01-25T09:15:00Z'
          },
          {
            id: '4',
            category: 'Labor',
            description: 'Plumbing System',
            amount: 9800,
            date: '2024-01-30',
            vendor: 'Plumb Right',
            projectId: 'proj-1',
            projectName: 'Building A',
            expenseType: 'project',
            taxDeductible: true,
            reimbursable: false,
            createdAt: '2024-01-30T16:45:00Z'
          }
        ] as ExpenseEntry[];
      }
    }
  });

  // Fetch expense summary
  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ['/api/expenses/summary'],
    queryFn: async () => {
      try {
        const response = await apiRequest('GET', '/api/expenses/summary');
        return await response.json() as ExpenseSummary;
      } catch (error) {
        // Return mock summary data
        const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
        const categoryBreakdown = expenses.reduce((acc, expense) => {
          acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
          return acc;
        }, {} as { [key: string]: number });
        
        return {
          totalSpent,
          monthlyTrend: [
            { month: 'January', amount: totalSpent }
          ],
          categoryBreakdown,
          topCategory: Object.entries(categoryBreakdown).sort(([,a], [,b]) => b - a)[0]?.[0] || 'Materials',
          entriesCount: expenses.length
        } as ExpenseSummary;
      }
    }
  });

  // Fetch project comparisons
  const { data: projectComparisons = [], isLoading: comparisonsLoading } = useQuery({
    queryKey: ['/api/expenses/project-comparisons'],
    queryFn: async () => {
      try {
        const response = await apiRequest('GET', '/api/expenses/project-comparisons');
        return await response.json() as ProjectComparison[];
      } catch (error) {
        // Return mock project comparison data
        return [
          {
            projectId: 'proj-1',
            projectName: 'Building A',
            budget: 100000,
            spent: 45300,
            variance: -54700,
            variancePercentage: -54.7,
            status: 'on-budget'
          }
        ] as ProjectComparison[];
      }
    }
  });

  // Fetch AI cost-saving tips
  const { data: costSavingTips = [], isLoading: tipsLoading } = useQuery({
    queryKey: ['/api/expenses/cost-saving-tips'],
    queryFn: async () => {
      try {
        const response = await apiRequest('GET', '/api/expenses/cost-saving-tips');
        return await response.json() as CostSavingTip[];
      } catch (error) {
        // Return mock cost-saving tips
        return [
          {
            id: 'tip-1',
            title: 'Bulk Material Purchasing',
            description: 'Purchase materials in bulk to reduce per-unit costs',
            category: 'Materials',
            priority: 'high',
            potentialSavings: 5000,
            implementation: 'Negotiate bulk discounts with suppliers',
            createdAt: '2024-01-01T00:00:00Z'
          },
          {
            id: 'tip-2',
            title: 'Energy-Efficient Equipment',
            description: 'Use energy-efficient tools to reduce operational costs',
            category: 'Equipment',
            priority: 'medium',
            potentialSavings: 2000,
            implementation: 'Replace old equipment with energy-efficient models',
            createdAt: '2024-01-01T00:00:00Z'
          }
        ] as CostSavingTip[];
      }
    }
  });

  // Fetch projects
  const { data: projects = [], isLoading: projectsLoading } = useQuery({
    queryKey: ['/api/projects'],
    queryFn: async () => {
      try {
        const response = await apiRequest('GET', '/api/projects');
        return await response.json() as Project[];
      } catch (error) {
        // Return mock project data
        return [
          {
            id: 'proj-1',
            name: 'Building A',
            description: 'Commercial building construction',
            budget: 100000,
            startDate: '2024-01-01',
            status: 'active',
            spent: 45300,
            createdAt: '2024-01-01T00:00:00Z'
          }
        ] as Project[];
      }
    }
  });

  // Add expense mutation
  const addExpenseMutation = useMutation({
    mutationFn: async (expense: Omit<ExpenseEntry, 'id' | 'createdAt'>) => {
      const response = await apiRequest('POST', '/api/expenses', expense);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/expenses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/expenses/summary'] });
      queryClient.invalidateQueries({ queryKey: ['/api/expenses/project-comparisons'] });
      queryClient.invalidateQueries({ queryKey: ['/api/expenses/cost-saving-tips'] });
      setShowAddExpense(false);
      setNewExpense({
        category: '',
        description: '',
        amount: '',
        date: new Date().toISOString().split('T')[0],
        vendor: '',
        projectId: '',
        projectName: '',
        expenseType: 'project' as 'project' | 'business',
        businessCategory: '',
        taxDeductible: false,
        reimbursable: false,
      });
      toast({
        title: "Expense Added",
        description: "Your expense has been successfully tracked."
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to add expense. Please try again.",
        variant: "destructive"
      });
    }
  });

  // Delete expense mutation
  const deleteExpenseMutation = useMutation({
    mutationFn: async (expenseId: string) => {
      const response = await apiRequest('DELETE', `/api/expenses/${expenseId}`);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/expenses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/expenses/summary'] });
      queryClient.invalidateQueries({ queryKey: ['/api/expenses/project-comparisons'] });
      queryClient.invalidateQueries({ queryKey: ['/api/expenses/cost-saving-tips'] });
      toast({
        title: "Expense Deleted",
        description: "The expense has been removed from tracking."
      });
    }
  });

  // Export expenses
  const exportExpensesMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest('POST', '/api/expenses/export', {
        projectId: selectedProject,
        category: filterCategory,
        dateRange
      });
      return await response.blob();
    },
    onSuccess: (blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `expense-report-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      toast({
        title: "Export Complete",
        description: "Your expense report has been downloaded."
      });
    }
  });

  // Add project mutation
  const addProjectMutation = useMutation({
    mutationFn: async (project: Omit<Project, 'id' | 'createdAt' | 'spent'>) => {
      const response = await apiRequest('POST', '/api/projects', project);
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/projects'] });
      setShowAddProjectDialog(false);
      setNewProject({
        name: '',
        description: '',
        budget: '',
        startDate: new Date().toISOString().split('T')[0],
        status: 'active' as 'active' | 'completed' | 'on-hold',
      });
      toast({
        title: "Project Added",
        description: "Your project has been created successfully.",
      });
    }
  });

  // Filter expenses
  const filteredExpenses = expenses.filter(expense => {
    const matchesProject = selectedProject === 'all' || expense.projectId === selectedProject;
    const matchesCategory = filterCategory === 'all' || expense.category === filterCategory;
    const matchesSearch = !searchQuery ||
      expense.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.vendor?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDateRange = (!dateRange.start || expense.date >= dateRange.start) &&
      (!dateRange.end || expense.date <= dateRange.end);

    return matchesProject && matchesCategory && matchesSearch && matchesDateRange;
  });

  const handleAddExpense = () => {
    if (!newExpense.category || !newExpense.description || !newExpense.amount) {
      toast({
        title: "Missing Information",
        description: "Please fill in category, description, and amount.",
        variant: "destructive"
      });
      return;
    }

    addExpenseMutation.mutate({
      category: newExpense.category as any,
      description: newExpense.description,
      amount: parseFloat(newExpense.amount),
      date: newExpense.date,
      vendor: newExpense.vendor || undefined,
      projectId: newExpense.projectId || undefined,
      projectName: newExpense.projectName || undefined,
      expenseType: newExpense.expenseType,
      businessCategory: newExpense.businessCategory as any || '',
      taxDeductible: newExpense.taxDeductible,
      reimbursable: newExpense.reimbursable,
    });
  };

  const handleAddProject = () => {
    if (!newProject.name || !newProject.budget) {
      toast({
        title: "Required Fields",
        description: "Please fill in project name and budget.",
        variant: "destructive"
      });
      return;
    }

    addProjectMutation.mutate({
      name: newProject.name,
      description: newProject.description,
      budget: parseFloat(newProject.budget),
      startDate: newProject.startDate,
      status: newProject.status,
    });
  };

  const getVarianceStatus = (variance: number) => {
    if (variance <= 0) return { icon: CheckCircle, color: 'text-green-600', label: 'On Budget' };
    if (variance <= 20) return { icon: AlertTriangle, color: 'text-yellow-600', label: 'Over Budget' };
    return { icon: XCircle, color: 'text-red-600', label: 'Critical Overage' };
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const summaryCards = [
    {
      title: 'Total Spent',
      amount: `$${summary?.totalSpent?.toLocaleString() || '0'}`,
      change: '+16% ',
      trend: 'up',
    },
    {
      title: 'This Month',
      amount: `$${summary?.monthlyTrend?.[0]?.amount?.toLocaleString() || '0'}`,
      change: '+16% ',
      trend: 'up',
    },
    {
      title: 'Entries',
      count: `${filteredExpenses.length}`,
      change: '-16% ',
      trend: 'down',
    },
    {
      title: 'Top Category',
      category: summary?.topCategory || 'Materials',
    }
  ];

  // Chart data for Analytics tab
  const pieData = summary?.categoryBreakdown ? 
    Object.entries(summary.categoryBreakdown).map(([name, value]) => ({
      name,
      value: Math.round((value / summary.totalSpent) * 100)
    })) : [
      { name: "Materials", value: 40 },
      { name: "Labor", value: 25 },
      { name: "Permits", value: 15 },
      { name: "Subs", value: 12 },
      { name: "Misc", value: 8 },
    ];

  const barData = [
    { name: "Mar 2025", spending: 500 },
    { name: "Apr 2025", spending: 250 },
    { name: "May 2025", spending: 400 },
    { name: "Jun 2025", spending: 330 },
    { name: "Jul 2025", spending: 250 },
    { name: "Aug 2025", spending: 420 },
  ];

  const COLORS = ["#8B5CF6", "#1E3A8A", "#38BDF8", "#2563EB", "#D946EF"];

  return (
    <div className="w-full mb-[200px] px-2 sm:px-4">
      {/* Main Card Container */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-lg sm:text-[24px] mt-4 sm:mt-5 font-semibold text-[#2A2A2A] mb-2 sm:mb-3">
          <span className="sm:hidden">AI Expense Tracker</span>
          <span className="hidden sm:inline">AI Expense Tracker</span>
        </h2>
        <p className="text-sm sm:text-[16px] text-[#696969] max-w-full font-[400] leading-[18px] sm:leading-[20px]">
          Track project expenses in real-time with intelligent cost analysis and budget monitoring.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3 mb-4 sm:mb-6 items-stretch sm:items-center justify-left bg-white p-1 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full sm:w-[230px] h-[40px] sm:h-[44px] rounded-[8px] sm:rounded-[10px] flex items-center justify-center transition-colors ${
              activeTab === tab.id
                ? "bg-[#1D3679] text-white"
                : "bg-[#DEE8FD63] text-[#696969] hover:bg-[#DEE8FD80]"
            }`}
          >
            <div className="flex items-center space-x-2">
              <img
                src={tab.icon}
                alt={tab.name}
                className={`w-4 h-4 sm:w-[20px] sm:h-[20px] mb-0 sm:mb-1 transition-all ${
                  activeTab === tab.id
                    ? "brightness-0 invert"
                    : "brightness-0 saturate-100 invert-[0.4]"
                }`}
              />
              <span className="font-[400] text-xs sm:text-[16px]">
                <span className="sm:hidden">
                  {tab.name === "Expense Tracker" ? "Tracker" :
                   tab.name === "Project Comparisons" ? "Compare" :
                   tab.name === "AI Cost Advisor" ? "AI Tips" : tab.name}
                </span>
                <span className="hidden sm:inline">{tab.name}</span>
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Expense Tracker Tab Content */}
      {activeTab === "Expense Tracker" && (
        <>
          {/* Summary Cards */}
          <div className="grid mt-8 sm:mt-[50px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 mb-6 sm:mb-8">
            {/* Total Spent */}
            <div className="flex flex-col bg-[#DBEAFE36] rounded-lg sm:rounded-xl border-[1px] border-[#CEFFE070] w-full max-w-[300px] h-[120px] sm:h-[135px]">
              <div className="flex justify-between items-start">
                <div className="pt-4 sm:pt-5 pl-3 sm:pl-4">
                  <div className="text-xs sm:text-[14px] text-[#6B7280] mb-1 sm:mb-2">Total Spent</div>
                  <div className="text-xl sm:text-2xl font-bold text-gray-900">
                    {summaryCards[0].amount}
                  </div>
                </div>
                <div className="pt-4 sm:pt-5 pr-2 sm:pr-3 bg-transparent pl-1">
                  <img src={dollarbadaitracker} alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
              </div>
              <div className="flex items-center pl-2 sm:pl-3 pt-1 sm:pt-2">
                <img src={upgreen} alt="" className="pb-1 w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-[#00AC4F] text-xs sm:text-sm font-semibold">
                  {summaryCards[0].change}
                </span>
                <span className="text-[10px] sm:text-xs text-[#9197B3] pl-[2px] sm:pl-[4px]">
                  this month
                </span>
              </div>
            </div>

            {/* This Month */}
            <div className="flex flex-col bg-[#CEFFE01A] rounded-lg sm:rounded-xl border-[1px] border-[#CEFFE070] w-full max-w-[300px] h-[120px] sm:h-[135px]">
              <div className="flex justify-between items-start">
                <div className="pt-4 sm:pt-5 pl-3 sm:pl-4">
                  <div className="text-xs sm:text-[14px] text-[#6B7280] mb-1 sm:mb-2">This Month</div>
                  <div className="text-xl sm:text-2xl font-bold text-gray-900">
                    {summaryCards[1].amount}
                  </div>
                </div>
                <div className="pt-4 sm:pt-5 pr-2 sm:pr-3 bg-transparent pl-1">
                  <img src={calenderaitracker} alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
              </div>
              <div className="flex items-center pl-2 sm:pl-3 pt-1 sm:pt-2">
                <img src={upgreen} alt="" className="pb-1 w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-[#00AC4F] text-xs sm:text-sm font-semibold">
                  {summaryCards[1].change}
                </span>
                <span className="text-[10px] sm:text-xs text-[#9197B3] pl-[2px] sm:pl-[4px]">
                  this month
                </span>
              </div>
            </div>

            {/* Entries */}
            <div className="flex flex-col bg-[#DE9A0008] rounded-lg sm:rounded-xl border-[1px] border-[#DE9A001F] w-full max-w-[300px] h-[120px] sm:h-[135px]">
              <div className="flex justify-between items-start">
                <div className="pt-4 sm:pt-5 pl-3 sm:pl-4">
                  <div className="text-xs sm:text-[14px] text-[#6B7280] mb-1 sm:mb-2">Entries</div>
                  <div className="text-xl sm:text-2xl font-bold text-gray-900">
                    {summaryCards[2].count}
                  </div>
                </div>
                <div className="pt-4 sm:pt-5 pr-2 sm:pr-3 bg-transparent pl-1">
                  <img src={pageaitracker} alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
              </div>
              <div className="flex items-center pl-2 sm:pl-3 pt-1 sm:pt-2">
                <img src={downred} alt="" className="pt-1 w-3 h-3 sm:w-4 sm:h-4" />
                <span className="text-[#00AC4F] text-xs sm:text-sm font-semibold">
                  {summaryCards[2].change}
                </span>
                <span className="text-[10px] sm:text-xs text-[#9197B3] pl-[2px] sm:pl-[4px]">
                  this month
                </span>
              </div>
            </div>

            {/* Top Category */}
            <div className="flex flex-col bg-[#E8CFFF1A] rounded-lg sm:rounded-xl border-[1px] border-[#E8CFFF33] w-full max-w-[300px] h-[120px] sm:h-[135px]">
              <div className="flex justify-between items-start">
                <div className="pt-4 sm:pt-5 pl-3 sm:pl-4">
                  <div className="text-xs sm:text-[14px] text-[#6B7280] mb-1 sm:mb-2">Top Category</div>
                  <div className="text-xl sm:text-2xl font-bold text-gray-900">
                    {summaryCards[3].category}
                  </div>
                </div>
                <div className="pt-4 sm:pt-5 pr-2 sm:pr-3 bg-transparent pl-1">
                  <img src={materialaitracker} alt="" className="w-8 h-8 sm:w-10 sm:h-10" />
                </div>
              </div>
            </div>
          </div>

          {/* Expense Management Card */}
          <div className="w-full bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6 mt-4 sm:mt-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-3 sm:gap-0">
              <div className="flex items-center gap-2">
                <img src={expenseaitracker} alt="" className="w-4 h-4 sm:w-5 sm:h-5" style={{ filter: 'brightness(0) saturate(100%) invert(15%) sepia(100%) saturate(1000%) hue-rotate(200deg)' }} />
                <h3 className="font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                  Expense Management
                </h3>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
                <button 
                  onClick={() => exportExpensesMutation.mutate()}
                  disabled={exportExpensesMutation.isPending}
                  className="flex items-center justify-center text-sm sm:text-[16px] h-[44px] sm:h-[54px] gap-2 px-3 sm:px-4 py-2 border border-[#E2E8F0] rounded-[8px] font-poppins font-medium text-[#696969] hover:bg-gray-50 transition-colors"
                >
                  <img src={downlo} alt="Download" className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="sm:hidden">Export</span>
                  <span className="hidden sm:inline">Export Report</span>
                </button>
                <button 
                  onClick={() => setShowAddExpense(true)}
                  className="flex items-center justify-center text-sm sm:text-[16px] h-[44px] sm:h-[54px] gap-2 px-3 sm:px-4 py-2 bg-[#1D3679] text-white rounded-[8px] font-poppins font-medium hover:bg-[#1D3679]/90 outline-none transition-colors"
                >
                  + Add Expense
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search expenses"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-[40px] sm:h-[44px] px-3 sm:px-4 py-2 border border-[#E5E5E5] rounded-[8px] font-poppins text-xs sm:text-sm focus:outline-none bg-[#FBFBFB]"
                />
              </div>
              <select 
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full h-[40px] sm:h-[44px] px-3 sm:px-4 py-2 border border-[#E5E5E5] rounded-[8px] font-poppins text-xs sm:text-sm focus:outline-none bg-[#FBFBFB]"
              >
                <option value="all">All Categories</option>
                <option value="Materials">Materials</option>
                <option value="Labor">Labor</option>
                <option value="Permits">Permits</option>
                <option value="Subs">Subs</option>
                <option value="Misc">Misc</option>
              </select>
              <div className="relative">
                <input
                  type="text"
                  placeholder="dd/mm/yyyy"
                  value={dateRange.start}
                  onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                  className="w-full h-[40px] sm:h-[44px] px-3 sm:px-4 py-2 pr-8 sm:pr-10 border border-[#E5E5E5] rounded-[8px] font-poppins text-xs sm:text-sm focus:outline-none bg-[#FBFBFB]"
                />
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <img src={calenderblackaitracker} alt="" className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 pointer-events-none" />
              </div>
              <div className="relative">
                <input
                  type="text"
                  placeholder="dd/mm/yyyy"
                  value={dateRange.end}
                  onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                  className="w-full h-[40px] sm:h-[44px] px-3 sm:px-4 py-2 pr-8 sm:pr-10 border border-[#E5E5E5] rounded-[8px] font-poppins text-xs sm:text-sm focus:outline-none bg-[#FBFBFB]"
                />
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <img src={calenderblackaitracker} alt="" className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 pointer-events-none" />
              </div>
            </div>

            {/* Expense List */}
            <div className="space-y-2 sm:space-y-3">
              {filteredExpenses.length === 0 ? (
                <div className="text-center py-6 sm:py-8 text-gray-500">
                  <Receipt className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 text-gray-300" />
                  <p className="text-sm sm:text-base">No expenses found matching your filters</p>
                </div>
              ) : (
                filteredExpenses.map((expense) => {
                  const CategoryIcon = categoryIcons[expense.category as keyof typeof categoryIcons];
                  return (
                    <div key={expense.id} className="bg-[#FFFFFF] border-[1px] border-[#E5E5E5] rounded-[8px] sm:rounded-[10px] p-3 sm:p-4 hover:shadow-sm transition-all duration-200 hover:bg-[#F6F8FF]">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
                        <div className="flex items-center gap-3 sm:gap-4 flex-1 w-full sm:w-auto">
                          <div className="p-1.5 sm:p-2 rounded-lg bg-gray-100">
                            <CategoryIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                              <h4 className="font-poppins font-medium text-sm sm:text-[16px] leading-[20px] sm:leading-[24px] text-[#2A2A2A] truncate">
                                {expense.description}
                              </h4>
                              <span className={`px-2 py-1 text-[10px] sm:text-[12px] font-medium rounded-full ${categoryColors[expense.category as keyof typeof categoryColors]} flex-shrink-0`}>
                                {expense.category}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-xs sm:text-sm text-[#696969] truncate">
                                {expense.vendor && `${expense.vendor} • `}
                                {new Date(expense.date).toLocaleDateString()}
                                {expense.projectName && ` • ${expense.projectName}`}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-between sm:justify-end">
                          <span className="font-poppins font-semibold text-base sm:text-lg text-[#2A2A2A]">
                            ${expense.amount.toLocaleString()}
                          </span>
                          <button 
                            onClick={() => deleteExpenseMutation.mutate(expense.id)}
                            disabled={deleteExpenseMutation.isPending}
                            className="p-1.5 sm:p-2 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <img src={deleteIcon} alt="Delete" className="w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] mb-0 sm:mb-1" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}

      {/* Analytics Tab Content */}
      {activeTab === "Analytics" && (
        <div className="space-y-4 sm:space-y-6">
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Pie Chart */}
            <div className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-3 sm:p-4">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <img src={piechartanalytics} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
                <h2 className="text-base sm:text-lg font-semibold">Category Breakdown</h2>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-start gap-3 sm:gap-2">
                <div className="w-full sm:w-3/5 sm:ml-4">
                <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        outerRadius="85%"
                        fill="#8884d8"
                        dataKey="value"
                        labelLine={false}
                      >
                        {pieData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value, name) => [`${value}%`, name]}
                        contentStyle={{ backgroundColor: 'white', border: '1px solid #ccc', borderRadius: '8px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="w-full sm:w-1/5">
                  <div className="space-y-2 sm:space-y-3 text-black text-xs sm:text-sm">
                    {pieData.map((item, index) => (
                      <div key={index} className="flex items-center gap-1 sm:gap-2">
                        <span
                          className="w-2 h-2 sm:w-3 sm:h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: COLORS[index] }}
                        ></span>
                        <span className="text-[#2A2A2A] font-medium truncate">{item.name}</span>
                        <span className="text-[#696969] font-semibold ml-auto flex-shrink-0">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-3 sm:p-4">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <img src={chartanalytics} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
                <h2 className="text-base sm:text-lg font-semibold">Monthly Spending Trend</h2>
              </div>
              <ResponsiveContainer width="100%" height={320}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" fontSize={12} />
                  <YAxis tickFormatter={(value) => `$${value}`} fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="spending" fill="#1E3A8A" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Vendors */}
          <div className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4 sm:mb-6">
              <img src={brosanalytics} alt="" className="w-4 h-4 sm:w-5 sm:h-5" />
              <h3 className="font-poppins font-semibold text-base sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#2A2A2A]">
                Top Vendors
              </h3>
            </div>
            <div className="h-24 sm:h-32 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <div className="text-base sm:text-lg font-medium mb-1 sm:mb-2">Vendor Data</div>
                <div className="text-xs sm:text-sm">Coming soon</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty state for other tabs */}
      {activeTab !== "Expense Tracker" && activeTab !== "Analytics" && (
        <div className="bg-white rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-4 sm:p-6">
          <div className="flex items-center justify-center h-48 sm:h-64 text-gray-500">
            <div className="text-center">
              <div className="text-base sm:text-lg font-medium mb-1 sm:mb-2">{activeTab} Content</div>
              <div className="text-xs sm:text-sm">This tab is under development</div>
            </div>
          </div>
        </div>
      )}

      {/* Add Expense Dialog */}
      <Dialog open={showAddExpense} onOpenChange={setShowAddExpense}>
        <DialogContent className="max-w-2xl mx-2 sm:mx-4">
          <DialogHeader>
            <DialogTitle className="text-lg sm:text-xl">Add New Expense</DialogTitle>
            <DialogDescription className="text-sm sm:text-base">
              Track a new expense for your construction project
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 sm:space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <Label htmlFor="category" className="text-sm sm:text-base">Category *</Label>
                <Select value={newExpense.category} onValueChange={(value) => setNewExpense(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger className="h-[40px] sm:h-[44px]">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Materials">Materials</SelectItem>
                    <SelectItem value="Labor">Labor</SelectItem>
                    <SelectItem value="Permits">Permits</SelectItem>
                    <SelectItem value="Subs">Subs</SelectItem>
                    <SelectItem value="Misc">Misc</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="amount" className="text-sm sm:text-base">Amount *</Label>
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                  value={newExpense.amount}
                  onChange={(e) => setNewExpense(prev => ({ ...prev, amount: e.target.value }))}
                  className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="description" className="text-sm sm:text-base">Description *</Label>
              <Input
                id="description"
                placeholder="Describe the expense"
                value={newExpense.description}
                onChange={(e) => setNewExpense(prev => ({ ...prev, description: e.target.value }))}
                className="h-[40px] sm:h-[44px] text-sm sm:text-base"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <Label htmlFor="date" className="text-sm sm:text-base">Date</Label>
                <div className="relative">
                  <Input
                    id="date"
                    type="text"
                    placeholder="dd/mm/yyyy"
                    value={newExpense.date}
                    onChange={(e) => setNewExpense(prev => ({ ...prev, date: e.target.value }))}
                    className="pr-8 sm:pr-10 h-[40px] sm:h-[44px] text-sm sm:text-base"
                  />
                  <input
                    type="date"
                    value={newExpense.date}
                    onChange={(e) => setNewExpense(prev => ({ ...prev, date: e.target.value }))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <img src={calenderblackaitracker} alt="" className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 pointer-events-none" />
                </div>
              </div>
              <div>
                <Label htmlFor="vendor" className="text-sm sm:text-base">Vendor</Label>
                <Input
                  id="vendor"
                  placeholder="Vendor name"
                  value={newExpense.vendor}
                  onChange={(e) => setNewExpense(prev => ({ ...prev, vendor: e.target.value }))}
                  className="h-[40px] sm:h-[44px] text-sm sm:text-base"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="projectName" className="text-sm sm:text-base">Project Name</Label>
              <Input
                id="projectName"
                placeholder="Associated project"
                value={newExpense.projectName}
                onChange={(e) => setNewExpense(prev => ({ ...prev, projectName: e.target.value }))}
                className="h-[40px] sm:h-[44px] text-sm sm:text-base"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-2 pt-3 sm:pt-4">
              <Button
                onClick={handleAddExpense}
                disabled={addExpenseMutation.isPending}
                className="flex-1 bg-[#1d3679] text-white hover:bg-[#1d3679]/90 h-[44px] sm:h-[48px] text-sm sm:text-base"
              >
                {addExpenseMutation.isPending ? 'Adding...' : 'Add Expense'}
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowAddExpense(false)}
                className="flex-1 h-[44px] sm:h-[48px] text-sm sm:text-base"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AIExpenseTracker;




