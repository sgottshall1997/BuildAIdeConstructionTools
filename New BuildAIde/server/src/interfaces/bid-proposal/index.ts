export interface BidProposal {
    projectTitle: string;
    client: string;
    topInsight: string;
    scopeSummary: string;
    totalBid: number;
    summaryMarkdown?: string;
    estimatedCost: number;
    timeline?: string;
    paymentTerms?: any;
    legalClauses?: any;
    lineItems: {
        description: string;
        category: string;
        amount: number;
    }[];
    paymentSchedule: {
        milestone: string;
        dueDate: string;
        amount: string;   
        percentage: number;
    }[];
    contractClauses: string[];
    warnings?: string[];
    legalDisclaimer: string;
    signatureBlock: string;
};
