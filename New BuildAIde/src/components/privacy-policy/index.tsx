import React from "react";
import rectangle1 from "@/assets/image/rectangle1.png";
import LogoTextDate from "../logo-text-date";

export default function PrivacyPolicy() {
  return (
    <div className="font-poppins max-h-full p-6 sm:p-10 lg:p-20 w-full">
      {/* Header */}
      <LogoTextDate
        text="PRIVACY & SECURITY"
        title="Privacy Policy"
        date="8/2/2025"
      />

      {/* Content wrapper */}
      <div className="flex flex-col pt-10 lg:pt-16">
        {/* Image + Text Section */}
        <div className="flex flex-col-reverse lg:flex-row lg:items-start lg:gap-10">
          {/* Text */}
          <div className="lg:w-[849px] flex-1">
            <h3 className="font-bold text-[#2A2A2A] text-xl sm:text-2xl">
              Our Commitment to Your Privacy
            </h3>
            <p className="font-normal pt-4 text-[#696969] text-[16px] leading-[26px] max-w-[800px]">
              At ConstructionSmartTools, we take your privacy seriously. This
              Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you use our platform.
            </p>

            <div className="pt-5 space-y-4">
              {/* Information We Collect */}
              <p className="text-[#2A2A2A] font-bold text-[24px] sm:text-2xl">
                Information We Collect
              </p>

              <div className="space-y-1">
                <p className="text-[#2A2A2A] font-semibold text-lg">
                  Account Information:
                </p>
                <p className="text-[#696969] font-normal text-base leading-relaxed">
                  Name, email address, and account preferences when you create
                  an account.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[#2A2A2A] font-semibold text-lg">
                  Project Data:
                </p>
                <p className="text-[#696969] font-normal text-base leading-relaxed">
                  Information you provide about your construction projects,
                  estimates, and planning data.
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-[#2A2A2A] font-semibold text-lg">
                  Usage Information:
                </p>
                <p className="text-[#696969] font-normal text-base leading-relaxed">
                  How you interact with our platform, features used, and
                  performance data to improve our service.
                </p>
              </div>

              {/* How We Use Your Information */}
              <div className="pt-3">
                <p className="text-[#2A2A2A] font-bold text-xl sm:text-2xl">
                  How We Use Your Information
                </p>
                <ul className="list-disc pl-6 text-[16px] space-y-3 text-[#696969] pt-4">
                  <li>Provide and maintain our AI-powered construction tools</li>
                  <li>Improve our algorithms and user experience</li>
                  <li>Send important updates about your account and our service</li>
                  <li>Provide customer support and respond to your inquiries</li>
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

        {/* Data Security */}
        <div className="pt-8">
          <p className="text-[#2A2A2A] font-bold text-xl sm:text-2xl">
            Data Security
          </p>
          <p className="font-normal py-5 text-[#2A2A2A] text-[16px]">
            We implement industry-standard security measures to protect your information:
          </p>
          <ul className="list-disc pl-6 text-[16px] space-y-3 text-[#696969]">
            <li>End-to-end encryption for data transmission</li>
            <li>Secure cloud storage with regular backups</li>
            <li>Regular security audits and monitoring</li>
            <li>Limited access to personal data by authorized personnel only</li>
          </ul>
        </div>

        {/* Information Sharing */}
        <div className="pt-8">
          <p className="text-[#2A2A2A] font-bold text-xl sm:text-2xl">
            Information Sharing
          </p>
          <p className="font-normal py-5 text-[#2A2A2A] text-base">
            We do not sell, trade, or rent your personal information to third
            parties. We may share information only in these limited
            circumstances:
          </p>
          <ul className="list-disc text-[16px] pl-6 space-y-3 text-[#696969]">
            <li>With your explicit consent</li>
            <li>To comply with legal obligations</li>
            <li>To protect our rights and safety</li>
            <li>With trusted service providers who assist in our operations</li>
          </ul>
        </div>

        {/* Your Rights */}
        <div className="pt-8">
          <p className="text-[#2A2A2A] font-bold text-xl sm:text-2xl">
            Your Rights
          </p>
          <p className="font-normal py-5 text-[#2A2A2A] text-base">
            You have the right to:
          </p>
          <ul className="list-disc pl-6 space-y-3 text-[16px] text-[#696969]">
            <li>Access and review your personal information</li>
            <li>Request corrections to your data</li>
            <li>Delete your account and associated data</li>
            <li>Export your project data</li>
            <li>Opt out of non-essential communications</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
