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
  Home,
  TrendingUp,
  Bot,
  Building,
  Clock,
} from "lucide-react";
import {
  check_cons,
  materialprice,
  bags2,
  arrow_cons,
  makelikeapro,
  materialpricetrends,
  progressiveclock,
} from "@/assets/svg";

const HomeownerTools = ({
  onMenuClick,
}: {
  onMenuClick: (page: string) => void;
}) => {
  const quickLinks = [
    {
      icon: check_cons,
      title: "Plan Smarter",
      description: "Explore project costs and timelines before you commit",
    },
    {
      icon: Calendar,
      title: "Budget Confidently",
      description: "Compare contractor quotes and set realistic budgets",
    },
    {
      icon: makelikeapro,
      title: "Manage Like a Pro",
      description: "Track permits, budgets, and timelines in one place",
    },
  ];

  const homeownerTools = [
    {
      icon: FileText,
      title: "Budget Planner",
      description:
        "Get accurate renovation cost estimates with AI-powered analysis, timeline planning, and local market data integration.",
      link: "/budget-planner",
      menuText: "Budget Planner",
    },
    {
      icon: Calculator,
      title: "ROI Calculator",
      description:
        "Comprehensive analysis of house flip profitability and rental property ROI with real market trends and cost projections.",
      link: "/investment-roi-tool",
      menuText: "ROI Calculator",
    },
    {
      icon: Calendar,
      title: "Permit Research Tool",
      description:
        "Research local permit requirements, fees, and approval timelines for your renovation project with comprehensive database access.",
      link: "/permit-research",
      menuText: "Permit Research Tool",
    },
    {
      icon: Building,
      title: "Renovation Concierge",
      description:
        "Step-by-step guided planning with personalized recommendations, tool suggestions, and expert advice tailored to your project.",
      link: "/renovation-concierge",
      menuText: "Renovation Concierge",
    },
    {
      icon: Bot,
      title: "Home Renovation Assistant",
      description:
        "Get instant answers to any renovation question with our AI-powered assistant. From permits to best practices, ask anything!",
      link: "/home-renovation-assistant",
      menuText: "Home Renovation Assistant",
    },
    {
      icon: Target,
      title: "Contractor Quote Comparison",
      description:
        "Upload or input multiple contractor quotes and get AI recommendations on which option offers the best value based on market pricing and project scope.",
      link: "/contractor-quote-comparison",
      menuText: "Contractor Quote Comparison",
    },
    {
      icon: Search,
      title: "Construction Lead Finder",
      description:
        "Discover renovation projects and assess bidding opportunities in your area with AI-powered property analysis and market insights.",
      link: "/construction-lead-finder",
      menuText: "Construction Lead Finder",
      isNew: true,
    },
    {
      icon: DollarSign,
      title: "AI Expense Tracker",
      description:
        "Monitor your renovation costs in real-time, compare against budgets, and get AI-powered tips for cost optimization and savings.",
      link: "/ai-expense-tracker",
      menuText: "AI Expense Tracker",
    },
  ];

  const marketInsights = [
    {
      icon: "🏠",
      title: "Home Values",
      mainValue: "+8.2%",
      details: ["Year-over-year growth", "Your area"],
      badge: "Above average",
      link: "Get Detailed AI Opinion →",
    },
    {
      icon: "💰",
      title: "Renovation ROI",
      mainValue: "72%",
      details: ["Kitchen remodels", "Average return"],
      badge: "High return",
      link: "Get Detailed AI Opinion →",
    },
    {
      icon: "📅",
      title: "Permit Processing",
      mainValue: "7-10 days",
      details: ["Residential permits", "Your city"],
      badge: "Fast track available",
      link: "Get Detailed AI Opinion →",
    },
    {
      icon: "🔨",
      title: "Contractor Availability",
      mainValue: "Good",
      details: ["Local contractors", "2-3 week lead time"],
      badge: "Book early",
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
            Welcome to BuildAide — Homeowner Edition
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
              className="flex flex-col items-center text-center py-7 rounded-[14px] bg-white p-4 h-[160px]"
              style={{
                boxShadow: "0px 4px 16px 0px #A9B8C826",
                border: "1px solid #DEE8FD80",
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

        {/* Your Renovation Toolkit */}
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
            Your Renovation Toolkit
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {homeownerTools.map((tool, index) => (
              <div
                key={index}
                className="rounded-[24px] bg-white p-6 relative"
                style={{
                  boxShadow: "0px 4px 16px 0px #A9B8C826",
                  border: "1px solid #DEE8FD80",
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

        {/* Bottom Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Material Price Trends */}
          <div
            className="bg-white rounded-[14px] p-6"
            style={{
              boxShadow: "0px 4px 16px 0px #A9B8C826",
              border: "1px solid #DEE8FD80",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <img
                src={materialpricetrends}
                alt="Material Price Trends"
                className="w-6 h-6"
              />
              <h3
                className="font-poppins text-gray-900"
                style={{
                  fontWeight: 600,
                  fontSize: "18px",
                  lineHeight: "22px",
                }}
              >
                Material Price Trends
              </h3>
            </div>
            <p className="font-poppins text-sm text-gray-600 mb-6">
              Stay informed about current market conditions
            </p>
            <div className="space-y-3">
              {[
                { material: "Lumber", change: "+3.2%", isPositive: false },
                { material: "Steel", change: "+3.2%", isPositive: false },
                { material: "Concrete", change: "-1.8%", isPositive: true },
                { material: "Electrical", change: "+3.2%", isPositive: false },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between bg-gray-50 rounded-lg p-3"
                >
                  <span className="font-poppins text-sm font-medium text-gray-800">
                    {item.material}
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-poppins text-sm font-medium ${
                        item.isPositive ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {item.change}
                    </span>
                    <div
                      className={`w-2 h-2 rounded-full ${
                        item.isPositive ? "bg-green-500" : "bg-red-500"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Your Progress */}
          <div
            className="bg-white rounded-[14px] p-6"
            style={{
              boxShadow: "0px 4px 16px 0px #A9B8C826",
              border: "1px solid #DEE8FD80",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 mb-0.5 text-[#1D3679]" />
              <h3
                className="font-poppins text-gray-900"
                style={{
                  fontWeight: 600,
                  fontSize: "18px",
                  lineHeight: "22px",
                }}
              >
                Your Progress
              </h3>
            </div>
            <p className="font-poppins text-sm text-gray-600 mb-6">
              Track your renovation planning journey
            </p>
            <div className="flex flex-col items-center justify-center py-8">
              <div className="flex items-center justify-center mb-4">
                <img
                  src={progressiveclock}
                  alt="Progress"
                  className="w-10 h-10"
                />
              </div>
              <p className="font-poppins text-sm text-gray-600 text-center mb-4">
                Start using our tools to track your renovation planning progress
              </p>
              <button 
                className="bg-[#1D3679] text-white px-6 rounded-lg font-poppins font-medium hover:bg-[#137DC5] transition-colors"
                style={{ height: "49px" }}
              >
                Begin Planning
              </button>
            </div>
          </div>
        </div>

        {/* Market Insights - Hidden for now to match design */}
        <div className="hidden">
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
            Market Insights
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
                      ? "#DCFCE736"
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
                        : "#DCFCE7",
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
                        ? "#16A34A"
                        : index === 1
                        ? "#00AC4F"
                        : index === 2
                        ? "#DE9A00"
                        : index === 3
                        ? "#9333EA"
                        : "#16A34A",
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
                          ? "#16A34A"
                          : index === 1
                          ? "#00AC4F"
                          : index === 2
                          ? "#DE9A00"
                          : index === 3
                          ? "#9333EA"
                          : "#16A34A",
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

export default HomeownerTools;


