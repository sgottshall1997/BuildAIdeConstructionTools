import React from 'react'
import { facebook, twitter, instagram, linkedIn } from '@/assets/svg';
const SocialButtons = () => {

    const icons = [{ icon: facebook, link: "" }, { icon: twitter, link: "" }, { icon: instagram, link: "" }, { icon: linkedIn, link: "" }];
    return (
        <div className='flex gap-4'>
            {
                icons.map(({ icon, link }, index) => (
                    <div key={index} className="h-[30px] hover:cursor-pointer hover:scale-105 duration-500 shadow-white rounded-[7px] w-[30px] bg-royalBlue flex items-center justify-center">
                        <img className='h-[18px] w-[18px]' src={icon} alt={`social-${index}`} />
                    </div>
                ))
            }
        </div>
    )
}

export default SocialButtons;