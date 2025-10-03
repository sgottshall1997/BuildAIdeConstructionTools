import React from 'react'
import LogoText from '../logo-text'
import { Calculator } from 'lucide-react'

const WhatWeCanDo = () => {
    return (
        <div className='mt-[75px] lg:mt-[132px] mb-[50px] lg:mb-[100px] padding-container'>
            <div className='text-center'>
                <LogoText text='WHAT WE DO' title='' />
                <p className='text-darkGray text-2xl lg:text-4xl font-bold'>What We Can Do with BuildAlde</p>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12'>
                {/* Card for Professionals */}
                <div className='bg-white rounded-3xl shadow-lg p-8 flex flex-col items-start'>
                    <div className='w-16 h-16 bg-lightGray rounded-xl flex items-center justify-center mb-6'>
                        <Calculator className='w-6 md:w-8 h-6 md:h-8 text-royalBlue' />
                    </div>
                    <h3 className='text-base md:text-xl font-bold text-darkGray mb-2'>For Professionals</h3>
                    <p className='text-dimGray text-base'>
                        We provide contractors, builders, and construction professionals with advanced AI-powered
                        tools for accurate estimating, efficient scheduling, subcontractor management, and lead
                        generation.
                    </p>
                </div>

                {/* Card for Homeowners */}
                <div className='bg-white rounded-3xl shadow-lg p-8 flex flex-col items-start'>
                    <div className='w-16 h-16 bg-[#e0e7ff] rounded-xl flex items-center justify-center mb-6'>
                        <Calculator className='w-8 h-8 text-royalBlue' />
                    </div>
                    <h3 className='text-xl font-bold text-darkGray mb-2'>For Homeowners</h3>
                    <p className='text-dimGray text-base'>
                        We help homeowners and investors plan renovations with confidence through smart budget
                        planning, permit research, ROI analysis, and AI-powered renovation guidance.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default WhatWeCanDo