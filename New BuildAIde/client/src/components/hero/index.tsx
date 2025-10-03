import React from 'react'
import HeroHeader from '../hero-header'
import ModeSelectionSection from '../mode-selection-section'
import { ModeSelectionSectionProps } from '@/types'

const Hero = ({
    onWaitlistClick,
}: ModeSelectionSectionProps) => {

    return (
        <div className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 dark:from-blue-400/5 dark:to-indigo-400/5" />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
                <div className="text-center">
                    <HeroHeader />
                    <ModeSelectionSection onWaitlistClick={onWaitlistClick} />
                </div>
            </div>
        </div>)
}

export default Hero