import React from 'react'
import { Button } from '../ui/button'
import { ArrowRight, Hammer } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

type ContractorProProps = {
    onClick: React.MouseEventHandler<HTMLButtonElement>;
};

const ContractorPro = ({ onClick }: ContractorProProps) => {
    return (
        <div>
            <Card className="border-2 border-orange-200 hover:border-orange-400 hover:shadow-xl transition-all duration-300 cursor-pointer group dark:border-orange-600 dark:hover:border-orange-500">
                <CardContent className="p-4 sm:p-6 md:p-8 text-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:bg-orange-200 transition-colors dark:bg-orange-900 dark:group-hover:bg-orange-800">
                        <Hammer className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600 dark:text-orange-300" />
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 sm:mb-3">I'm a Contractor/Pro</h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-4 sm:mb-6 leading-relaxed">
                        <strong>Win more bids with estimates</strong> • Prevent costly overruns with real-time price alerts • Get instant expert guidance at a fraction of the cost
                    </p>
                    <Button
                        onClick={onClick}
                        className="w-full bg-orange-600 hover:bg-orange-700 text-white py-2.5 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                        <span className="block sm:hidden">Get AI Estimate in 2 Min</span>
                        <span className="hidden sm:block">Get Your First AI Estimate in 2 Minutes</span>
                        <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                    </Button>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">14-day free trial • No credit card required</p>
                </CardContent>
            </Card>
        </div>
    )
}

export default ContractorPro;