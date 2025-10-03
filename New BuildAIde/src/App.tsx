import { Switch, Route } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { AppProvider } from "./context/AppContext";
import { ModeProvider } from "./hooks/use-mode";
import LayoutWithSidebar from "@/components/layout-with-sidebar";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { useLocation } from "wouter";
import { useEffect } from "react";
import Landing from "@/pages/landing";
import Dashboard from "@/pages/dashboard";
import ConsumerDashboardEnhanced from "@/pages/consumer-dashboard-enhanced";
import Estimator from "@/pages/estimator-new";
import MaterialPrices from "@/pages/material-prices";
import AIAssistant from "@/pages/ai-assistant";
import RenovationConcierge from "@/pages/renovation-concierge";
import HomeownerChat from "@/pages/homeowner-chat";
import PermitResearch from "@/pages/permit-research";
import BudgetPlanner from "@/pages/budget-planner";
import ROICalculator from "@/pages/investment-roi-tool";
import DashboardROICalculator from "@/components/dashboard/pages/roicalculator";
import DashboardPermitResearch from "@/components/dashboard/pages/permitresearch";
import DashboardRenovationConcierge from "@/components/dashboard/pages/renovationconcierge";
import DashboardHomeRenovationAssistant from "@/components/dashboard/pages/homerenovationassistant";
import DashboardContractorQuoteComparison from "@/components/dashboard/pages/contractorquotecomparison";
import DashboardConstructionLeadFinder from "@/components/dashboard/pages/constructionleadfinder";
import DashboardAIExpenseTracker from "@/components/dashboard/pages/aiexpensetracker";
import Properties from "@/pages/properties";
import EnhancedDemo from "@/pages/enhanced-demo";
import Scheduler from "@/pages/scheduler";
import SubcontractorTracker from "@/pages/subcontractor-tracker";
import LeadManager from "@/pages/lead-manager";

import ClientProjects from "@/pages/client-projects";
import ContractorComparison from "@/pages/contractor-comparison";
import AIInsights from "@/pages/ai-insights";
import BidGenerator from "@/pages/bid-generator";
import ExpenseTracker from "@/pages/expense-tracker";
import About from "@/pages/static/about";
import PrivacyPolicy from "@/pages/static/privacy-policy";
import TermsOfService from "@/pages/static/terms-of-service";
import HowItWorks from "@/pages/static/how-it-works";
import Home from "./pages/home-new";
import ContactUs from "./pages/static/contact-us";
import Tools from "./pages/static/tools";
import LayoutDashboard from "./pages/static/layout";
import HomeownerLayout from "./pages/static/homeowner-layout";
import SchedulePage from "./pages/static/schedulepage";
import { Signup, Login, ForgotPassword, TwoStepVerification, CreateNewPassword, PasswordResetSuccess } from "@/components/auth";
import TestAuthLayout from "./pages/test-auth-layout";


const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

function Router() {
  const [location] = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  return (
    <Switch>
      {/* Landing Page - No Layout */}
      <Route path="/" component={Home} />

      {/* Auth Pages */}
      <Route path="/signup" component={Signup} />
      <Route path="/login" component={Login} />
      <Route path="/forgot-password" component={ForgotPassword} />
      <Route path="/two-step-verification" component={TwoStepVerification} />
      <Route path="/create-new-password" component={CreateNewPassword} />
      <Route path="/password-reset-success" component={PasswordResetSuccess} />
      <Route path="/test-auth" component={TestAuthLayout} />

      {/* Static Pages - With Footer */}
      <Route path="/about" component={About} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-service" component={TermsOfService} />
      <Route path="/how-it-works" component={HowItWorks} />
      <Route path="/contact" component={ContactUs} />
      <Route path="/tools" component={() => (
        <ProtectedRoute>
          <Tools />
        </ProtectedRoute>
      )} />
      <Route path="/dashboard" component={() => (
        <ProtectedRoute>
          <LayoutDashboard />
        </ProtectedRoute>
      )} />
      <Route path="/homeowner-dashboard" component={() => (
        <ProtectedRoute>
          <HomeownerLayout />
        </ProtectedRoute>
      )} />
      <Route path="/schedule" component={() => (
        <ProtectedRoute>
          <SchedulePage />
        </ProtectedRoute>
      )} />



      {/* Consumer Routes - With Sidebar Layout */}
      <Route path="/consumer" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <ConsumerDashboardEnhanced />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />


      <Route path="/consumer-dashboard" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <ConsumerDashboardEnhanced />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />


      {/* Professional Routes - With Sidebar Layout */}
      <Route path="/pro" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <Dashboard />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/bid-estimator" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <Estimator />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/material-prices" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <MaterialPrices />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/ai-assistant" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <AIAssistant />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/renovation-concierge" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <RenovationConcierge />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/homeowner-chat" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <HomeownerChat />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/permit-research" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <PermitResearch />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      {/* New Unified Tools */}
      <Route path="/budget-planner" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <BudgetPlanner />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

        <Route path="/investment-roi-tool" component={() => (
          <ProtectedRoute>
            <LayoutWithSidebar>
              <DashboardROICalculator />
            </LayoutWithSidebar>
          </ProtectedRoute>
        )} />
        <Route path="/permit-research-tool" component={() => (
          <ProtectedRoute>
            <LayoutWithSidebar>
              <DashboardPermitResearch />
            </LayoutWithSidebar>
          </ProtectedRoute>
        )} />
        <Route path="/renovation-concierge" component={() => (
          <ProtectedRoute>
            <LayoutWithSidebar>
              <DashboardRenovationConcierge />
            </LayoutWithSidebar>
          </ProtectedRoute>
        )} />
        <Route path="/home-renovation-assistant" component={() => (
          <ProtectedRoute>
            <LayoutWithSidebar>
              <DashboardHomeRenovationAssistant />
            </LayoutWithSidebar>
          </ProtectedRoute>
        )} />
        <Route path="/contractor-quote-comparison" component={() => (
          <ProtectedRoute>
            <LayoutWithSidebar>
              <DashboardContractorQuoteComparison />
            </LayoutWithSidebar>
          </ProtectedRoute>
        )} />
        <Route path="/construction-lead-finder" component={() => (
          <ProtectedRoute>
            <LayoutWithSidebar>
              <DashboardConstructionLeadFinder />
            </LayoutWithSidebar>
          </ProtectedRoute>
        )} />
        <Route path="/ai-expense-tracker" component={() => (
          <ProtectedRoute>
            <LayoutWithSidebar>
              <DashboardAIExpenseTracker />
            </LayoutWithSidebar>
          </ProtectedRoute>
        )} />

      <Route path="/properties" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <Properties />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      {/* Missing Pro Mode Tool Routes */}
      <Route path="/estimator" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <Estimator />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/estimator-new" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <Estimator />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/scheduler" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <Scheduler />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/subcontractors" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <SubcontractorTracker />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/leads" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <LeadManager />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />



      <Route path="/client-projects" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <ClientProjects />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/compare-contractors" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <ContractorComparison />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/ai-insights" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <AIInsights />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/bid-generator" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <BidGenerator />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />

      <Route path="/expense-tracker" component={() => (
        <ProtectedRoute>
          <LayoutWithSidebar>
            <ExpenseTracker />
          </LayoutWithSidebar>
        </ProtectedRoute>
      )} />
    </Switch>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="buildaide-ui-theme">
      <QueryClientProvider client={queryClient}>
        <ModeProvider>
          <AppProvider>
            <TooltipProvider>
              <Router />
              <Toaster />
            </TooltipProvider>
          </AppProvider>
        </ModeProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}