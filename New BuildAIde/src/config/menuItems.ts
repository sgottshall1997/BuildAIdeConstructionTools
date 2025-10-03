// Menu items configuration for different user types

export interface MenuItem {
  iconActive: string;
  iconInactive: string;
  text: string;
  path?: string;
}

export interface MenuConfig {
  mainTitle: string;
  mainIcon: string;
  menuItems: MenuItem[];
  switchModeText: string;
}

export const contractorMenuConfig: MenuConfig = {
  mainTitle: "Contractor Tools",
  mainIcon: "contractor_tools",
  menuItems: [
    {
      iconActive: "homeiconsblue",
      iconInactive: "homeiconswhite",
      text: "Dashboard",
      path: "/dashboard"
    },
    {
      iconActive: "calenderblue",
      iconInactive: "calenderwhite",
      text: "Project Estimator",
      path: "/project-estimator"
    },
    {
      iconActive: "fileblue",
      iconInactive: "filewhite",
      text: "Bid Generator",
      path: "/bid-generator"
    },
    {
      iconActive: "eventblue",
      iconInactive: "eventwhite",
      text: "Schedule Builder",
      path: "/schedule-builder"
    },
    {
      iconActive: "coinblue",
      iconInactive: "coinwhite",
      text: "Material Price Center",
      path: "/material-price-center"
    },
    {
      iconActive: "gameblue",
      iconInactive: "gamewhite",
      text: "Construction AI Assistant",
      path: "/construction-ai"
    },
    {
      iconActive: "userblue",
      iconInactive: "userwhite",
      text: "Subcontractor Management",
      path: "/subcontractor-management"
    },
    {
      iconActive: "searchblue",
      iconInactive: "searchwhite",
      text: "Lead Finder",
      path: "/lead-finder"
    },
    {
      iconActive: "currencyblue",
      iconInactive: "currencywhite",
      text: "AI Expense Tracker",
      path: "/expense-tracker"
    }
  ],
  switchModeText: "Switch to Consumer Mode"
};

export const homeownerMenuConfig: MenuConfig = {
  mainTitle: "Homeowner Tools",
  mainIcon: "homeowner_tools", // You'll need to add this icon
  menuItems: [
    {
      iconActive: "homeiconsblue",
      iconInactive: "homeiconswhite",
      text: "Dashboard",
      path: "/homeowner-dashboard"
    },
    {
      iconActive: "calenderblue",
      iconInactive: "calenderwhite",
      text: "Budget Planner",
      path: "/budget-planner"
    },
    {
      iconActive: "fileblue",
      iconInactive: "filewhite",
      text: "ROI Calculator",
      path: "/roi-calculator"
    },
    {
      iconActive: "eventblue",
      iconInactive: "eventwhite",
      text: "Permit Research Tool",
      path: "/permit-research"
    },
    {
      iconActive: "coinblue",
      iconInactive: "coinwhite",
      text: "Renovation Concierge",
      path: "/renovation-concierge"
    },
    {
      iconActive: "gameblue",
      iconInactive: "gamewhite",
      text: "Home Renovation Assistant",
      path: "/home-renovation-assistant"
    },
    {
      iconActive: "userblue",
      iconInactive: "userwhite",
      text: "Contractor Quote Comparison",
      path: "/contractor-quote-comparison"
    },
    {
      iconActive: "searchblue",
      iconInactive: "searchwhite",
      text: "Construction Lead Finder",
      path: "/construction-lead-finder"
    },
    {
      iconActive: "currencyblue",
      iconInactive: "currencywhite",
      text: "AI Expense Tracker",
      path: "/ai-expense-tracker"
    }
  ],
  switchModeText: "Switch to Professional Mode"
};
