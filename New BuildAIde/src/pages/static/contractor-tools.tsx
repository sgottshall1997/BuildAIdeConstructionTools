import React from "react";
import {
  Check,
  Calendar,
  BarChart3,
  FileText,
  Calculator,
  Users,
  Search,
  DollarSign,
  Target,
  Wrench,
} from "lucide-react";
import { check_cons, materialprice, bags2, arrow_cons, makelikeapro } from "@/assets/svg";

const ContractorTools = ({ onMenuClick }: { onMenuClick: (page: string) => void }) => {
  const quickLinks = [
    {
      icon: check_cons,
      title: "Estimate Smarter",
      description: "Fast & reliable project estimates",
    },
    {
      icon: Calendar,
      title: "Schedule Confidently",
      description: "Visual timelines + crew assignments",
    },
    {
      icon: makelikeapro,
      title: "Manage Like a Pro",
      description: "Track leads, permits, budgets in one place",
    },
  ];

  const professionalTools = [
    {
      icon: Calculator,
      title: "Project Estimator",
      description:
        "Generate detailed project estimates with AI-powered cost analysis and material calculations",
      link: "Launch Tool →",
      menuText: "Project Estimator",
    },
    {
      icon: FileText,
      title: "Bid Generator",
      description:
        "Create professional bid proposals with AI-powered pricing and lead compliance features",
      link: "Launch Tool →",
      menuText: "Bid Generator",
    },
    {
      icon: Calendar,
      title: "Schedule Builder",
      description:
        "Plan and optimize project timelines with intelligent resource allocation and milestone tracking",
      link: "Launch Tool →",
      menuText: "Schedule Builder",
    },
    {
      icon: materialprice,
      title: "Material Price Center",
      description:
        "Track real-time material costs and supplier pricing with automated procurement suggestions",
      link: "Launch Tool →",
      menuText: "Material Price Center",
    },
    {
      icon: Wrench,
      title: "Construction AI Assistant",
      description:
        "Get instant answers to construction questions with AI-powered  construction advice and project guidance",
      link: "Launch Tool →",
      menuText: "Construction AI Assistant",
    },
    {
      icon: Users,
      title: "Subcontractor Tracker",
      description:
        "Manage subcontractor relationships, track performance, and optimize team coordination",
      link: "Launch Tool →",
      menuText: "Subcontractor Management",
    },
    {
      icon: Target,
      title: "Lead Finder",
      description:
        "Discover new project opportunities with AI-powered lead analysis and automated prospecting",
      link: "Launch Tool →",
      menuText: "Lead Finder",
      isNew: true,
    },
    {
      icon: DollarSign,
      title: "AI Expense Tracker",
      description:
        "Automatically categorize expenses  and track project costs with intelligent  cost analysis and budget monitoring",
      link: "Launch Tool →",
      menuText: "AI Expense Tracker",
      isNew: true,
    },
  ];

  const marketInsights = [
    {
      icon: "📦",
      title: "Permit Processing",
      mainValue: "10-14 days",
      details: ["Avg approval time", "Varies by county"],
      badge: "Peak season delays",
      link: "Get Detailed AI Opinion →",
    },
    {
      icon: "💰",
      title: "Material Delivery",
      mainValue: "6 days avg",
      details: ["Drywall lead time", "Standard delivery"],
      badge: "In stock locally",
      link: "Get Detailed AI Opinion →",
    },
    {
      icon: "💰",
      title: "Labor Market",
      mainValue: "Low supply",
      details: ["Masonry crews", "Book 2-3 weeks ahead"],
      badge: "Book 2-3 weeks ahead",
      link: "Get Detailed AI Opinion →",
    },
    {
      icon: "💰",
      title: "Equipment Rental",
      mainValue: "Good supply",
      details: ["Excavator availability", "Multiple options"],
      badge: "Same-day available",
      link: "Get Detailed AI Opinion →",
    },
  ];

  return (
    <div className="min-h-screen px-4">
      <div className="container py-8 max-w-full">
        {/* Header */}
        <div
          className="flex flex-col gap-1 p-4 mb-6"
          style={{
            background:
              "linear-gradient(275.08deg, #FFFFFF 13.4%, #DEE8FD 104.83%)",
            border: "1.2px solid #DEE8FD",
            borderRadius: "14px",
          }}
        >
          <h1
            className="font-poppins font-bold leading-8"
            style={{
              color: "#2A2A2A",
              fontSize: "24px",
            }}
          >
            Welcome to BuildAide Pro
          </h1>
          <p className="font-poppins font-normal text-sm leading-6 text-gray-600">
            Smart project management, scheduling, and quoting for construction
            professionals
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
          {quickLinks.map((link, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center py-7 rounded-[14px] border-[1px] border-[#DEE8FD80] bg-white p-4 h-[140px]"
              style={{
                boxShadow: "0px 4px 16px 0px #A9B8C826",
                border: "1px solid #DEE8FD80"
              }}
            >
              {/* Icon at top */}
              <div className="w-[35.38px] h-[35.38px] rounded-[9.58px] bg-[#DEE8FD80] flex items-center justify-center mb-4 flex-shrink-0 overflow-hidden">
                {typeof link.icon === "string" ? (
                  <img
                    src={link.icon}
                    alt={link.title}
                    style={{ width: "20px", height: "20px" }}
                    className="object-contain"
                  />
                ) : (
                  <link.icon
                    style={{ width: "20px", height: "20px" }}
                    className="text-[#1D3679] flex-shrink-0"
                  />
                )}
              </div>

              {/* Title in center */}
              <div className="font-poppins font-semibold text-lg leading-none mb-2 text-[#1D3679]">
                {link.title}
              </div>

              {/* Description below */}
              <div className="font-poppins font-normal text-[#696969] text-sm leading-[19.5px]">
                {link.description}
              </div>
            </div>
          ))}
        </div>

        {/* Professional Construction Tools */}
        <div className="mb-8">
          <h2
            className="font-poppins text-gray-900 mb-6"
            style={{
              fontWeight: 600,
              fontSize: "24px",
              lineHeight: "28px",
              letterSpacing: "0%",
              verticalAlign: "middle",
            }}
          >
            Professional Construction Tools
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {professionalTools.map((tool, index) => (
              <div
                key={index}
                className="rounded-[24px] bg-white p-6 relative"
                style={{
                  boxShadow: "0px 4px 16px 0px #A9B8C826",
                  border: "1px solid #DEE8FD80"
                }}
              >
                {/* NEW tag in top right corner */}
                {tool.isNew && (
                  <span
                    className="absolute top-6 right-5 text-gray-800 px-3 py-1 rounded-full font-poppins font-semibold"
                    style={{ backgroundColor: "#F6E001", fontSize: "10px" }}
                  >
                    NEW
                  </span>
                )}

                {/* Icon at top left */}
                <div className="w-[60px] h-[60px] rounded-[12px] bg-[#DBEAFE6B] flex items-center justify-center mb-4">
                  {typeof tool.icon === "string" ? (
                    <img
                      src={tool.icon}
                      alt={tool.title}
                      style={{ width: "30px", height: "30px" }}
                    />
                  ) : (
                    <tool.icon
                      style={{ width: "30px", height: "30px" }}
                      className="text-[#1D3679]"
                    />
                  )}
                </div>

                {/* Title */}
                <h3 className="font-poppins font-semibold text-xl leading-none mb-3 text-[#2A2A2A]">
                  {tool.title}
                </h3>

                {/* Description */}
                <p className="font-poppins text-sm text-[#696969] leading-relaxed mb-6">
                  {tool.description}
                </p>

                                 {/* Launch Tool link */}
                 <button
                   onClick={() => onMenuClick(tool.menuText)}
                   className="inline-flex items-center text-[#1D3679] hover:text-[#137DC5] transition-colors duration-200 font-medium text-sm underline cursor-pointer"
                 >
                   Launch Tool
                   <svg
                     className="w-4 h-4 ml-1"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                   >
                     <path
                       strokeLinecap="round"
                       strokeLinejoin="round"
                       strokeWidth={2}
                       d="M9 5l7 7-7 7"
                     />
                   </svg>
                 </button>
              </div>
            ))}
          </div>
        </div>

        {/* Pro Market Insights */}
        <div>
          <h2
            className="font-poppins text-gray-900 mb-6"
            style={{
              fontWeight: 600,
              fontSize: "24px",
              lineHeight: "28px",
              letterSpacing: "0%",
              verticalAlign: "middle",
            }}
          >
            Pro Market Insights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {marketInsights.map((insight, index) => (
              <div
                key={index}
                className="rounded-[14px] p-6 relative"
                style={{
                  boxShadow: "0px 4px 16px 0px #A9B8C826",
                  border: "1px solid #DEE8FD80",
                  backgroundColor:
                    index === 0
                      ? "#DBEAFE36"
                      : index === 1
                      ? "#CEFFE01A"
                      : index === 2
                      ? "#DE9A0008"
                      : index === 3
                      ? "#E8CFFF1A"
                      : "#FFFFFF",
                }}
              >
                {/* Icon in top right corner */}
                <div
                  className="absolute top-7 right-5 rounded-full flex items-center justify-center"
                  style={{
                    width: "58px",
                    height: "58px",
                    backgroundColor:
                      index === 1
                        ? "#00AC4F1A"
                        : index === 2
                        ? "#DE9A001A"
                        : index === 3
                        ? "#9333EA1A"
                        : "#DBEAFE",
                  }}
                >
                  {index === 1 ? (
                    <div
                      style={{
                        width: "30px",
                        height: "30px",
                        maskImage: `url(${bags2})`,
                        maskSize: "contain",
                        maskRepeat: "no-repeat",
                        maskPosition: "center",
                        backgroundColor: "#00AC4F",
                      }}
                    />
                  ) : index === 2 ? (
                    <div
                      style={{
                        width: "30px",
                        height: "30px",
                        maskImage: `url(${bags2})`,
                        maskSize: "contain",
                        maskRepeat: "no-repeat",
                        maskPosition: "center",
                        backgroundColor: "#DE9A00",
                      }}
                    />
                  ) : index === 3 ? (
                    <div
                      style={{
                        width: "30px",
                        height: "30px",
                        maskImage: `url(${bags2})`,
                        maskSize: "contain",
                        maskRepeat: "no-repeat",
                        maskPosition: "center",
                        backgroundColor: "#9333EA",
                      }}
                    />
                  ) : (
                    <img
                      src={bags2}
                      alt="Bags"
                      style={{ width: "30px", height: "30px" }}
                    />
                  )}
                </div>

                {/* Title */}
                <h3 className="font-poppins font-medium text-lg text-gray-900 mb-1 pr-16">
                  {insight.title}
                </h3>

                {/* First Detail - Label before main value */}
                <div className="font-poppins text-[12px] text-[#6B7280] mb-1">
                  {insight.details[0]}
                </div>

                {/* Main Value - Large Bold Text */}
                <div className="font-poppins font-semibold text-2xl text-gray-900 mb-1">
                  {insight.mainValue}
                </div>

                {/* Remaining Details */}
                <div className="space-y-1 mb-2">
                  {insight.details.slice(1).map((detail, detailIndex) => (
                    <div
                      key={detailIndex}
                      className="font-poppins text-[12px] text-[#9197B3]"
                    >
                      {detail}
                    </div>
                  ))}

                  {/* Badge */}
                  {insight.badge && (
                    <div
                      className="inline-block text-xs px-2 py-1 rounded-full font-poppins font-medium mt-1"
                      style={{
                        backgroundColor:
                          index === 1
                            ? "#16A34A1A"
                            : index === 2
                            ? "#F6B31D1A"
                            : index === 3
                            ? "#16A34A1A"
                            : "#F6B31D1A",
                        color:
                          index === 1
                            ? "#05682A"
                            : index === 2
                            ? "#A10003"
                            : index === 3
                            ? "#05682A"
                            : "#F6B31D",
                      }}
                    >
                      {insight.badge}
                    </div>
                  )}
                </div>

                {/* Get Detailed AI Opinion link */}
                <a
                  href="#"
                  className="inline-flex items-center transition-colors duration-200 font-medium text-sm underline"
                  style={{
                    color:
                      index === 0
                        ? "#1877F2"
                        : index === 1
                        ? "#00AC4F"
                        : index === 2
                        ? "#DE9A00"
                        : index === 3
                        ? "#9333EA"
                        : "#1D3679",
                  }}
                >
                  Get Detailed AI Opinion
                  <div
                    className="w-4 h-4 ml-1"
                    style={{
                      maskImage: `url(${arrow_cons})`,
                      maskSize: "contain",
                      maskRepeat: "no-repeat",
                      maskPosition: "center",
                      backgroundColor:
                        index === 0
                          ? "#1877F2"
                          : index === 1
                          ? "#00AC4F"
                          : index === 2
                          ? "#DE9A00"
                          : index === 3
                          ? "#9333EA"
                          : "#1D3679",
                    }}
                  />
                </a>

                {/* Updated time */}
                <div className="mt-2 text-xs text-[#9197B3]">
                  Updated 2 hours ago
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractorTools;
