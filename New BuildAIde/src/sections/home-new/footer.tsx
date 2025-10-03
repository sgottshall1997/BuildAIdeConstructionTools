import React from 'react';
import { FileCheck, Globe, Mail, Wrench } from 'lucide-react';
import { whiteLogo } from '@/assets/svg';
import { Link } from 'wouter';
import { tokenService } from '@/lib/token-service';
import { useAuthGuard } from '@/hooks/useAuthGuard';

interface FooterLink {
    label: string;
    href: string;
}

interface FooterSection {
    title: string;
    icon?: React.ReactNode;
    links: FooterLink[];
}

interface FooterProps {
    logo?: {
        icon?: string;
        text: string;
    };
    sections?: FooterSection[];
    newsletter?: {
        title: string;
        description: string;
        placeholder: string;
        buttonText: string;
    };
    copyright?: string;
    onNewsletterSubmit?: (email: string) => void;
}

const Footer: React.FC<FooterProps> = ({
    logo = {
        text: 'BuildAide',
        icon: whiteLogo
    },
    sections,
    newsletter = {
        title: 'Newsletter',
        description: 'Get free estimating tips, every month',
        placeholder: 'Your email',
        buttonText: <Mail />
    },
    copyright = '© 2026 BuildAide – Built with AI technology to revolutionize construction planning.',
    onNewsletterSubmit
}) => {
    const [email, setEmail] = React.useState('');
    const { redirectToLogin } = useAuthGuard();

    const handleProtectedLinkClick = (e: React.MouseEvent, href: string) => {
        // Define protected routes that require authentication
        const protectedRoutes = [
            '/bid-estimator', '/bid-generator', '/scheduler', '/ai-assistant',
            '/dashboard', '/consumer-dashboard', '/tools'
        ];

        if (protectedRoutes.includes(href) && !tokenService.isAuthenticated()) {
            e.preventDefault();
            console.log("🔒 [FOOTER] Protected route clicked without authentication:", href);
            redirectToLogin();
        }
    };

    const defaultSections: FooterSection[] = [
        {
            title: 'About & Company',
            icon: <Globe className='h-4 w-4' />,
            links: [
                { label: 'About Us', href: '/about' },
                { label: 'Careers', href: '/careers' },
                { label: 'Press', href: '/press' },
                { label: 'Blog', href: '/blog' }
            ]
        },
        {
            title: 'Tools & Features',
            icon: <Wrench className='h-4 w-4' />,
            links: [
                { label: 'Project Estimator', href: '/bid-estimator' },
                { label: 'Bid Generator', href: '/bid-generator' },
                { label: 'Schedule Builder', href: '/scheduler' },
                { label: 'AI Assistant', href: '/ai-assistant' }
            ]
        },
        {
            title: 'Legal',
            icon: <FileCheck className='h-4 w-4' />,
            links: [
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms of Service', href: '/terms-of-service' },
                { label: 'Cookie Policy', href: '/cookies' },
                { label: 'GDPR', href: '/gdpr' }
            ]
        }
    ];

    const footerSections = sections || defaultSections;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && onNewsletterSubmit) {
            onNewsletterSubmit(email);
            setEmail('');
        }
    };

    return (
        <footer className="bg-darkGray text-white padding-container">
            <div className="py-16">
                <div className="lg:hidden">
                    <div className="flex items-center gap-3 mb-6">
                        <img className='h-[160px] w-[171px]' src={logo.icon} alt="BuildAI" />
                    </div>
                </div>
                {/* Main Footer Content */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-5 gap-8 lg:gap-12">
                    {/* Logo Section */}
                    <div className="hidden lg:flex">
                        <div className="flex items-center gap-3 mb-6">
                            <img className='h-[120px] md:h-[160px] w-[120px] md:w-[171px]' src={logo.icon} alt="BuildAI" />
                        </div>
                    </div>
                    {/* Footer Sections */}
                    {footerSections.map((section, index) => (
                        <div key={index} className="lg:col-span-1">
                            <div className="flex items-center gap-2 mb-6">
                                {section.icon}
                                <h3 className="font-semibold text-[14px] md:text-lg text-white text-nowrap">{section.title}</h3>
                            </div>
                            <ul className="space-y-[10px] lg:space-y-[14px]">
                                {section.links.map((link, linkIndex) => (
                                    <li key={linkIndex}>
                                        <Link
                                            href={link.href}
                                            onClick={(e) => handleProtectedLinkClick(e, link.href)}
                                            className="text-lightGray hover:text-white transition-colors duration-200 text-xs md:text-sm"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Newsletter Section */}
                    <div className="lg:col-span-1 w-full lg:w-[300px]">
                        <h3 className="font-semibold text-[14px] md:text-lg mb-2 text-white">{newsletter.title}</h3>
                        <p className="text-gray-300 text-xs md:text-sm mb-6">{newsletter.description}</p>
                        <form onSubmit={handleSubmit} className="w-full flex">
                            <div className="flex-1 lg:w-[250px]">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder={newsletter.placeholder}
                                    className="w-full px-4 py-3 bg-white text-darkGray rounded-tl-lg rounded-bl-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                className="bg-royalBlue text-white px-4 py-[10px]  rounded-tr-lg rounded-br-lg transition-colors duration-200 flex items-center justify-center text-sm font-medium"
                            >
                                {/* <Mail className="w-4 h-4" /> */}
                                {newsletter.buttonText}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-700 mt-12 pt-8">
                    <p className="text-lightGray text-xs md:text-sm text-center">
                        {copyright}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
