import { buildAI2 } from '@/assets/svg'
import React from 'react'

const LogoTextDate = ({ text, title , date }: { text: string, title: string , date:string }) => {
    return (
        <div className='flex flex-col items-center gap-y-[15px]'>
            <div className='flex items-center gap-[10px]'>
                <img src={buildAI2} alt="buildAI" />
                <p className=' uppercase  text-[16px] font-bold text-[#1D3679]'>{text}</p>
            </div>
            <div>
                <p className="text-[36px] leading-[100%] tracking-[0] text-center align-middle font-bold text-[#2A2A2A] max-w-4xl mx-auto">{title}</p>
            </div>
            <div>
                <p className="text-[16px]  font-semibold text-[#696969] max-w-4xl mx-auto">Last update: {date}</p>
            </div>
        </div>
    )
}

export default LogoTextDate