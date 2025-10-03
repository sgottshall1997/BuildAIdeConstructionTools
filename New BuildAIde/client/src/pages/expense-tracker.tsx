import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import FeedbackButton from "@/components/feedback-button";
import { useLocation } from "wouter";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Receipt,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Calendar,
  Upload,
  Search,
  Filter,
  Download,
  AlertTriangle,
  CheckCircle,
  XCircle,
  PieChart,
  BarChart3,
  Lightbulb,
  Plus,
  Trash2,
  Edit,
  Building,
  Hammer,
  FileText,
  Users,
  Package
} from "lucide-react";
import { CostSavingTip, ExpenseEntry, ExpenseSummary, Project, ProjectComparison } from "@/interfaces/expense-trackor";
import Header from "@/components/expense-trackor/header";
import ExpenseTrackerTab from "@/components/expense-trackor/expense-tracker";
import AnalyticsTab from "@/components/expense-trackor/analytics-tab";
import ProjectComparisonTab from "@/components/expense-trackor/project-comparision";
import AICostAdvisor from "@/components/expense-trackor/ai-cost-advisor";
import AddExpenseDialogue from "@/components/expense-trackor/add-expense-tab";
import AddProjectDialog from "@/components/expense-trackor/add-project-dialgue";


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

export default function ExpenseTracker() {
  const [location] = useLocation();
  const isConsumerMode = sessionStorage.getItem('userMode') === 'consumer' || location.includes('consumer');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // State management
  const [activeTab, setActiveTab] = useState('tracker');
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

  // Fetch expenses
  const { data: expenses = [], isLoading: expensesLoading } = useQuery({
    queryKey: ['/api/expenses'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/expenses');
      return await response.json() as ExpenseEntry[];
    }
  });

  // Fetch expense summary
  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ['/api/expenses/summary'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/expenses/summary');
      return await response.json() as ExpenseSummary;
    }
  });

  // Fetch project comparisons
  const { data: projectComparisons = [], isLoading: comparisonsLoading } = useQuery({
    queryKey: ['/api/expenses/project-comparisons'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/expenses/project-comparisons');
      return await response.json() as ProjectComparison[];
    }
  });

  // Fetch AI cost-saving tips
  const { data: costSavingTips = [], isLoading: tipsLoading } = useQuery({
    queryKey: ['/api/expenses/cost-saving-tips'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/expenses/cost-saving-tips');
      return await response.json() as CostSavingTip[];
    }
  });

  // Fetch projects
  const { data: projects = [], isLoading: projectsLoading } = useQuery({
    queryKey: ['/api/projects'],
    queryFn: async () => {
      const response = await apiRequest('GET', '/api/projects');
      return await response.json() as Project[];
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="tracker">Expense Tracker</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="comparisons">Project Comparisons</TabsTrigger>
            <TabsTrigger value="ai-tips">AI Cost Advisor</TabsTrigger>
          </TabsList>

          {/* Expense Tracker Tab */}
          <TabsContent value="tracker" className="space-y-6">
            <ExpenseTrackerTab
              summary={summary}
              filteredExpenses={filteredExpenses}
              exportExpensesMutation={exportExpensesMutation}
              showAddExpense={showAddExpense}
              setShowAddExpense={setShowAddExpense}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              filterCategory={filterCategory}
              setFilterCategory={setFilterCategory}
              dateRange={dateRange}
              setDateRange={setDateRange}
              newExpense={newExpense}
              setNewExpense={setNewExpense}
              addExpenseMutation={addExpenseMutation}
              handleAddExpense={handleAddExpense}
              deleteExpenseMutation={deleteExpenseMutation}
              categoryIcons={categoryIcons}
              categoryColors={categoryColors}
            />

          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <AnalyticsTab summary={summary} categoryIcons={categoryIcons} />
          </TabsContent>

          {/* Project Comparisons Tab */}
          <TabsContent value="comparisons" className="space-y-6">
            <ProjectComparisonTab projectComparisons={projectComparisons}
              getVarianceStatus={getVarianceStatus}
              categoryIcons={categoryIcons} />
          </TabsContent>

          {/* AI Cost Advisor Tab */}
          <TabsContent value="ai-tips" className="space-y-6">
            <AICostAdvisor costSavingTips={costSavingTips} getPriorityColor={getPriorityColor} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Add Expense Dialog */}
      <AddExpenseDialogue
        newExpense={newExpense}
        projects={projects}
        showAddExpense={showAddExpense}
        setShowAddExpense={setShowAddExpense}
        setNewExpense={setNewExpense}
        handleAddExpense={handleAddExpense}
        addExpenseMutation={addExpenseMutation}
      />

      {/* Add Project Dialog */}
      <AddProjectDialog
        showAddProjectDialog={showAddProjectDialog}
        setShowAddProjectDialog={setShowAddProjectDialog}
        newProject={newProject}
        setNewProject={setNewProject}
        handleAddProject={handleAddProject}
        addProjectMutation={addProjectMutation}
      />


      {/* Feedback Button */}
      <FeedbackButton toolName="AI Expense Tracker" />
    </div>
  );
}