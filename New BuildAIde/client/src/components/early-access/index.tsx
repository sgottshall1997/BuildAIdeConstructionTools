import React from 'react';
import { ArrowRight, Zap, CheckCircle } from 'lucide-react';
import { Button } from "../ui/button";
import { CustomButton } from '../custom-button';
import { vector } from '../../assets/svg';
import earlyAccessData from '../../data/early-access-data.json';


interface EarlyAccessProps {
  // Content customization
  title?: string;
  subtitle?: string;
  disclaimer?: string;
  
  // Button customization
  primaryButtonText?: string;
  secondaryButtonText?: string;
  showSecondaryButton?: boolean;
  
  // Styling customization
  variant?: 'default' | 'gradient' | 'minimal';
  className?: string;
  
  // Functionality
  onPrimaryClick?: () => void;
  onSecondaryClick?: () => void;
  submitted?: boolean;
  
  // Layout customization
  showIcon?: boolean;
  showIconOnLargeScreens?: boolean; // New prop for large screen icon visibility
  showBackground?: boolean;
  minHeight?: string;
}

export default function EarlyAccess({
  // Content customization
  title,
  subtitle,
  disclaimer,
  
  // Button customization
  primaryButtonText,
  secondaryButtonText,
  showSecondaryButton = true,
  
  // Styling customization
  variant = 'default',
  className = '',
  
  // Functionality
  onPrimaryClick,
  onSecondaryClick,
  submitted = false,
  
  // Layout customization
  showIcon = true,
  showIconOnLargeScreens = true, // Default to true for backward compatibility
  showBackground = true,
  minHeight = 'min-h-[400px]'
}: EarlyAccessProps) {
  
  // Get current route for dynamic content
  const currentRoute = window.location.pathname;
  const routeData = earlyAccessData[currentRoute as keyof typeof earlyAccessData] || earlyAccessData.default;
  
  // Use props if provided, otherwise use route-based data, fallback to defaults
  const finalTitle = title || routeData.title || "Ready to Build Smarter?";
  const finalSubtitle = subtitle || routeData.subtitle || "Join our early access program and get premium features at launch pricing.";
  const finalDisclaimer = disclaimer || routeData.disclaimer || "No credit card required • 14-day free trial • Cancel anytime";
  const finalPrimaryButtonText = primaryButtonText || routeData.primaryButtonText || "Get Early Access";
  const finalSecondaryButtonText = secondaryButtonText || routeData.secondaryButtonText || "View Features First";
  
  const handlePrimaryClick = () => {
    if (onPrimaryClick) {
      onPrimaryClick();
    }
  };

  const handleSecondaryClick = () => {
    if (onSecondaryClick) {
      onSecondaryClick();
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'gradient':
        return 'bg-gradient-to-r from-blue-600 to-indigo-600';
      case 'minimal':
        return 'bg-transparent';
      default:
        return 'bg-royalBlue';
    }
  };

  const getButtonClasses = () => {
    switch (variant) {
      case 'gradient':
        return 'bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300';
      case 'minimal':
        return 'bg-royalBlue text-white hover:bg-royalBlue/90 px-6 py-3 text-base font-semibold rounded-full transition-all duration-300';
      default:
        return 'bg-white text-royalBlue hover:bg-white/90 px-6 py-3 text-base font-semibold rounded-full transition-all duration-300';
    }
  };

  return (
    <section className={`relative ${minHeight} ${getVariantClasses()} overflow-hidden ${className}`}>
      {/* Background decorative shapes */}
      {showBackground && (
        <div className="absolute inset-0">
          <img src={vector} alt="BuildAI" className='absolute w-[102px] lg:w-[200px] top-16 lg:top-10 right-5 lg:left-2/3' />
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[400px] px-6 py-16 text-center">
        {/* Lightning icon */}
        {showIcon && (
          <div className={`mb-[29px] flex items-center justify-center w-16 h-16 bg-white/10 rounded-full backdrop-blur-sm border border-blue-500/20 ${
            !showIconOnLargeScreens ? 'lg:hidden' : ''
          }`}>
            <Zap className="w-8 h-8 text-white" />
          </div>
        )}

        {/* Main heading */}
        <h1 className="mb-5 text-[36px] font-bold text-white">
          {finalTitle}
        </h1>

        {/* Subtitle */}
        <p className="mb-[41px] text-[20px] px-3  text-lightGray">
          {finalSubtitle}
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
                     {variant === 'default' ? (
             <CustomButton
               bgColor='white'
               textColor='#1D3679'
               hoverTextColor='white'
               borderColor='white'
               className="w-[250px] h-[56px] rounded-[100px] text-xs lg:text-base flex items-center justify-center font-semibold group shadow-[0px_4px_6px_-4px_#0000001A] hover:shadow-[0px_10px_15px_-3px_#0000001A] transition-shadow duration-300"
               onClick={handlePrimaryClick}
             >
              {submitted ? (
                <>
                  <CheckCircle className="mr-2 w-5 h-5" />
                  Thanks! We'll be in touch
                </>
              ) : (
                <>
                  {finalPrimaryButtonText}
                  <ArrowRight className=' h-4 w-4 ml-1 group-hover:ml-2 duration-500' />
                </>
              )}
            </CustomButton>
          ) : (
            <Button
              onClick={handlePrimaryClick}
              className={getButtonClasses()}
            >
              {submitted ? (
                <>
                  <CheckCircle className="mr-2 w-5 h-5" />
                  Thanks! We'll be in touch
                </>
              ) : (
                <>
                  {finalPrimaryButtonText}
                  <ArrowRight className="ml-2 w-5 h-5" />
                </>
              )}
            </Button>
          )}

                     {showSecondaryButton && variant === 'default' && (
             <CustomButton
               variant="outlined"
               borderColor='#F6E001'
               hoverTextColor='#2A2A2A'
               className="w-[250px] h-[56px] rounded-[100px] text-[20px] lg:text-base flex items-center justify-center font-semibold bg-transparent border border-[#F6E001] hover:bg-yellow-400 hover:scale-105 duration-500"
               onClick={handleSecondaryClick}
             >
               {finalSecondaryButtonText}
             </CustomButton>
           )}
        </div>

        {/* Disclaimer text */}
        {finalDisclaimer && (
          <p className="text-[10px] md:text-base text-lightGray">
            {finalDisclaimer}
          </p>
        )}
      </div>
    </section>
  );
}
