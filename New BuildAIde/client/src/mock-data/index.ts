import { ChatInsight, DemoTool, FlipInsight, ScheduleInsight, TrendInsight, Upgrade } from "@/interfaces";
import {
    Calculator,
    FileCheck,
    Building,
    DollarSign,
    Bot,
    Users,
    Target,
    TrendingUp,
    Sparkles,
    Home,
    FileSearch,
    MessageSquare,
    Clock,
    FileText, Calendar, Tag, Wrench,
    PiggyBank,
    UserCog,
    CircleDollarSign,
} from "lucide-react";


export const predefinedPrompts = [
    {
        icon: "📄",
        text: "Add payment clause to contract",
        prompt: "Write a professional payment clause for construction contracts that protects the contractor while being fair to clients. Include progress payment schedule, terms, and late payment policies."
    },
    {
        icon: "⏳",
        text: "Client delay response template",
        prompt: "Create a professional email template to send to clients when project delays are caused by client decisions or approvals. Maintain professionalism while clearly communicating timeline impacts."
    },
    {
        icon: "📐",
        text: "Ideal profit margin for kitchen remodel?",
        prompt: "What's the ideal profit margin for kitchen remodeling projects? Consider material costs, labor complexity, project timeline, and market positioning for residential contractors."
    },
    {
        icon: "🛠",
        text: "Why is this estimate so high?",
        prompt: "Analyze why a construction estimate might be higher than expected. Consider factors like material costs, labor rates, timeline constraints, site conditions, and market conditions. Provide practical advice on how to communicate value to clients."
    },
    {
        icon: "💬",
        text: "Follow up with a client who hasn't replied to an estimate",
        prompt: "Write a professional follow-up email template for clients who haven't responded to a construction estimate. Strike a balance between being persistent and respectful, and include a call to action."
    },
    {
        icon: "🧑‍🔧",
        text: "What permits do I need for a basement renovation in Maryland?",
        prompt: "List the typical permits required for basement renovations in Maryland. Include building permits, electrical permits, plumbing permits, and any special considerations for basement conversions or finishing work."
    },
    {
        icon: "🔁",
        text: "Write a change order request for additional demo work",
        prompt: "Create a professional change order template for additional demolition work discovered during a project. Include cost justification, timeline impact, and clear language that protects the contractor while being fair to the client."
    },
    {
        icon: "📋",
        text: "Make a punch list for a bathroom remodel",
        prompt: "Generate a comprehensive punch list template for bathroom remodel projects. Include common items that need final touches, quality checks, and items clients typically notice during final walkthrough."
    }
];


export const mockFlipInsights: FlipInsight[] = [
    {
        id: '1',
        propertyAddress: '123 Oak Street, Chicago, IL',
        roiPercentage: 34.5,
        estimatedProfit: 85000,
        status: 'excellent',
        analyzedAt: '2024-01-27T10:30:00Z',
        keyPoints: ['Below market purchase price', 'Strong ARV potential', 'Minimal permit requirements']
    },
    {
        id: '2',
        propertyAddress: '456 Maple Avenue, Evanston, IL',
        roiPercentage: 12.3,
        estimatedProfit: 22000,
        status: 'caution',
        analyzedAt: '2024-01-26T15:45:00Z',
        keyPoints: ['Low margin deal', 'Extended holding costs', 'Competitive market']
    }
];

export const mockScheduleInsights: ScheduleInsight[] = [
    {
        id: '1',
        projectName: 'Kitchen Remodel - Lincoln Park',
        issueType: 'delay',
        description: 'Electrical inspection delayed due to permit backlog',
        impact: '3-day project delay, $450 additional holding costs',
        suggestion: 'Consider expedited permit service for future projects',
        detectedAt: '2024-01-27T09:15:00Z'
    },
    {
        id: '2',
        projectName: 'Bathroom Renovation - Wicker Park',
        issueType: 'optimization',
        description: 'AI detected scheduling conflict between plumbing and flooring',
        impact: 'Potential 2-day delay avoided',
        suggestion: 'Reschedule flooring installation after plumbing inspection',
        detectedAt: '2024-01-26T14:20:00Z'
    }
];

export const mockChatInsights: ChatInsight[] = [
    {
        id: '1',
        question: 'What permits do I need for kitchen renovation?',
        category: 'permits',
        frequency: 23,
        lastAsked: '2024-01-27T11:30:00Z'
    },
    {
        id: '2',
        question: 'Best ROI renovation projects under $15K?',
        category: 'flip',
        frequency: 18,
        lastAsked: '2024-01-27T10:15:00Z'
    },
    {
        id: '3',
        question: 'Current lumber pricing trends?',
        category: 'materials',
        frequency: 15,
        lastAsked: '2024-01-26T16:45:00Z'
    }
];

export const mockTrendInsights: TrendInsight[] = [
    {
        id: '1',
        type: 'pricing',
        title: 'Lumber Prices Rising',
        description: 'Lumber costs up 8% this month, affecting renovation budgets',
        severity: 'medium',
        trend: 'up',
        updatedAt: '2024-01-27T08:00:00Z'
    },
    {
        id: '2',
        type: 'permit',
        title: 'Electrical Permit Delays',
        description: 'Chicago electrical permits taking 15+ days vs normal 7-10 days',
        severity: 'high',
        trend: 'up',
        updatedAt: '2024-01-26T12:00:00Z'
    }
];


export const projectTypes = [
    // Interior Renovations
    { id: 'kitchen-basic', name: 'Kitchen Remodel (Basic)', baseRate: 120, timeline: 6, category: 'Interior Renovations' },
    { id: 'kitchen-midrange', name: 'Kitchen Remodel (Midrange)', baseRate: 150, timeline: 8, category: 'Interior Renovations' },
    { id: 'kitchen-luxury', name: 'Kitchen Remodel (Luxury)', baseRate: 250, timeline: 12, category: 'Interior Renovations' },
    { id: 'bathroom-half', name: 'Half Bathroom Remodel', baseRate: 180, timeline: 4, category: 'Interior Renovations' },
    { id: 'bathroom-full', name: 'Full Bathroom Remodel', baseRate: 200, timeline: 6, category: 'Interior Renovations' },
    { id: 'bathroom-ensuite', name: 'Ensuite Bathroom Remodel', baseRate: 220, timeline: 8, category: 'Interior Renovations' },
    { id: 'full-interior', name: 'Full Interior Renovation', baseRate: 95, timeline: 16, category: 'Interior Renovations' },
    { id: 'basement-finishing', name: 'Basement Finishing', baseRate: 75, timeline: 10, category: 'Interior Renovations' },
    { id: 'basement-apartment', name: 'Basement Apartment', baseRate: 85, timeline: 12, category: 'Interior Renovations' },
    { id: 'attic-conversion', name: 'Attic Conversion', baseRate: 90, timeline: 8, category: 'Interior Renovations' },
    { id: 'garage-conversion', name: 'Garage Conversion', baseRate: 65, timeline: 6, category: 'Interior Renovations' },
    { id: 'home-office', name: 'Home Office Build-Out', baseRate: 80, timeline: 4, category: 'Interior Renovations' },
    { id: 'closet-expansion', name: 'Closet Expansion / Walk-In', baseRate: 45, timeline: 3, category: 'Interior Renovations' },
    { id: 'flooring-hardwood', name: 'Hardwood Flooring', baseRate: 15, timeline: 2, category: 'Interior Renovations' },
    { id: 'flooring-tile', name: 'Tile Flooring', baseRate: 12, timeline: 2, category: 'Interior Renovations' },
    { id: 'flooring-carpet', name: 'Carpet Installation', baseRate: 8, timeline: 1, category: 'Interior Renovations' },
    { id: 'interior-painting', name: 'Interior Painting', baseRate: 3, timeline: 2, category: 'Interior Renovations' },
    { id: 'drywall-repair', name: 'Drywall / Wall Reconfiguration', baseRate: 8, timeline: 3, category: 'Interior Renovations' },

    // Additions & Structural
    { id: 'room-addition', name: 'Room Addition', baseRate: 180, timeline: 14, category: 'Additions & Structural' },
    { id: 'second-story', name: 'Second Story Addition', baseRate: 220, timeline: 20, category: 'Additions & Structural' },
    { id: 'sunroom', name: 'Sunroom / Enclosed Porch', baseRate: 150, timeline: 8, category: 'Additions & Structural' },
    { id: 'adu-construction', name: 'ADU / Guest House Construction', baseRate: 200, timeline: 16, category: 'Additions & Structural' },
    { id: 'wall-removal', name: 'Load-Bearing Wall Removal', baseRate: 125, timeline: 2, category: 'Additions & Structural' },
    { id: 'foundation-repair', name: 'Foundation Repair', baseRate: 85, timeline: 6, category: 'Additions & Structural' },
    { id: 'roof-replacement', name: 'Roof Replacement', baseRate: 12, timeline: 3, category: 'Additions & Structural' },

    // Outdoor & Exterior Projects
    { id: 'deck-build', name: 'Deck / Patio Build', baseRate: 35, timeline: 4, category: 'Outdoor & Exterior' },
    { id: 'fence-installation', name: 'Fence Installation', baseRate: 25, timeline: 2, category: 'Outdoor & Exterior' },
    { id: 'exterior-painting', name: 'Exterior Painting / Siding', baseRate: 4, timeline: 3, category: 'Outdoor & Exterior' },
    { id: 'landscaping', name: 'Landscaping Overhaul', baseRate: 15, timeline: 4, category: 'Outdoor & Exterior' },
    { id: 'driveway', name: 'Driveway / Walkway Resurfacing', baseRate: 8, timeline: 2, category: 'Outdoor & Exterior' },
    { id: 'garage-build', name: 'Garage Build', baseRate: 45, timeline: 8, category: 'Outdoor & Exterior' },
    { id: 'outdoor-kitchen', name: 'Outdoor Kitchen / Firepit', baseRate: 95, timeline: 6, category: 'Outdoor & Exterior' },
    { id: 'pool-installation', name: 'Pool / Hot Tub Installation', baseRate: 165, timeline: 12, category: 'Outdoor & Exterior' },

    // Energy Efficiency & Systems
    { id: 'hvac-replacement', name: 'HVAC System Replacement', baseRate: 25, timeline: 3, category: 'Energy & Systems' },
    { id: 'window-replacement', name: 'Window / Door Replacement', baseRate: 18, timeline: 4, category: 'Energy & Systems' },
    { id: 'solar-installation', name: 'Solar Panel Installation', baseRate: 8, timeline: 2, category: 'Energy & Systems' },
    { id: 'insulation-upgrade', name: 'Insulation Upgrade', baseRate: 5, timeline: 2, category: 'Energy & Systems' },
    { id: 'electrical-upgrade', name: 'Electrical Panel / Rewiring', baseRate: 12, timeline: 4, category: 'Energy & Systems' },
    { id: 'plumbing-upgrade', name: 'Plumbing Upgrade', baseRate: 15, timeline: 6, category: 'Energy & Systems' },
    { id: 'smart-home', name: 'Smart Home System Installation', baseRate: 8, timeline: 3, category: 'Energy & Systems' }
];

export const materialQualities = [
    { id: 'basic', name: 'Basic / Budget-Friendly', multiplier: 0.8, description: 'Good quality, cost-effective choices' },
    { id: 'standard', name: 'Standard / Mid-Range', multiplier: 1.0, description: 'Quality materials, balanced approach' },
    { id: 'premium', name: 'Premium / High-End', multiplier: 1.4, description: 'Top-tier materials and finishes' },
    { id: 'luxury', name: 'Luxury / Custom', multiplier: 1.8, description: 'Custom work and luxury materials' }
];

export const availableUpgrades: Upgrade[] = [
    { id: 'smart-home', name: 'Smart Home Integration', cost: 3500, description: 'Smart lighting, thermostats, and security', category: 'Technology' },
    { id: 'energy-efficient', name: 'Energy Efficiency Package', cost: 5000, description: 'High-efficiency appliances and insulation', category: 'Efficiency' },
    { id: 'premium-fixtures', name: 'Premium Fixtures Upgrade', cost: 2800, description: 'High-end plumbing and electrical fixtures', category: 'Fixtures' },
    { id: 'custom-storage', name: 'Custom Storage Solutions', cost: 4200, description: 'Built-in storage and organization systems', category: 'Storage' },
    { id: 'extended-warranty', name: 'Extended Warranty Package', cost: 1200, description: '5-year extended warranty on materials and labor', category: 'Protection' }
];


export const professionalTools = [
    {
        href: "/estimator",
        icon: Calculator,
        class: "w-6 h-6 text-blue-600 dark:text-blue-400 mr-3",
        title: "🧮 Project Estimator",
        description:
            "Generate detailed project estimates with AI-powered cost analysis and comprehensive breakdowns.",
    },
    {
        href: "/bid-generator",
        icon: FileCheck,
        class: "w-6 h-6 text-green-600 dark:text-green-400",
        title: "📝 Bid Generator",
        description:
            "Create professional bid proposals with AI-powered writing and legal compliance features.",
    },
    {
        href: "/scheduler",
        icon: Building,
        class: "w-6 h-6 text-purple-600 dark:text-purple-400",
        title: "📅 Schedule Builder",
        description:
            "Plan and optimize project timelines with intelligent scheduling and resource management.",
    },
    {
        href: "/material-prices",
        icon: DollarSign,
        class: "w-6 h-6 text-orange-600 dark:text-orange-400",
        title: "📦 Material Price Center",
        description:
            "Track material costs with real-time pricing data and AI-powered cost optimization suggestions.",
    },
    {
        href: "/ai-assistant",
        icon: Bot,
        class: "w-6 h-6 text-blue-600 dark:text-blue-400",
        title: "🤖 Construction AI Assistant",
        description:
            "Get instant expert guidance at a fraction of the cost with AI-powered construction advice and project insights.",
    },
    {
        href: "/subcontractor-tracker",
        icon: Users,
        class: "w-6 h-6 text-indigo-600 dark:text-indigo-400",
        title: "🔍 Subcontractor Tracker",
        description:
            "Manage subcontractors with AI-powered matching by location, trade, and performance history.",
    },
    {
        href: "/lead-finder",
        icon: Target,
        class: "w-6 h-6 text-red-600 dark:text-red-400",
        title: "📬 Lead Finder",
        description:
            "Discover profitable project leads with AI analysis of investment potential and market opportunities.",
    },
    {
        href: "/expense-tracker",
        icon: DollarSign,
        class: "w-6 h-6 text-green-600 dark:text-green-400",
        title: "💰 AI Expense Tracker",
        description:
            "Track project expenses in real-time with intelligent cost analysis and budget monitoring for both pros and homeowners.",
        badgeText: "NEW",
    },
];

export const homeownerTools = [
    {
        href: "/budget-planner",
        icon: Calculator,
        class: "w-6 h-6 text-emerald-600 dark:text-emerald-400",
        title: "🧮 Budget Planner",
        description:
            "Plan your renovation costs with smart budget breakdowns and AI-powered recommendations.",
    },
    {
        href: "/investment-roi-tool",
        icon: TrendingUp,
        class: "w-6 h-6 text-green-600 dark:text-green-400",
        title: "📈 ROI Calculator",
        description:
            "Calculate investment returns and profit margins with comprehensive ROI analysis and market insights.",
    },
    {
        href: "/permit-research",
        icon: FileCheck,
        class: "w-6 h-6 text-purple-600 dark:text-purple-400",
        title: "🗺️ Permit Research Tool",
        description:
            "Research permit requirements for your project with AI-powered location and project type analysis.",
    },
    {
        href: "/renovation-concierge",
        icon: Sparkles,
        class: "w-6 h-6 text-pink-600 dark:text-pink-400",
        title: "🧞 Renovation Concierge",
        description:
            "Get comprehensive project planning with AI-generated timelines, budgets, and step-by-step guidance.",
    },
    {
        href: "/homeowner-chat",
        icon: Bot,
        class: "w-6 h-6 text-blue-600 dark:text-blue-400",
        title: "💬 Home Renovation Assistant",
        description:
            "Ask questions about renovation projects and get expert AI advice in real-time conversations.",
    },
    {
        href: "/properties",
        icon: Home,
        class: "w-6 h-6 text-indigo-600 dark:text-indigo-400",
        title: "🏘️ Property Search and Flip Analyzer",
        description:
            "Analyze investment properties with AI-powered market insights and renovation opportunity assessments.",
    },
    {
        href: "/contractor-comparison",
        icon: Users,
        class: "w-6 h-6 text-orange-600 dark:text-orange-400",
        title: "🧾 Contractor Quote Comparison",
        description:
            "Compare contractor quotes with AI analysis to identify the best value and potential red flags.",
    },
    {
        href: "/expense-tracker",
        icon: DollarSign,
        class: "w-6 h-6 text-green-600 dark:text-green-400",
        title: "💰 AI Expense Tracker",
        description:
            "Track renovation expenses in real-time with intelligent cost analysis and budget monitoring.",
        badgeText: "NEW",
    },
];


// data/feature-cards.ts
export const featureCards = [
    {
        title: "Smart Estimating",
        description: "AI-powered cost calculations with real market data. No more guessing on bids.",
        Icon: Calculator,
        className: "w-6 h-6 text-blue-600 dark:text-blue-400",
        iconBg: "bg-blue-100 dark:bg-blue-900",
        hoverBorderColor: "hover:border-blue-300",
    },
    {
        title: "ROI Analysis",
        description: "Instant profit projections and market insights for every project decision.",
        Icon: TrendingUp,
        className: "w-6 h-6 text-green-600 dark:text-green-400",
        iconBg: "bg-green-100 dark:bg-green-900",
        hoverBorderColor: "hover:border-green-300",
    },
    {
        title: "Permit Planning",
        description: "Automated permit research and requirements for any location.",
        Icon: FileCheck,
        className: "w-6 h-6 text-purple-600 dark:text-purple-400",
        iconBg: "bg-purple-100 dark:bg-purple-900",
        hoverBorderColor: "hover:border-purple-300",
    },
    {
        title: "AI Assistant",
        description: "Expert construction advice and insights, available 24/7.",
        Icon: Bot,
        className: "w-6 h-6 text-orange-600 dark:text-orange-400",
        iconBg: "bg-orange-100 dark:bg-orange-900",
        hoverBorderColor: "hover:border-orange-300",
    },
];


export const professionalToolsData = [
    {
        id: "smart-project-manager",
        title: "Smart Project Manager",
        subtitle: "Complete Project Control",
        description: "Manage projects, schedules, and teams with AI-powered insights and automated tracking",
        icon: Building,
        href: "/project-manager",
        emoji: "🏗️",
        tagline: "Manage projects like a pro",
        features: ["Project tracking", "Team coordination", "Progress insights"],
        estimatedTime: "2-3 minutes",
        isPro: true
    },
    {
        id: "budget-planner",
        title: "Budget Planner",
        subtitle: "Smart Cost Management",
        description: "Advanced cost estimation and budget forecasting with material price tracking",
        icon: Calculator,
        href: "/budget-planner",
        emoji: "💰",
        tagline: "Estimate smarter, profit more",
        features: ["Cost estimation", "Budget forecasting", "Price tracking"],
        estimatedTime: "3-5 minutes"
    },
    {
        id: "investment-roi-tool",
        title: "Investment ROI Tool",
        subtitle: "Property Investment Analysis",
        description: "Comprehensive flip and rental ROI analysis with market data integration",
        icon: TrendingUp,
        href: "/investment-roi-tool",
        emoji: "📈",
        tagline: "Maximize investment returns",
        features: ["Flip analysis", "Rental ROI", "Market insights"],
        estimatedTime: "4-6 minutes"
    },
    {
        id: "ai-assistant",
        title: "AI Construction Assistant",
        subtitle: "Expert Guidance 24/7",
        description: "Get professional advice from Spencer, your AI construction consultant with industry expertise",
        icon: Bot,
        href: "/ai-assistant",
        emoji: "🤖",
        tagline: "Your smart construction advisor",
        features: ["Expert advice", "Code compliance", "Best practices"],
        estimatedTime: "1-2 minutes"
    }
];

export const proTools = [
    {
        id: 'estimator',
        title: 'Project Estimator',
        subtitle: 'Generate accurate project estimates with AI-powered cost analysis and regional pricing insights',
        description: 'Input project details and receive comprehensive cost breakdowns with AI-driven insights and regional pricing data.',
        href: '/estimator',
        emoji: '🏗',
        tagline: 'AI Insight: Reduces estimate variance by 73%',
        features: ['Cost Breakdown', 'AI Analysis', 'Regional Data'],
        isPro: true,
        estimatedTime: '5-8 minutes'
    },
    {
        id: 'bid-generator',
        title: 'Bid Generator',
        subtitle: 'Create professional bid proposals with AI-polished language for higher win rates',
        description: 'Quickly build proposals for clients and get AI-polished language for professional delivery and higher win rates.',
        href: '/bid-generator',
        emoji: '📝',
        tagline: 'AI Insight: Increases win rate by 31%',
        features: ['AI Polish', 'Templates', 'PDF Export'],
        isPro: true,
        estimatedTime: '10-15 minutes'
    },
    {
        id: 'scheduler',
        title: 'Schedule Builder',
        subtitle: 'Plan project timelines with resource allocation and milestone tracking for optimal flow',
        description: 'Plan project timelines with resource allocation, milestone tracking, and conflict detection for optimal project flow.',
        href: '/scheduler',
        emoji: '📅',
        tagline: 'AI Insight: Reduces project delays by 42%',
        features: ['Timeline Planning', 'Resources', 'Milestones'],
        isPro: true,
        estimatedTime: '15-20 minutes'
    },
    {
        id: 'material-prices',
        title: 'Material Price Center',
        subtitle: 'Track material costs and price trends with real-time market data and automated alerts',
        description: 'Access current material pricing with AI-powered trend analysis and cost-saving recommendations.',
        href: '/material-prices',
        emoji: '📦',
        tagline: 'AI Insight: Saves average 12% on material costs',
        features: ['Live Pricing', 'Trend Analysis', 'AI Suggestions'],
        isPro: true,
        estimatedTime: '3-5 minutes'
    },
    {
        id: 'ai-assistant',
        title: 'Construction AI Assistant',
        subtitle: 'Get instant answers to construction questions and industry best practices from AI',
        description: 'Get instant answers to construction questions, code requirements, and industry best practices from AI.',
        href: '/ai-assistant',
        emoji: '💬',
        tagline: 'AI Insight: Resolves 89% of queries instantly',
        features: ['Expert Guidance', 'Code Help', 'Best Practices'],
        isPro: true,
        estimatedTime: 'Instant responses'
    },
    {
        id: 'subcontractors',
        title: 'Subcontractor Tracker',
        subtitle: 'Track subcontractor performance and get AI recommendations for project matching',
        description: 'Track subcontractor performance, manage contacts, and get AI recommendations for project matching.',
        href: '/subcontractors',
        emoji: '🔍',
        tagline: 'AI Insight: Improves project completion by 28%',
        features: ['Contact Management', 'AI Matching', 'Performance Tracking'],
        isPro: true,
        estimatedTime: '5-10 minutes'
    },
    {
        id: 'lead-finder',
        title: 'Lead Finder',
        subtitle: 'Find potential projects and clients using AI-powered market analysis and lead generation',
        description: 'Find potential projects and clients in your area using AI-powered market analysis and lead generation.',
        href: '/lead-finder',
        emoji: '🎯',
        tagline: 'AI Insight: Generates 40% more qualified leads',
        features: ['Market Analysis', 'Lead Generation', 'Opportunity Tracking'],
        isPro: true,
        estimatedTime: '3-5 minutes'
    },
    {
        id: 'expense-tracker',
        title: 'AI Expense Tracker',
        subtitle: 'Track project expenses in real-time with intelligent cost analysis and budget monitoring',
        description: 'Monitor project costs, compare against budgets, and get AI-powered recommendations for cost optimization.',
        href: '/expense-tracker',
        emoji: '💰',
        tagline: 'AI Insight: Reduces cost overruns by 45%',
        features: ['Real-time Tracking', 'Budget Variance', 'Cost Optimization'],
        isPro: true,
        estimatedTime: '2-3 minutes',
        isNew: true
    }
];

export const tools = [
    {
        id: 'budget-planner',
        title: 'Budget Planner',
        subtitle: 'Plan your renovation budget with AI-powered cost forecasts',
        description: 'Get accurate renovation cost estimates with AI-powered analysis, timeline planning, and local market data integration.',
        href: '/budget-planner',
        icon: Calculator,
        emoji: '🧮',
        tagline: 'Plan smarter with AI insights',
        features: ['AI Cost Forecasting', 'Timeline & Labor Estimation', 'Budget Range Breakdown', 'Room-by-Room Inputs', 'Instant Updates'],
        estimatedTime: '2-3 minutes'
    },
    {
        id: 'investment-roi',
        title: 'ROI Calculator',
        subtitle: 'Analyze flip and rental property returns with market data',
        description: 'Comprehensive analysis of house flip profitability and rental property ROI with real market trends and cost projections.',
        href: '/investment-roi-tool',
        icon: TrendingUp,
        emoji: '📈',
        tagline: 'Maximize your investment returns',
        features: ['Flip Profit Calculator', 'Rental Cash Flow Analysis', 'Market Trend Data', 'ROI Comparisons', 'Risk Assessment'],
        estimatedTime: '4-6 minutes'
    },
    {
        id: 'permit-research',
        title: 'Permit Research Tool',
        subtitle: 'Find required permits and approval processes for your area',
        description: 'Research local permit requirements, fees, and approval timelines for your renovation project with comprehensive database access.',
        href: '/permit-research',
        icon: FileSearch,
        emoji: '🗺',
        tagline: 'Navigate permits with confidence',
        features: ['Local Permit Database', 'Fee Calculator', 'Timeline Estimates', 'Application Guidance', 'Code Requirements'],
        estimatedTime: '3-4 minutes'
    },
    {
        id: 'renovation-concierge',
        title: 'Renovation Concierge',
        subtitle: 'Guided planning assistant with personalized recommendations',
        description: 'Step-by-step guided planning with personalized recommendations, tool suggestions, and expert advice tailored to your project.',
        href: '/renovation-concierge',
        icon: Target,
        emoji: '🧞',
        tagline: 'Your guided renovation planner',
        features: ['Guided Planning', 'Personalized Recommendations', 'Tool Suggestions', 'Expert Advice', 'Step-by-Step Process'],
        estimatedTime: '3-5 minutes'
    },
    {
        id: 'homeowner-chat',
        title: 'Home Renovation Assistant',
        subtitle: 'AI-powered Q&A for all your renovation questions',
        description: 'Get instant answers to any renovation question with our GPT-powered assistant. From permits to best practices, ask anything!',
        href: '/homeowner-chat',
        icon: MessageSquare,
        emoji: '💬',
        tagline: 'Ask anything about renovation',
        features: ['Instant AI Responses', 'Permit Questions', 'Best Practices', 'Cost Guidance', 'Timeline Advice'],
        estimatedTime: '1-2 minutes'
    },
    {
        id: 'properties',
        title: 'Construction Lead Finder',
        subtitle: 'Discover and analyze properties for renovation and flipping',
        description: 'Find properties with flip potential using AI-powered analysis. Get instant insights on investment viability and renovation opportunities.',
        href: '/properties',
        icon: Building,
        emoji: '🏠',
        tagline: 'Discover your next investment',
        features: ['Property Search', 'AI Flip Analysis', 'Market Insights', 'ROI Predictions', 'Investment Scoring'],
        estimatedTime: '3-5 minutes'
    },
    {
        id: 'compare-contractors',
        title: 'Contractor Quote Comparison',
        subtitle: 'Compare multiple contractor quotes with AI-powered analysis',
        description: 'Upload or input multiple contractor quotes and get AI recommendations on which option offers the best value based on market pricing and project scope.',
        href: '/compare-contractors',
        icon: Users,
        emoji: '🧾',
        tagline: 'Choose contractors with confidence',
        features: ['Multi-Quote Analysis', 'Red Flag Detection', 'Market Price Comparison', 'AI Recommendations', 'Value Assessment'],
        estimatedTime: '3-4 minutes'
    },
    {
        id: 'expense-tracker',
        title: 'AI Expense Tracker',
        subtitle: 'Track renovation expenses with smart budget monitoring',
        description: 'Monitor your renovation costs in real-time, compare against budgets, and get AI-powered tips for cost optimization and savings.',
        href: '/expense-tracker',
        icon: DollarSign,
        emoji: '💰',
        tagline: 'Stay on budget with AI insights',
        features: ['Real-time Tracking', 'Budget Comparison', 'Cost Analysis', 'Savings Tips', 'Expense Reports'],
        estimatedTime: '2-3 minutes',
        isNew: true
    }
];

export const marketTrends = [
    { material: 'Lumber', change: '+3.2%', trend: 'up' as const },
    { material: 'Steel', change: '-1.8%', trend: 'down' as const },
    { material: 'Concrete', change: '+0.5%', trend: 'up' as const },
    { material: 'Electrical', change: '+2.1%', trend: 'up' as const }
];


export const categories = [
    { id: "all", name: "All Materials" },
    { id: "framing", name: "Framing & Structure" },
    { id: "concrete", name: "Concrete & Masonry" },
    { id: "drywall", name: "Drywall & Insulation" },
    { id: "roofing", name: "Roofing" },
    { id: "plumbing", name: "Plumbing" },
    { id: "electrical", name: "Electrical" },
    { id: "finishes", name: "Finishes & Interior" },
    { id: "windows", name: "Windows & Doors" },
    { id: "exterior", name: "Exterior" },
    { id: "misc", name: "Miscellaneous" },

    { id: "hvac", name: "HVAC & Ventilation" },
    { id: "flooring", name: "Flooring & Tiles" },
    { id: "paint", name: "Paint & Coatings" },
    { id: "hardware", name: "Hardware & Fasteners" },
    { id: "landscape", name: "Landscape & Sitework" }
];


export const mockClientProjects = [
    {
        id: '1',
        clientName: 'Johnson Family',
        projectName: 'Master Bathroom Renovation',
        address: '123 Elm Street, Chicago, IL',
        status: 'In Progress',
        startDate: '2025-05-15',
        estimatedCompletion: '2025-06-30',
        budget: 35000,
        spent: 18500,
        phase: 'Plumbing Installation',
        progress: 55
    },
    {
        id: '2',
        clientName: 'Davis Corporation',
        projectName: 'Office Building Renovation',
        address: '456 Business Blvd, Evanston, IL',
        status: 'Planning',
        startDate: '2025-06-01',
        estimatedCompletion: '2025-08-15',
        budget: 125000,
        spent: 5000,
        phase: 'Permit Approval',
        progress: 15
    },
    {
        id: '3',
        clientName: 'Smith Residence',
        projectName: 'Kitchen & Living Room Remodel',
        address: '789 Oak Avenue, Naperville, IL',
        status: 'Completed',
        startDate: '2025-03-01',
        estimatedCompletion: '2025-04-20',
        budget: 65000,
        spent: 62500,
        phase: 'Final Inspection',
        progress: 100
    }
];


export const demoTools: DemoTool[] = [
    // Homeowner Tools
    {
        id: 'budget-estimator',
        title: 'Renovation Cost Estimator',
        description: 'Get instant cost estimates for your home improvement projects',
        icon: Calculator,
        sampleInput: {
            projectType: 'Kitchen Remodel',
            squareFootage: '350',
            finishLevel: 'Mid-Range',
            timeline: '8-10 weeks',
            location: 'Bethesda, MD',
            specificDetails: 'New cabinets, granite countertops, stainless appliances'
        },
        sampleOutput: {
            lowEnd: 52000,
            highEnd: 78000,
            perSqFt: 220,
            explanation: 'Your kitchen remodel with mid-range finishes is estimated between $52,000 and $78,000.',
            keyFactors: [
                'Cabinet replacement accounts for 35-40% of total cost',
                'Granite countertops add $3,000-5,000 to project',
                'Electrical updates may require permits',
                'Timeline allows for better contractor scheduling'
            ]
        },
        path: '/budget-planner?demo=true&preset=kitchen',
        highlight: 'Most popular homeowner tool',
        category: 'homeowner'
    },
    {
        id: 'renovation-planner',
        title: 'Smart Project Timeline',
        description: 'AI-powered project scheduling with realistic timelines',
        icon: Clock,
        sampleInput: {
            projectType: 'Bathroom Renovation',
            squareFootage: '120',
            complexity: 'Medium',
            startDate: '2024-03-15',
            constraints: 'Only one bathroom in house'
        },
        sampleOutput: {
            totalDuration: '6-8 weeks',
            phases: [
                { name: 'Planning & Permits', duration: '1-2 weeks', dependencies: [] },
                { name: 'Demolition', duration: '3-5 days', dependencies: ['Planning'] },
                { name: 'Plumbing & Electrical', duration: '1 week', dependencies: ['Demolition'] },
                { name: 'Installation', duration: '2-3 weeks', dependencies: ['Plumbing'] }
            ],
            criticalPath: 'Plumbing inspection must pass before tile work begins'
        },
        path: '/investment-roi-tool?demo=true&preset=bathroom',
        highlight: 'Prevents costly delays',
        category: 'homeowner'
    },
    {
        id: 'ai-advisor',
        title: 'Spencer The Builder AI',
        description: 'Chat with our AI construction expert for personalized advice',
        icon: Sparkles,
        sampleInput: {
            question: 'Should I renovate my kitchen before selling my house?',
            houseValue: '$450,000',
            location: 'Suburban Maryland',
            timeframe: 'Selling within 6 months'
        },
        sampleOutput: {
            recommendation: 'Moderate kitchen refresh recommended',
            reasoning: 'A $15,000-20,000 kitchen refresh could add $25,000-30,000 to your home value in your market. Focus on paint, hardware, and countertops rather than full renovation.',
            actionItems: [
                'Get quotes for countertop replacement',
                'Consider cabinet refacing vs replacement',
                'Update lighting fixtures for modern appeal',
                'Fresh paint in neutral colors'
            ]
        },
        path: '/ai-assistant?demo=true&preset=selling',
        highlight: 'Expert guidance 24/7',
        category: 'homeowner'
    },

    // Professional Tools
    {
        id: 'professional-estimator',
        title: 'Advanced Bid Calculator',
        description: 'Comprehensive project estimation with material pricing',
        icon: Calculator,
        sampleInput: {
            projectType: 'Commercial Office Renovation',
            squareFootage: '2500',
            floors: '2',
            complexity: 'High',
            clientBudget: '$125,000',
            timeline: '12 weeks',
            laborCrew: '6 workers'
        },
        sampleOutput: {
            totalEstimate: 118500,
            breakdown: {
                materials: 45000,
                labor: 52000,
                permits: 8500,
                equipment: 7500,
                overhead: 5500
            },
            profitMargin: '18%',
            competitiveAnalysis: 'Your bid is 7% below market average, providing competitive advantage'
        },
        path: '/budget-planner?demo=true&preset=commercial',
        highlight: 'Win more profitable bids',
        category: 'professional'
    },
    {
        id: 'material-tracker',
        title: 'Material Price Intelligence',
        description: 'Real-time material costs and market trends',
        icon: TrendingUp,
        sampleInput: {
            materials: ['Lumber', 'Steel', 'Concrete', 'Copper'],
            projectLocation: 'Washington DC Metro',
            projectSize: 'Large',
            timeline: 'Q2 2024'
        },
        sampleOutput: {
            currentPrices: {
                lumber: '$485/1000 board feet (-8% from last month)',
                steel: '$720/ton (+3% from last month)',
                concrete: '$125/cubic yard (stable)',
                copper: '$8.50/lb (+12% from last month)'
            },
            forecast: 'Lumber prices expected to stabilize, copper continues upward trend',
            recommendations: 'Lock in lumber pricing now, consider copper alternatives'
        },
        path: '/material-tracker?demo=true&preset=commercial',
        highlight: 'Save 10-15% on materials',
        category: 'professional'
    },
    {
        id: 'project-manager',
        title: 'Multi-Project Dashboard',
        description: 'Manage multiple jobs with AI-powered insights',
        icon: Building,
        sampleInput: {
            activeProjects: 5,
            totalValue: '$850,000',
            teamSize: 15,
            avgProjectDuration: '8 weeks'
        },
        sampleOutput: {
            efficiency: '94% on-time completion',
            profitability: '22% average margin',
            riskAlerts: [
                'Project #3 behind schedule - weather delays',
                'Material shortage risk for Project #5'
            ],
            opportunities: 'Crew availability for new project starting April 1st'
        },
        path: '/project-dashboard?demo=true&preset=multi',
        highlight: 'Manage 3x more projects',
        category: 'professional'
    }
];


export const professionalTool = [
    {
        icon: Calculator,
        title: "Project Estimator",
        menuText: "Project Estimator",
        description: "Generate detailed project estimates with AI-powered cost analysis and material calculations"
    },
    {
        icon: FileText,
        title: "Bid Generator",
        menuText: "Bid Generator",
        description: "Create professional bid proposals with AI-powered pricing and lead compliance features"
    },
    {
        icon: Calendar,
        title: "Schedule Builder",
        menuText: "Schedule Builder",
        description: "Plan and optimize project timelines with intelligent resource allocation and milestone tracking"
    },
    {
        icon: Calculator,
        title: "Material Price Center",
        menuText: "Material Price Center",
        description: "Track real-time material costs and supplier pricing with automated procurement suggestions"
    },
    {
        icon: Wrench,
        title: "Construction AI Assistant",
        menuText: "Construction AI Assistant",
        description: "Get instant answers to construction questions with AI-powered construction advice and project guidance"
    },
    {
        icon: Users,
        title: "Subcontractor Tracker",
        menuText: "Subcontractor Management",
        description: "Manage subcontractor relationships, track performance, and optimize team coordination"
    },
    {
        icon: Target,
        title: "Lead Finder",
        menuText: "Lead Finder",
        description: "Discover new project opportunities with AI-powered lead analysis and automated prospecting",
        isNew: true
    },
    {
        icon: DollarSign,
        title: "AI Expense Tracker",
        menuText: "AI Expense Tracker",
        description: "Automate expense categorization and track project costs with intelligent cost analysis and budget monitoring",
        isNew: true
    }
]

export const homeownerTool = [
    {
        icon: Calculator,
        title: "Budget Planner",
        description: "Get accurate renovation cost estimates with AI-powered analysis, timeline planning, and local market data integration.",
        menuText: "Budget Planner"
    },
    {
        icon: TrendingUp,
        title: "ROI Calculator",
        description: "Comprehensive analysis of house flip profitability and rental property ROI with real market trends and cost projections.",
        menuText: "ROI Calculator"
    },
    {
        icon: FileSearch,
        title: "Permit Research Tool",
        description: "Research local permit requirements, fees, and approval timelines for your renovation project with comprehensive database access.",
        menuText: "Permit Research Tool"
    },
    {
        icon: UserCog,
        title: "Renovation Concierge",
        description: "Step-by-step guided planning with personalized recommendations, tool suggestions, and expert advice tailored to your project.",
        menuText: "Renovation Concierge"
    },
    {
        icon: MessageSquare,
        title: "Home Renovation Assistant",
        description: "Get instant answers to any renovation question with our GPT-powered assistant. From permits to best practices, ask anything!",
        menuText: "Home Renovation Assistant"
    },
    {
        icon: Home,
        title: "Property Search + Flip Analyzer",
        description: "Find properties with flip potential using AI-powered analysis. Get instant insights on investment viability and renovation opportunities.",
        menuText: "Construction Lead Finder"
    },
    {
        icon: FileText,
        title: "Contractor Quote Comparison",
        description: "Upload or input multiple contractor quotes and get AI recommendations on which option offers the best value based on market pricing and project scope.",
        menuText: "Contractor Quote Comparison"
    },
    {
        icon: CircleDollarSign,
        title: "AI Expense Tracker",
        description: "Monitor your renovation costs in real-time, compare against budgets, and get AI-powered tips for cost optimization and savings.",
        menuText: "AI Expense Tracker"
    }
];