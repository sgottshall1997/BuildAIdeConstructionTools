import ChooseUs from '@/sections/home-new/choose-use';
import EarlyAccess from '@/components/early-access';
import Footer from '@/sections/home-new/footer';
import Hero from '@/sections/home-new/hero';
import OurWorkProcess from '@/sections/home-new/our-work-process';
import TestimonialsSection from '@/sections/home-new/testimonials';
import Testimonials from '@/sections/home-new/testimonials';
import WhatWeDo from '@/sections/home-new/what-we-do';
import OurStory from '@/sections/our-story';
import OurValues from '@/sections/our-values';
import React from 'react'
import { useLocation } from 'wouter'
import { tokenService } from '@/lib/token-service';
import { useAuthGuard } from '@/hooks/useAuthGuard';

const Home = () => {
    const [, setLocation] = useLocation()
    const { redirectToLogin } = useAuthGuard()

    const handleMenuClick = (page: string) => {
        console.log("🔍 [HOME] Menu click attempted:", page);
        
        // Check if user is authenticated
        if (!tokenService.isAuthenticated()) {
            console.log("❌ [HOME] User not authenticated, redirecting to login");
            redirectToLogin();
            return;
        }

        console.log("✅ [HOME] User is authenticated, navigating to dashboard");
        
        // Navigate to appropriate dashboard based on page type
        const homeownerPages = [
            "Homeowner Tools", "Budget Planner", "ROI Calculator", "Permit Research Tool", 
            "Renovation Concierge", "Home Renovation Assistant", "Construction Lead Finder", 
            "Contractor Quote Comparison", "AI Expense Tracker"
        ];
        
        if (homeownerPages.includes(page)) {
            setLocation(`/homeowner-dashboard?page=${encodeURIComponent(page)}`)
        } else {
            setLocation(`/dashboard?page=${encodeURIComponent(page)}`)
        }
    }

    return (
        <div>
            <Hero />
            <OurStory />
            <OurValues />
            <OurWorkProcess />
            <ChooseUs />
            <WhatWeDo onMenuClick={handleMenuClick} />
            <TestimonialsSection />
            <EarlyAccess />
            <Footer />
        </div>
    )
}

export default Home;