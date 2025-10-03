import DemoModeBanner from "@/components/demo-mode-banner";
import { useDemoMode } from "@/hooks/useDemoMode";
import ProMarketInsights from "@/components/pro-market-insights";
import ProHeroSection from "@/sections/pro-hero";
import ProfessionalConstructionTools from "@/sections/professional-construction-tool";
import ModeSwitch from "@/sections/mode-switch";

export default function Dashboard() {

  const { isDemoMode, bannerVisible, dismissBanner } = useDemoMode();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Demo Mode Banner */}
      {isDemoMode && bannerVisible && (
        <DemoModeBanner
          onDismiss={dismissBanner}
          message="You're in demo mode. Try all features risk-free!"
        />
      )}

      {/* Hero Section */}
      <ProHeroSection />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-white dark:bg-slate-900 min-h-screen">
        <ProfessionalConstructionTools />

        {/* Pro Market Insights Section */}
        <ProMarketInsights />

        {/* Mode Switch */}
        <ModeSwitch />
      </div>
    </div>
  );
}