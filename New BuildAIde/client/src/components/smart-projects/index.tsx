import React from 'react'
import LogoText from '@/components/logo-text'
import about from '@/assets/image/about.jpg';
import { check } from '@/assets/svg';
export default function SmartProjects() {

    const titleClass = `text-royalBlue text-base md:text-lg font-semibold mb-1`;
    const textClass = `text-dimGray text-[10px] md:text-base`;
    return (
        <section className='py-12 lg:py-24 mx-auto'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center padding-container'>
                {/* Left Column: Text Content */}
                <div className='flex flex-col items-start lg:text-left'>
                    <LogoText text='SMART PROJECTS' title='' />
                    <h2 className='text-darkGray text-2xl md:text-4xl font-bold mb-3 md:mb-4'>
                        Welcome to Build<span className='text-yellow'>AI</span>de Pro
                    </h2>
                    <p className='text-dimGray text-sm md:text-base mb-5 lg:mb-8'>
                        Smart project management, scheduling, and quoting for construction professionals And
                        Your complete renovation planning toolkit designed specifically for homeowners.
                    </p>

                    {/* Feature List */}
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-y-5 lg:gap-y-7 gap-x-8 w-full'>
                        {/* Estimate Smarter */}
                        <div className='flex items-start gap-4'>
                            <img src={check} className='w-5 h-5 text-yellow mt-1 flex-shrink-0' aria-hidden="true" />
                            <div>
                                <p className={titleClass}>Estimate Smarter</p>
                                <p className={textClass}>Fast & reliable project estimates</p>
                            </div>
                        </div>

                        {/* Plan Smarter */}
                        <div className='flex items-start gap-3'>
                            <img src={check} className='w-5 h-5 text-yellow mt-1 flex-shrink-0' aria-hidden="true" />
                            <div>
                                <h3 className={titleClass}>Plan Smarter</h3>
                                <p className={textClass}>Explore project costs and timelines before you commit</p>
                            </div>
                        </div>

                        {/* Schedule Confidently */}
                        <div className='flex items-start gap-3'>
                            <img src={check} className='w-5 h-5 text-yellow mt-1 flex-shrink-0' aria-hidden="true" />
                            <div>
                                <h3 className={titleClass}>Schedule Confidently</h3>
                                <p className={textClass}>Visual timelines + crew assignments</p>
                            </div>
                        </div>

                        {/* Budget Confidently */}
                        <div className='flex items-start gap-3'>
                            <img src={check} className='w-5 h-5 text-yellow mt-1 flex-shrink-0' aria-hidden="true" />
                            <div>
                                <h3 className={titleClass}>Budget Confidently</h3>
                                <p className={textClass}>Compare contractor quotes and set realistic budgets</p>
                            </div>
                        </div>

                        {/* Manage Like a Pro */}
                        <div className='flex items-start gap-3 md:col-span-2'>
                            <img src={check} className='w-5 h-5 text-yellow mt-1 flex-shrink-0' aria-hidden="true" />
                            <div>
                                <h3 className={titleClass}>Manage Like a Pro</h3>
                                <ul className='list-none p-0 m-0 text-dimGray text-base space-y-1'>
                                    <li className={textClass}>• Track leads, permits, budgets in one place</li>
                                    <li className={textClass}>• Track permits, budgets, and timelines in one place</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Image */}
                <div className='relative flex justify-end items-end rounded-3xl overflow-hidden border-2 border-yellow '>
                    <img
                        src={about}
                        alt="Person working on a tablet with architectural models"
                        className="rounded-3xl bg-contain"

                    />
                </div>
            </div>
        </section>
    )
}
