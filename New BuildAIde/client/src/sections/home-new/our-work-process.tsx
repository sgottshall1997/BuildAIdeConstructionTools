import LogoText from '@/components/logo-text'
import React from 'react';
import {
    volume,
    hand,
    setting,
    upArrow,
    downArrow
} from '@/assets/svg/index';
import OurWorkCard from '@/components/our-work-card';

const OurWorkProcess = () => {

    const data = [
        {
            icon: hand,
            title: 'Choose Your Mode',
            text: 'Select Professional mode for advanced contractor tools or Homeowner mode for simplified planning features.'
        },
        {
            icon: setting,
            title: 'Describe Your Project',
            text: 'Input your project details, location, and requirements. Our AI understands natural language descriptions.'
        },
        {
            icon: volume,
            title: 'Get AI Insights',
            text: 'Receive instant estimates, timelines, permit requirements, and personalized recommendations.'
        }
    ];

    return (
        <div className='padding-container pt-[120px] pb-[70px]'>
            <div className="text-center mb-12">
                <div className="flex justify-center text-royalBlue mb-[13px]">
                    <LogoText text={'How It Works'} title='Our Work Process' titleColor="text-black" />
                </div>
            </div>

            <div className='relative flex flex-col lg:flex-row justify-center mt-[70px] lg:mt-[54px] gap-10 lg:gap-0 items-center lg:items-start'>
                {data.map((item, index) => (
                    <React.Fragment key={index}>
                        {/* Card */}
                        <OurWorkCard item={item} index={index} />

                        {/* Arrow after the card (except last) */}
                        {index === 0 && (
                            <div className="hidden lg:flex items-center justify-center mt-20">
                                <svg 
                                    viewBox="0 0 316 49" 
                                    fill="none" 
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-[80px] w-auto"
                                    style={{
                                        height: '40px',
                                        width: 'auto'
                                    }}
                                >
                                    <path d="M1 39.9999C53.1667 11.1666 187.4 -29.2001 307 39.9999" stroke="#1D3679" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 8"/>
                                    <path d="M314.5 35V45.5L305 47.5" stroke="#1D3679" strokeWidth="2" strokeLinecap="round"/>
                                </svg>
                            </div>
                        )}

                        {index === 1 && (
                            <div className="hidden lg:flex items-center justify-center mt-20">
                                <svg 
                                    viewBox="0 0 316 49" 
                                    fill="none" 
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-[80px] w-auto"
                                    style={{
                                        height: '40px',
                                        width: 'auto'
                                    }}
                                >
                                    <path d="M1 9.2911C53.1667 38.1244 187.4 78.4911 307 9.2911" stroke="#1D3679" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 8"/>
                                    <path d="M314.5 14.291V3.79102L305 1.79102" stroke="#1D3679" strokeWidth="2" strokeLinecap="round"/>
                                </svg>
                            </div>
                        )}
                    </React.Fragment>
                ))}
            </div>

        </div>
    )
}

export default OurWorkProcess;