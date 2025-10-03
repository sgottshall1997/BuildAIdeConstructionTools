export interface ExpenseEntry {
    id: string;
    category: 'Materials' | 'Labor' | 'Permits' | 'Subs' | 'Equipment' | 'Office' | 'Travel' | 'Marketing' | 'Insurance' | 'Utilities' | 'Misc';
    description: string;
    amount: number;
    date: string;
    vendor?: string;
    projectId?: string;
    projectName?: string;
    receiptUrl?: string;
    expenseType: 'project' | 'business';
    businessCategory?: 'operations' | 'marketing' | 'administrative' | 'equipment' | 'travel';
    taxDeductible?: boolean;
    reimbursable?: boolean;
    createdAt: string;
}

export interface ExpenseSummary {
    totalSpent: number;
    categoryBreakdown: {
        Materials: number;
        Labor: number;
        Permits: number;
        Subs: number;
        Misc: number;
    };
    monthlyTrend: Array<{
        month: string;
        amount: number;
    }>;
    topVendors: Array<{
        vendor: string;
        amount: number;
        count: number;
    }>;
}

export interface ProjectComparison {
    projectId: string;
    projectName: string;
    estimated: {
        Materials: number;
        Labor: number;
        Permits: number;
        Subs: number;
        Misc: number;
        total: number;
    };
    actual: {
        Materials: number;
        Labor: number;
        Permits: number;
        Subs: number;
        Misc: number;
        total: number;
    };
    variance: {
        Materials: number;
        Labor: number;
        Permits: number;
        Subs: number;
        Misc: number;
        total: number;
    };
    variancePercent: {
        Materials: number;
        Labor: number;
        Permits: number;
        Subs: number;
        Misc: number;
        total: number;
    };
}

export interface CostSavingTip {
    category: string;
    tip: string;
    potentialSavings: string;
    priority: 'high' | 'medium' | 'low';
}

export interface Project {
    id: string;
    name: string;
    description: string;
    budget: number;
    spent: number;
    startDate: string;
    status: 'active' | 'completed' | 'on-hold';
    createdAt: string;
}