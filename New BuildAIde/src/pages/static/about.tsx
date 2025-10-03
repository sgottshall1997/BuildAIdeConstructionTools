import SharedHero from '@/sections/shared-hero/shared-hero';
import React from 'react'
import image from '@/assets/image/about.jpg';
import OurStory from '@/sections/our-story';
import OurValues from '@/sections/our-values';
import TestimonialsSection from '@/sections/home-new/testimonials';
import EarlyAccess from '@/components/early-access';
import Footer from '@/sections/home-new/footer';
import WhatWeCanDo from '@/components/what-we-can-2';
const AboutUs = () => {
  return (
    <div>
      <SharedHero image={image} title={'About Us'} path={'Home / About Us'} />
      <OurStory />
      <OurValues />
      <WhatWeCanDo />
      <TestimonialsSection />
      <EarlyAccess />
      <Footer />
    </div>
  )
}

export default AboutUs;