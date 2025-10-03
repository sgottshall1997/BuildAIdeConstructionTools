import { useState } from 'react';
import Footer from "@/components/footer";

// import components
import Hero from '@/components/hero';
import PainPointsSection from '@/components/pain-point';
import { PlatformOverviewSection } from '@/sections/platform-oveview';
import SocialProof from '@/sections/social-proof';
import CTA from '@/sections/cta';
import FeatureOverview from '@/sections/feature-overview';

const waitlistUrl = import.meta.env.VITE_WAITLIST_URL || "#";

export default function Landing() {
  const [submitted, setSubmitted] = useState(false);

  const handleWaitlistSignup = () => {
    if (waitlistUrl !== "#") {
      window.open(waitlistUrl, '_blank');
    } else {
      // Fallback for demo - simulate signup
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">

      {/* Hero Section */}
      <Hero onWaitlistClick={handleWaitlistSignup} />

      {/* Pain Point Section */}
      <PainPointsSection />

      {/* Feature Overview Section */}
      <FeatureOverview />

      {/* Features Section */}
      <PlatformOverviewSection />

      {/* Social Proof */}
      <SocialProof />

      {/* CTA Section */}
      <CTA submitted={submitted} onClick={handleWaitlistSignup} />

      {/* Footer */}
      <Footer />
    </div>
  );
}