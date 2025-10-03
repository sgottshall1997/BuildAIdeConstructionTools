export interface FlipInsight {
    id: string;
    propertyAddress: string;
    roiPercentage: number;
    estimatedProfit: number;
    status: 'excellent' | 'good' | 'caution' | 'warning';
    analyzedAt: string;
    keyPoints: string[];
}

export interface ScheduleInsight {
    id: string;
    projectName: string;
    issueType: 'delay' | 'optimization' | 'conflict';
    description: string;
    impact: string;
    suggestion: string;
    detectedAt: string;
}

export interface ChatInsight {
    id: string;
    question: string;
    category: 'flip' | 'permits' | 'materials' | 'scheduling' | 'general';
    frequency: number;
    lastAsked: string;
}

export interface TrendInsight {
    id: string;
    type: 'permit' | 'pricing' | 'market';
    title: string;
    description: string;
    severity: 'low' | 'medium' | 'high';
    trend: 'up' | 'down' | 'stable';
    updatedAt: string;
}



export interface BidData {
    projectTitle: string;
    client: string;
    scopeSummary: string;
    estimatedCost: number;
    timeline: string;
    paymentTerms: string;
    legalClauses: string[];
    signatureBlock: string;
}



export interface LaborItem {
    category: string;
    hours: number;
    rate: number;
}

export interface MaterialItem {
    type: string;
    quantity: number;
    specs: string;
    cost: number;
}

export interface PaymentMilestone {
    description: string;
    percentage: number;
    amount: number;
}

export interface BidFormData {
    // Project Details & Context
    projectType: string;
    squareFootage: string;
    yearBuilt: string;
    currentCondition: string;
    specialRequirements: string;

    // Detailed Scope Breakdown
    laborItems: LaborItem[];
    materialItems: MaterialItem[];
    equipmentRentals: string[];
    permitRequirements: string[];
    inspectionSchedule: string[];

    // Enhanced Cost Structure
    laborRates: { [key: string]: number };
    materialMarkup: number;
    equipmentCost: number;
    permitFees: number;
    overheadPercentage: number;
    profitMargin: number;

    // Risk & Complexity Factors
    siteAccess: string;
    weatherRisk: string;
    structuralComplexity: number;
    timelineConstraints: string;
    specialSkills: string;

    // Client & Business Details
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    projectAddress: string;
    companyName: string;
    companyPhone: string;
    companyEmail: string;
    licenseInfo: string;
    insuranceInfo: string;
    warrantyTerms: string;

    // Enhanced Payment Terms
    paymentMilestones: PaymentMilestone[];
    changeOrderTerms: string;
    materialAllowances: string;
    cleanupPolicy: string;
    walkthroughChecklist: string;

    // Professional Presentation
    companyLogo: File | null;
    customTerms: string;
    projectReferences: string;
    certifications: string;

    // Basic form compatibility
    projectTitle: string;
    location: string;
    projectScope: string;
    estimatedCost: string;
    timelineEstimate: string;
    upfrontPercent: string;
    midProjectPercent: string;
    completionPercent: string;
    legalLanguagePreference: string;
}

export interface BidData2 {
    projectTitle: string;
    client: string;
    scopeSummary: string;
    estimatedCost: number;
    timeline: string;
    paymentTerms: string;
    legalClauses: string[];
    signatureBlock: string;
    topInsight?: string;
    totalBid?: number;
    summaryMarkdown?: string;
    lineItems?: any[];
    paymentSchedule?: any[];
    contractClauses?: any[];
    warnings?: any[];
    legalDisclaimer?: string;
}


export interface BudgetEstimate {
    totalCost: number;
    breakdown: {
        materials: number;
        labor: number;
        permits: number;
        upgrades: number;
        contingency: number;
    };
    monthlyForecast: {
        month: number;
        description: string;
        cost: number;
        cumulative: number;
    }[];
    recommendations: string[];
    timeline: number; // weeks
}

export interface Upgrade {
    id: string;
    name: string;
    cost: number;
    description: string;
    category: string;
}

export interface ProgressData {
    completed: number
    total: number
}

export interface ProgressCardProps {
    userProgress?: ProgressData | null
    onStart?: () => void
    startUrl?: string
    title?: string
    description?: string
    ctaText?: string
}


export interface TipsCardProps {
    title?: string;
    description?: string;
    leftTips: string[];
    rightTips: string[];
}

export interface DemoTool {
    id: string;
    title: string;
    description: string;
    icon: any;
    sampleInput: Record<string, any>;
    sampleOutput: Record<string, any>;
    path: string;
    highlight: string;
    category: 'homeowner' | 'professional';
}


export interface FlipAnalysis {
    purchasePrice: number;
    rehabBudget: number;
    afterRepairValue: number;
    totalInvestment: number;
    estimatedProfit: number;
    roiPercentage: number;
    breakevenSalePrice: number;
    marginOfSafety: number;
    holdingCosts: number;
    recommendations: string[];
}

export interface RentalAnalysis {
    purchasePrice: number;
    rehabBudget: number;
    totalInvestment: number;
    monthlyRent: number;
    monthlyExpenses: number;
    netCashFlow: number;
    capRate: number;
    cashOnCashReturn: number;
    onePercentRule: boolean;
    breakEvenRatio: number;
    annualReturn: number;
    recommendations: string[];
}