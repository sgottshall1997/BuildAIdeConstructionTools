import React from 'react';
import { Link, useLocation } from 'wouter';

const NavMenu = () => {
    const [location] = useLocation();

    const menu = [
        { link: '/', name: 'Home' },
        { link: '/about', name: 'About Us' },
        { link: '/contact', name: 'Contact Us' },
        { link: '/tools', name: 'Tools' },
    ];

    return (
        <div className='flex gap-[88px]'>
            {menu.map(({ link, name}) => (
                <Link
                    key={link}
                    href={link}
                    className={`${location === link ? 'text-royalBlue' : 'text-darkGray'
                        } hover:text-royalBlue font-semibold text-base duration-500`}
                >
                    {name}
                </Link>
            ))}
        </div>
    );
};

export default NavMenu;
