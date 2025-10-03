import ChooseUs from '@/sections/home-new/choose-use';
import EarlyAccess from '@/components/early-access';
import Footer from '@/sections/home-new/footer';
import Hero from '@/sections/home-new/hero';
import OurWorkProcess from '@/sections/home-new/our-work-process';
import TestimonialsSection from '@/sections/home-new/testimonials';
import WhatWeDo from '@/sections/home-new/what-we-do';
import OurStory from '@/sections/our-story';
import OurValues from '@/sections/our-values';

const Landing = () => {
    const handleMenuClick = (page: string) => {
        console.log("🔍 [HOME] Tool clicked:", page);
        // Navigation disabled - auth flows skipped per requirements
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
    );
};

export default Landing;
