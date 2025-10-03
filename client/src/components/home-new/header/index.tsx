import React, { useState } from 'react'
import SocialInfo from '../social-info';
import NavBar from '../nav-bar';
import Logo from '@/components/logo';
import { menu } from '@/assets/svg';
import { Link, useLocation } from 'wouter';
import { CustomButton } from '@/components/custom-button';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [location, setLocation] = useLocation();

    const menuItems = [
        { link: '/', name: 'Home' },
        { link: '/about', name: 'About Us' },
        { link: '/contact', name: 'Contact Us' },
        { link: '/tools', name: 'Tools' },
    ];


    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <div className='pt-[30px] lg:pt-[54px] '>
            <div className='hidden xl:flex flex-col'>
                <SocialInfo />
                <NavBar />
            </div>
            <div className='flex xl:hidden items-center justify-between'>
                <Logo />
                <button 
                    onClick={toggleMobileMenu}
                    className={`p-2 relative z-[10000] ${isMobileMenuOpen ? 'text-royalBlue' : 'text-white'}`}
                    aria-label='Toggle mobile menu'
                >
                    {isMobileMenuOpen ? (
                        <svg className="w-6 h-6 text-royalBlue" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ width: '24px', height: '24px' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    ) : (
                        <img src={menu} alt='menu' className='filter brightness-0 saturate-100 invert-[100%]' style={{ width: '24px', height: '24px' }} />
                    )}
                </button>
            </div>
            
            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className='xl:hidden fixed top-0 left-0 right-0 bg-white shadow-lg z-[9999] backdrop-blur-none pt-[80px]'>
                    <div className='px-4 py-6 space-y-4'>
                        {/* Navigation Links */}
                        <div className='space-y-3'>
                            {menuItems.map(({ link, name }) => (
                                <Link
                                    key={link}
                                    href={link}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`block py-2 px-3 rounded-md font-semibold text-base duration-500 ${
                                        location === link 
                                            ? 'text-royalBlue bg-royalBlue/10' 
                                            : 'text-darkGray hover:text-royalBlue hover:bg-royalBlue/5'
                                    }`}
                                >
                                    {name}
                                </Link>
                            ))}
                        </div>
                        
                    </div>
                </div>
            )}
        </div>
    )
}

export default Header;