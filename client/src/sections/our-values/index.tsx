import LogoText from '@/components/logo-text'
import React from 'react'
import image1 from '@/assets/image/imgourvalues1.png';
import image2 from '@/assets/image/imgourvalues2.png';
import image3 from '@/assets/image/image3.jpg';
import { estimate, rotate, saveTime } from '@/assets/svg';
const OurValues = () => {

    const data = [
        {
            bgImage: image1,
            title: "Estimate Smarter",
            text: "Ballpark costs in minutes using AI",
            icon: estimate
        }, {
            bgImage: image2,
            title: "Save Time",
            text: "Generate quotes, bids, and timelines automatically",
            icon: saveTime
        }, {
            bgImage: image3,
            title: "Maximize ROI",
            text: "Compare renovations and prioritize high-return upgrades",
            icon: rotate
        }
    ]
    return (
        <div className='bg-lightGray pt-[54px] pb-[110px] padding-container'>
            <div className='flex flex-col items-center'>
                <LogoText text='Our values' title='Built for Smarter Projects' />
            </div>

            <div className='flex flex-col lg:flex-row justify-center gap-[48px] mt-[47px] '>
                {
                    data.map((item, index) => (
                        <div key={index} className='relative sm:w-[370px] md:w-[659px] h-[508px] duration-300 cursor-pointer rounded-[57px] border border-yellow overflow-hidden'>
                            <img className='h-full w-full object-cover rounded-[57px]' src={item.bgImage} alt={item.title} />
                            <div className='absolute inset-0 hover:bg-[#1D3679]/50 z-10 p-[33px]'>
                                <div className='absolute right-5 top-5 py-[15px] lg:py-[18px] px-[20px] lg:px-[22px] bg-royalBlue rounded-[25px]'>
                                    <img className='h-[40px] lg:h-[60px] w-[40px] lg:w-[60px]' src={item.icon} alt={item.title} />
                                </div>
                                <div className='absolute bottom-[15px] left-0 right-0 pb-[44px] lg:pb-[38px] z-[50] pt-[22px] pl-[20px] lg:pl-[27px] lg:p-[28px] mx-[33px] bg-white rounded-[27px]'>
                                    <p className='text-[16px] lg:text-[20px] font-semibold text-darkGray'>{item.title}</p>
                                    <p className='text-dimGray text-xs lg:text-base mt-[5px]'>{item.text}</p>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default OurValues