import { ArrowRight, Zap } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { CustomButton } from '@/components/custom-button'
import { vector } from '@/assets/svg'

export default function EarlyAccess() {
    return (
        <section className="relative min-h-[400px] bg-royalBlue overflow-hidden">
            {/* Background decorative shapes */}
            <div className="absolute inset-0">
                <img src={vector} alt="BuildAI" className='absolute w-[102px] lg:w-[200px] top-16 lg:top-10 right-5 lg:left-2/3' />
            </div>

            {/* Main content */}
            <div className="relative z-10 flex flex-col items-center justify-center min-h-[400px] px-6 py-16 text-center">
                {/* Lightning icon */}
                <div className="mb-[29px] flex items-center justify-center w-16 h-16 bg-white/10 rounded-full backdrop-blur-sm border border-blue-500/20">
                    <Zap className="w-8 h-8 text-white " />
                </div>

                {/* Main heading */}
                <h1 className="mb-5 text-[20px] md:text-5xl font-bold text-white">
                    Ready to Build Smarter?
                </h1>

                {/* Subtitle */}
                <p className="mb-[41px] text-sm px-3 lg:text-[20px] text-lightGray">
                    Join our early access program and get premium features at launch pricing.
                </p>

                {/* Action buttons */}
                <div className="flex sm:flex-row gap-4 mb-6">
                    <CustomButton
                        bgColor='white'
                        textColor='royalBlue'
                        hoverTextColor='white'
                        borderColor='white'
                        className="text-xs lg:text-base flex items-center font-semibold px-4 py-[10px] lg:px-8 lg:py-4 rounded-full group"
                    >
                        Get Early Access
                        <ArrowRight className='mt-1 h-4 w-4 ml-1 group-hover:ml-2 duration-500' />
                    </CustomButton>
                    <CustomButton
                        variant="outlined"
                        borderColor='yellow'
                        hoverTextColor='#2A2A2A'
                        className="hover:bg-yellow-400 text-xs lg:text-base hover:scale-105 duration-500 font-semibold px-5 py-[10px] lg:px-9 lg:py-4 rounded-full bg-transparent"
                    >
                        View Features First
                    </CustomButton>
                </div>

                {/* Disclaimer text */}
                <p className="text-[10px] md:text-base text-lightGray">
                    No credit card required • 14-day free trial • Cancel anytime
                </p>
            </div>
        </section>
    )
}
