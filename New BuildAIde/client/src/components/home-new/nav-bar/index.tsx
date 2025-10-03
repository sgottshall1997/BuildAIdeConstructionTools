import Logo from '@/components/logo';
import React from 'react'
import NavMenu from './nav-menu';
import AuthButtons from './auth-buttons';

const NavBar = () => {
    return (
        <div className='flex items-center pl-[73px] pr-[37px] h-[110px] mt-[14px] justify-between w-full bg-white rounded-[33px]'>
            <div>
                <Logo />
            </div>
            <div>
                <NavMenu />
            </div>
            <div>
                <AuthButtons />
            </div>
        </div>
    )
}

export default NavBar;