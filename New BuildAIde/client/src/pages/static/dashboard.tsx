import React, { useState } from "react";
import StatCard from "@/components/dashboard/statcard";
import PropertiesTab from "@/components/dashboard/propertiestab";
import ScheduleTab from "@/components/dashboard/schedulesab";
import ChatTrendsTab from "@/components/dashboard/chattrendstab";
import AlertsTab from "@/components/dashboard/alertstab";
import properties from "../../assets/svg/properties.svg";
import schdule from "../../assets/svg/schdule.svg";
import chatdash from "../../assets/svg/chatdash.svg";
import alerttab from "../../assets/svg/alerttab.svg";
import { homedash1, calenderdash1, chatdash1, alertdash1 } from "../../assets/svg";
const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("Properties");

  const renderTabContent = () => {
    switch (activeTab) {
      case "Properties":
        return <PropertiesTab />;
      case "Schedule":
        return <ScheduleTab />;
      case "Chat Trends":
        return <ChatTrendsTab />;
      case "Alerts":
        return <AlertsTab />;
      default:
        return <PropertiesTab />;
    }
  };

  const tabData = [
    { label: "Properties", icon: properties },
    { label: "Schedule", icon: schdule },
    { label: "Chat Trends", icon: chatdash },
    { label: "Alerts", icon: alerttab },
  ];

  return (
    <div className="min-h-screen px-2 sm:px-4">
      <div className="container py-4 sm:py-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col gap-1 rounded-lg border-[1.2px] border-white/80 bg-gradient-to-tl from-white to-[#DEE8FD] p-3 sm:p-4 mb-4 sm:mb-6">
          <h1 className="font-poppins font-bold text-lg sm:text-xl md:text-2xl leading-6 sm:leading-7 md:leading-8">
            Hello, John! 👋
          </h1>
          <p className="font-poppins font-normal text-xs sm:text-sm leading-5 sm:leading-6 text-gray-600">
            Your centralized intelligence hub - tracking patterns, opportunities,
            and optimizations across all your construction business
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <StatCard
            title="Property Analyses"
            value="04"
            change="+27%"
            changeDirection="up"
            changeColor="green"
          />
          <StatCard
            title="Schedule Insights"
            value="12"
            change="-12%"
            changeDirection="down"
            changeColor="red"
          />
          <StatCard
            title="AI Questions"
            value="156"
            change="+27%"
            changeDirection="up"
            changeColor="green"
          />
          <StatCard
            title="High Priority Alerts"
            value="02"
            change="+9%"
            changeDirection="up"
            changeColor="green"
          />
        </div>

        {/* Main Content */}
        <div className="space-y-4 sm:space-y-6">
          {/* Tabs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-left gap-2 sm:gap-4 overflow-x-auto">
            {tabData.map(({ label, icon: Icon }) => {
              const isActive = activeTab === label;
              
              // Choose the appropriate icon based on tab state
              let activeIcon;
              switch (label) {
                case "Properties":
                  activeIcon = isActive ? homedash1 : properties;
                  break;
                case "Schedule":
                  activeIcon = isActive ? calenderdash1 : schdule;
                  break;
                case "Chat Trends":
                  activeIcon = isActive ? chatdash1 : chatdash;
                  break;
                case "Alerts":
                  activeIcon = isActive ? alertdash1 : alerttab;
                  break;
                default:
                  activeIcon = Icon;
              }
              
              return (
                <button
                  key={label}
                  onClick={() => setActiveTab(label)}
                  className={`flex items-center pl-8 sm:pl-10 gap-2 w-full sm:w-[200px] lg:w-[230px] h-[44px] sm:h-[50px] rounded-[8px] sm:rounded-[10px] text-xs sm:text-sm font-medium font-poppins transition flex-shrink-0
                  ${
                    isActive
                      ? "bg-[#1D3679] text-white"
                      : "bg-[#F6F8FF] text-gray-700 hover:bg-gray-200"
                  }
                `}
                >
                  <img
                    src={activeIcon}
                    alt={label}
                    className={`w-3 h-3 sm:w-4 sm:h-4 transition ${
                      isActive ? "filter invert brightness-0" : ""
                    }`}
                  />
                  <span className="pt-[1px]">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="space-y-4 sm:space-y-6">
            {renderTabContent()}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 sm:mt-8 font-poppins text-[#AD6800] bg-[#FFEEC38C] flex items-center justify-center border border-[#FFD06180] h-[60px] sm:h-[68px] text-yellow-700 text-sm sm:text-base text-center p-2 sm:p-3 rounded-[12px] sm:rounded-[15px]">
          <p className="flex justify-center items-center text-center">
            AI Insights are in beta. Data is analyzed from your project
            interactions and may vary in accuracy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
