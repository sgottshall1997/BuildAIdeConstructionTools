import { dots } from '@/assets/svg'
import React from 'react'

const OurWorkCard = ({ item, index }: any) => {
    return (
        <div className='flex flex-col items-center justify-center'>


            <div className='relative bg-royalBlue rounded-[43px] border border-yellow p-[35px] 2xl:p-[49px] 2xl:h-[223px] 2xl:w-[227px]'>

                <img className='h-[80px] w-[80px] lg:h-[110px] lg:w-[110px] 2xl:h-[130px] 2xl:w-[130px]' src={item.icon} alt='BuildAI' />
                <div className='absolute border-4 bg-royalBlue -right-4 -top-4 border-white  rounded-full p-2 h-[54px] w-[54px] flex items-center justify-center'>
                    <p className='text-yellow'>0{index + 1}</p>
                </div>

                {
                    index === 0 && (
                        <img className='absolute -top-20 -left-20 -z-10' src={dots} alt='BuildAI' />
                    )
                }

                {
                    index === 2 && (
                        <img className='absolute -bottom-20 -right-20 -z-10' src={dots} alt='BuildAI' />
                    )
                }
            </div>

            <div className='text-center mt-[30px] space-y-2 max-w-[332px]'>
                <p className='text-lg md:text-[20px] font-semibold text-darkGray'>{item.title}</p>
                <p className='text-sm md:text-base text-dimGray'>{item.text}</p>
            </div>
        </div>
    )
}

export default OurWorkCard