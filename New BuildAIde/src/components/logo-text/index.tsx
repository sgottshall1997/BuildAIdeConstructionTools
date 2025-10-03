import { buildAI2 } from '@/assets/svg'
import React from 'react'

const LogoText = ({ text, title , titleColor = 'text-royalBlue' }: { text: string, title: string, titleColor?: string }) => {
    return (
        <div className='flex flex-col items-center gap-y-[10px]'>
            <div className='flex items-center gap-[10px] mb-[13px]'>
                <img src={buildAI2} alt="buildAI" />
                <p className='font-semibold text-royalBlue text-base'>{text}</p>
            </div>
            <div>
                <p className={`text-[20px] md:text-4xl font-bold ${titleColor} max-w-4xl mx-auto`}>{title}</p>
            </div>
        </div>
    )
}

export default LogoText