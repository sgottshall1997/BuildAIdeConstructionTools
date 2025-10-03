import React from 'react';
import { Link, useLocation } from 'wouter';
import { tokenService } from '@/lib/token-service';
import { useAuthGuard } from '@/hooks/useAuthGuard';

const NavMenu = () => {
    const [location] = useLocation();
    const { redirectToLogin } = useAuthGuard();

    const menu = [
        { link: '/', name: 'Home' },
        { link: '/about', name: 'About Us' },
        { link: '/contact', name: 'Contact Us' },
        { link: '/tools', name: 'Tools' },
    ];

    const handleProtectedLinkClick = (e: React.MouseEvent, href: string) => {
        // Define protected routes that require authentication
        const protectedRoutes = ['/tools'];

        if (protectedRoutes.includes(href) && !tokenService.isAuthenticated()) {
            e.preventDefault();
            console.log("🔒 [NAV MENU] Protected route clicked without authentication:", href);
            redirectToLogin();
        }
    };

    return (
        <div className='flex gap-[88px]'>
            {menu.map(({ link, name }) => (
                <Link
                    key={link}
                    href={link}
                    onClick={(e) => handleProtectedLinkClick(e, link)}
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
