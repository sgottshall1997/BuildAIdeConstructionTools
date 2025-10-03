import Header from '@/components/home-new/header';
import React from 'react'

const SharedHero = ({ image, title, path }: any) => {
    return (
        <div className='relative '>
            <div className='relative'>
                <img className='h-[300px] md:h-[400px] lg:h-[650px] xl:h-screen w-full object-cover' src={image} height={'100%'} />
            </div>
            <div className='absolute top-0 padding-container bg-gradient-to-tr from-royalBlue h-[300px] md:h-[400px] lg:h-full  w-full'>
                <Header />
                <div className='absolute bottom-[30px] lg:bottom-[60px]  2xl:botom-[100px]'>
                    <p className='text-white font-extrabold text-[24px] xl:text-[64px]'>{title}</p>
                    <p className='text-[10px] md:text-[20px] text-white pt-sm'>{path}</p>
                </div>
            </div>
        </div>
    )
}

export default SharedHero;