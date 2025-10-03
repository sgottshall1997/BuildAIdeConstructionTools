import { email, phone } from '@/assets/svg';
import React from 'react'
import SocialButtons from './social-buttons';

const SocialInfo = () => {
    return (
        <div className='flex justify-between px-10'>
            <div className='flex gap-[20px] text-white'>
                <div className='flex gap-3'>
                    <img className='w-[22px] h-[22px]' src={email} alt='email' />
                    <p>buildalde@gmail.com</p>
                </div>
                <div className='flex gap-3'>
                    <img className='w-[22px] h-[22px]' src={phone} alt='phone' />
                    <p>000-000-000</p>
                </div>
            </div>

            <div>
                <SocialButtons />
            </div>
        </div>
    )
}

export default SocialInfo;