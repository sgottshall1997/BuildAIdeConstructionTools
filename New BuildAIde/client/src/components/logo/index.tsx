import { buildAI } from '@/assets/svg'
import React from 'react'
import { Link } from 'wouter'

const Logo = () => {
    return (
        <Link href='/'>
            <img className='w-[37px] h-[44px] lg:w-[75px] lg:h-[85px] z-50 object-contain' src={buildAI} alt='buildAI' />
        </Link>
    )
}

export default Logo