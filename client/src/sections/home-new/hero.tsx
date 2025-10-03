import Header from '@/components/home-new/header';
import HeroImage from '@/assets/image/hero-image.png'
import React from 'react'
import HeroContent from '@/components/home-new/hero-content';

const Hero = () => {
    return (
        <div className='relative '>
            <div className='relative'>
                <img className='h-[300px] md:h-[400px] lg:h-[650px] xl:h-full w-full' src={HeroImage} height={'100%'} />
            </div>
            <div className='absolute top-0 padding-container bg-gradient-to-t from-royalBlue h-[300px] md:h-[400px] lg:h-full  w-full'>
                <Header />
                <HeroContent />
            </div>
        </div>
    )
}

export default Hero;