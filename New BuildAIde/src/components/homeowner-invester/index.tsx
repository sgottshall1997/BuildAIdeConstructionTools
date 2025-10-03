import { ArrowRight, Home } from 'lucide-react'
import React from 'react'
import { Button } from '../ui/button'
import { Card, CardContent } from '@/components/ui/card';

type Homeowner = {
    onClick: React.MouseEventHandler<HTMLButtonElement>
}
const HomeownerInversterCard = ({ onClick }: Homeowner) => {
    return (
        <div>
            <Card className="border-2 border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 cursor-pointer group dark:border-blue-600 dark:hover:border-blue-500">
                <CardContent className="p-4 sm:p-6 md:p-8 text-center">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:bg-blue-200 transition-colors dark:bg-blue-900 dark:group-hover:bg-blue-800">
                        <Home className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-300" />
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 sm:mb-3">I'm a Homeowner/Investor</h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-4 sm:mb-6 leading-relaxed">
                        <strong>Avoid costly renovation mistakes</strong> • Find profitable investment properties instantly • Get professional-grade insights without the consultant fees
                    </p>
                    <Button
                        onClick={onClick}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 sm:py-3 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                    >
                        <span className="block sm:hidden">Start Journey (Free)</span>
                        <span className="hidden sm:block">Start Your Renovation Journey (Free)</span>
                        <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                    </Button>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Setup takes 60 seconds • Cancel anytime</p>
                </CardContent>
            </Card>
        </div>
    )
}

export default HomeownerInversterCard