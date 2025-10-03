import SharedHero from '@/sections/shared-hero/shared-hero'
import React from 'react'
import tools from '@/assets/image/tools.jpg';
import EarlyAccess from '@/components/early-access';
import Footer from '@/sections/home-new/footer';
import SmartProjects from '@/components/smart-projects';
const Tools = () => {
    return (
        <div>
            <SharedHero image={tools} title={'Tools'} path="Home / Tools" />
            <SmartProjects />
            <EarlyAccess />
            <Footer />
        </div>
    )
}

export default Tools