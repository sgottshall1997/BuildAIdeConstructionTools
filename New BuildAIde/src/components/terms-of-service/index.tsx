import React from "react";
import rectangle1 from "@/assets/image/rectangle1.png";
import LogoTextDate from "../logo-text-date";

export default function TermsOfService() {
  return (
    <div className="font-poppins max-h-full p-6 sm:p-10 lg:p-20 w-full">
      {/* Header */}
      <LogoTextDate
        text="LEGAL TERMS"
        title="Terms of Service"
        date="8/2/2025"
      />

      {/* Content wrapper */}
      <div className="flex flex-col pt-10 lg:pt-16">
        {/* Upper Container: Image + Text Section */}
        <div className="flex flex-col-reverse lg:flex-row lg:items-start lg:gap-10">
          {/* Text */}
          <div className="lg:w-[849px] flex-1">
            <h3 className="font-bold text-[#2A2A2A] text-xl sm:text-2xl">
              Agreement to Terms
            </h3>
            <p className="font-normal pt-4 text-[#696969] text-[16px] leading-[26px] max-w-[800px]">
              By accessing and using ConstructionSmartTools, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this service.
            </p>

            <div className="pt-5 space-y-4">
              {/* Service Description */}
              <p className="text-[#2A2A2A] font-bold text-[24px] sm:text-2xl">
                Service Description
              </p>
              <p className="text-[#696969] font-normal text-base leading-relaxed">
                ConstructionSmartTools provides AI-powered construction planning and estimation tools for professionals and homeowners. Our services include:
              </p>
              <ul className="list-disc pl-6 text-[16px] space-y-3 text-[#696969] pt-4">
                <li>Project estimation and cost analysis</li>
                <li>Schedule planning and management</li>
                <li>Permit research and compliance guidance</li>
                <li>AI-powered insights and recommendations</li>
                <li>Material pricing and market data</li>
              </ul>

              {/* User Responsibilities */}
              <div className="pt-3">
                <p className="text-[#2A2A2A] font-bold text-xl sm:text-2xl">
                  User Responsibilities
                </p>
                <p className="text-[#696969] font-normal text-base leading-relaxed pt-4">
                  As a user of our platform, you agree to:
                </p>
                <ul className="list-disc pl-6 text-[16px] space-y-3 text-[#696969] pt-4">
                  <li>Provide accurate and truthful information</li>
                  <li>Use the service for lawful purposes only</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Respect intellectual property rights</li>
                  <li>Not attempt to reverse engineer or hack the platform</li>
                  <li>Follow all applicable building codes and regulations</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="w-full lg:w-[606px] h-auto mb-6 lg:mb-0">
            <img
              src={rectangle1}
              alt="Person working on a tablet with architectural models"
              className="rounded-[50px] border-2 border-yellow object-cover w-full h-[250px] sm:h-[350px] lg:h-[510px]"
            />
          </div>
        </div>

        {/* Lower Container: Important Disclaimers and everything below */}
        <div className="pt-8">
        <p className="text-[#2A2A2A] font-bold text-[24px] sm:text-2xl mb-4">
              Important Disclaimers
            </p>
          {/* Important Disclaimers */}
          <div className="bg-[#FFEEC38C] border-[1px] border-[#FFD06180] rounded-[10px] p-6 mb-8">
            
            <div className="space-y-4">
              <div>
                <p className="text-[#7C4C04] font-semibold text-[16px]">
                  Professional Consultation Required
                </p>
                <p className="text-[#AD6800] font-normal text-base leading-relaxed pt-2">
                  Our AI-generated estimates and recommendations are for planning purposes only. Always consult with licensed professionals for final decisions, structural work, and permit applications.
                </p>
              </div>
              <div>
                <p className="text-[#7C4C04] font-semibold text-[16px]">
                  No Warranty
                </p>
                <p className="text-[#AD6800] font-normal text-base leading-relaxed pt-2">
                  While we strive for accuracy, we cannot guarantee the precision of cost estimates, timelines, or regulatory information. Market conditions and local requirements may vary.
                </p>
              </div>
            </div>
          </div>

          {/* Limitation of Liability */}
          <div className="mb-8">
            <p className="text-[#2A2A2A] font-bold text-xl sm:text-2xl mb-4">
              Limitation of Liability
            </p>
            <p className="text-[#696969] font-normal text-base leading-relaxed">
              ConstructionSmartTools shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or business interruption, arising from your use of our service.
            </p>
          </div>

          {/* Account Termination */}
          <div className="mb-8">
            <p className="text-[#2A2A2A] font-bold text-xl sm:text-2xl mb-4">
              Account Termination
            </p>
            <li className="text-[#696969] font-normal text-base leading-relaxed mb-4">
              We reserve the right to terminate accounts that violate terms. You may delete your account at any time through account settings.
           </li>
            <li className="text-[#696969] font-normal text-base leading-relaxed">
              Upon termination, your access to the service will cease, but these terms will remain in effect regarding any prior use of the service.
            </li>
          </div>

          {/* Changes to Terms */}
          <div className="mb-8">
            <p className="text-[#2A2A2A] font-bold text-xl sm:text-2xl mb-4">
              Changes to Terms
            </p>
            <p className="text-[#696969] font-normal text-base leading-relaxed">
              We may update these Terms of Service from time to time. We will notify users of any material changes via email or through the platform. Continued use of the service after changes constitutes acceptance of the new terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
