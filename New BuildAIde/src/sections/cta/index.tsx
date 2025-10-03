import React from 'react'
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from 'lucide-react';
const CTA = ({ submitted, onClick }: any) => {
    return (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Ready to Build Smarter?
                </h2>
                <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                    Join our early access program and get premium features at launch pricing.
                    Limited spots available.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button
                        onClick={onClick}
                        size="lg"
                        className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                        {submitted ? (
                            <>
                                <CheckCircle className="mr-2 w-5 h-5" />
                                Thanks! We'll be in touch
                            </>
                        ) : (
                            <>
                                Get Early Access
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </>
                        )}
                    </Button>
                </div>

                <p className="text-sm text-blue-200 mt-4">
                    No spam, just updates on your early access status
                </p>
            </div>
        </div>)
}

export default CTA