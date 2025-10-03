export type BidInput = {
  clientName: string;
  projectTitle: string;
  location: string;
  projectScope: string;
  estimatedCost: number;
  timelineEstimate: string;
  paymentStructure: string;
  legalLanguagePreference: string;
};


export type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};


export type PermitGuidanceRequest = {
  city: string;
  projectType: string;
  permits: string[]; // e.g., ["Electrical", "Plumbing"]
  department?: {
    name?: string;
    contactNumber?: string;
    email?: string;
    address?: string;
    website?: string;
    [key: string]: any; // for any extra dynamic keys
  };
}

export type ProjectInput = {
  projectType: string;
  size: string;
  startDate: string | Date;
  tasksToUse: string[]; // or `Task[]` if you have a specific task type
};

