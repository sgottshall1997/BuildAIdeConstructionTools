// components/layer/HomeownerLayout.tsx
import React, { useState, useEffect } from "react";
import { useSearch } from "wouter";
import HeaderDashboard from "@/components/layer/header";
import SideBar from "@/components/layer/sidebar";

// Pages / Components
import Dashboard from "./dashboard";
import BudgetPlanner from "../budget-planner";
import DashboardBudgetPlanner from "@/components/dashboard/pages/budgetplanner";
import ROICalculator from "../investment-roi-tool";
import DashboardROICalculator from "@/components/dashboard/pages/roicalculator";
import DashboardPermitResearch from "@/components/dashboard/pages/permitresearch";
import DashboardRenovationConcierge from "@/components/dashboard/pages/renovationconcierge";
import DashboardHomeRenovationAssistant from "@/components/dashboard/pages/homerenovationassistant";
import DashboardContractorQuoteComparison from "@/components/dashboard/pages/contractorquotecomparison";
import DashboardConstructionLeadFinder from "@/components/dashboard/pages/constructionleadfinder";
import DashboardAIExpenseTracker from "@/components/dashboard/pages/aiexpensetracker";
import PermitResearch from "../permit-research";
import RenovationConcierge from "../renovation-concierge";
import HomeownerChat from "../homeowner-chat";
import PropertySearch from "../properties";
import ContractorComparison from "../contractor-comparison";
import AIExpenseTracker from "../expense-tracker";
import HomeownerTools from "./homeowner-tools";

const HomeownerLayout = () => {
  const search = useSearch();
  const [activePage, setActivePage] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Check for page parameter in URL on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(search);
    const pageParam = urlParams.get('page');
    if (pageParam) {
      setActivePage(pageParam);
    }
  }, [search]);

  // Select page according to sidebar click
  const renderPage = () => {
    switch (activePage) {
      case "Homeowner Tools":
        return <HomeownerTools onMenuClick={setActivePage} />;
      case "Dashboard":
        return <Dashboard />;
      case "Budget Planner":
        return <DashboardBudgetPlanner />;
        case "ROI Calculator":
          return <DashboardROICalculator />;
        case "Permit Research Tool":
          return <DashboardPermitResearch />;
        case "Renovation Concierge":
          return <DashboardRenovationConcierge />;
        case "Home Renovation Assistant":
          return <DashboardHomeRenovationAssistant />;
        case "Contractor Quote Comparison":
          return <DashboardContractorQuoteComparison />;
        case "Construction Lead Finder":
          return <DashboardConstructionLeadFinder />;
        case "AI Expense Tracker":
          return <DashboardAIExpenseTracker />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 max-w-full overflow-hidden">
      {/* Sidebar */}
      <SideBar 
        onMenuClick={setActivePage} 
        activePage={activePage} 
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        userType="homeowner"
      />

      {/* Right Section */}
      <div className={`flex flex-col flex-1 transition-all duration-300`}>
        {/* Fixed Header */}
        <div className="sticky top-0 z-40">
          <HeaderDashboard userType="homeowner" />
        </div>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto bg-white p-2 sm:p-4">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default HomeownerLayout;
