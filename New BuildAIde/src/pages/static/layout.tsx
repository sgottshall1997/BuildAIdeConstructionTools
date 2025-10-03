// components/layer/LayoutDashboard.tsx
import React, { useState, useEffect } from "react";
import { useSearch } from "wouter";
import HeaderDashboard from "@/components/layer/header";
import SideBar from "@/components/layer/sidebar";

// Pages / Components
import Dashboard from "./dashboard";
import BidGenerator from "../bid-generator";
import Scheduler from "../scheduler";
import MaterialPriceCenter from "@/components/dashboard/material-price-center";
import Estimator from "../estimator-new";
import ContractorTools from "./contractor-tools";

import ConstructionTools from "@/components/dashboard/pages/constructiontool";
import SubcontractorManagement from "@/components/dashboard/pages/subcontractor_managment";
import LeadFinder from "@/components/dashboard/pages/leadfinder";
import AIExpenseTracker from "@/components/dashboard/pages/aiexpensetracker";


const LayoutDashboard = () => {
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
      case "Contractor Tools":
        return <ContractorTools onMenuClick={setActivePage} />;
      case "Dashboard":
        return <Dashboard />;
      case "Project Estimator":
        return <Estimator />;
      case "Bid Generator":
        return <BidGenerator />;
      case "Schedule Builder":
        return <Scheduler />;
      case "Material Price Center":
        return <MaterialPriceCenter />;
      case "Construction AI Assistant":
        return <ConstructionTools />;
      case "Subcontractor Management":
        return <SubcontractorManagement />;
      case "Lead Finder":
        return <LeadFinder />;
      case "AI Expense Tracker":
        return <AIExpenseTracker />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-pink-900 max-w-full overflow-hidden">
      {/* Sidebar */}
      <SideBar 
        onMenuClick={setActivePage} 
        activePage={activePage} 
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        userType="contractor"
      />

      {/* Right Section */}
      <div className={`flex flex-col flex-1 transition-all duration-300 ${isSidebarOpen ? 'md:ml-0' : 'md:ml-0'}`}>
        {/* Fixed Header */}
        <div className="sticky top-0 z-40">
          <HeaderDashboard userType="contractor" />
        </div>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto bg-white p-2 sm:p-4">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default LayoutDashboard;
