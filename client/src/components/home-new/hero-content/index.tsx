import { buildAI2 } from '@/assets/svg'
import { CustomButton } from '@/components/custom-button'
import { Link } from 'wouter'
import React from 'react'

const HeroContent = () => {
    return (
        <div className='absolute bottom-[20px] 2xl:bottom-[100px] z-50'>
            <div className='flex items-center text-white gap-[10px]'>
                <img src={buildAI2} alt="buildAI" />
                <p className='font-bold text-[10px] md:text-base'>WELCOME TO BUILDAIDE </p>
            </div>
            <div className='text-[20px] lg:text-[50px] 2xl:text-[64px] text-white font-extrabold leading-[30px] lg:leading-[85px]'>
                <p>Your AI-Powered Construction & <span></span></p>
                <p className='text-yellow'>Renovation Assistant</p>
            </div>
            <div>
                <p className='text-white w-[318px] lg:w-[702px] text-[10px] md:text-base mt-[10px]'>Plan smarter, estimate faster, and make informed decisions with our AI tools - whether
                    you're a contractor or a homeowner.</p>
            </div>
            <div className='flex gap-[20px] mt-[30px] lg:mt-[50px]'>
                <Link href="/tools" data-testid="link-enter-tools">
                    <CustomButton bgColor='white' textColor="black" hoverTextColor='white' borderColor='white' className='px-[20px] md:px-[46px]  py-[4] md:py-[14px] text-black hover:text-white text-xs lg:text-base' data-testid="button-enter-tools">Enter Tools</CustomButton>
                </Link>
                <CustomButton variant='outlined' borderColor="yellow" hoverTextColor='#2A2A2A' className='py-[4px] md:py-[14px] px-[18px] md:px-[44px] text-xs lg:text-base'>Contact Now</CustomButton>
            </div>
        </div>
    )
}

export default HeroContent