import React from "react";
import rectangle1 from "@/assets/image/rectangle1.png";
import rectangle2 from "@/assets/image/rectangle2.png";
import { buildAI2, check, dots } from "@/assets/svg";
import { CustomButton } from "@/components/custom-button";
const OurStory = () => {
  return (
    <div className="flex flex-col-reverse lg:flex-row pt-[29px] pb-[81px] lg:pb-[70px] lg:py-[45px] 2xl:py-[70px] padding-container gap-y-[37px] md:gap-y-0">
      <div className="relative w-full lg:w-1/2 flex justify-center lg:justify-start">
        <img
          className="h-[70%] w-[80%] relative object-contain"
          height={"573px"}
          src={rectangle1}
          alt="buildAI"
        />
        <img
          className="h-[132px] lg:h-[40%] w-[167px] object-contain lg:w-[50%] absolute -bottom-10 lg:bottom-[20%] -right-[0%] z-50"
          src={rectangle2}
          alt="buildAI"
        />
        <img
          className="absolute top-10 -z-10 right-[0%] "
          src={dots}
          alt="buildAI"
        />
      </div>

      <div className="w-full lg:w-1/2 mt-16 lg:mt-0 lg:pl-10">
        <div className="flex gap-2">
          <img className="h-[26px] w-[29px]" src={buildAI2} alt="buildAI" />
          <p className="font-semibold text-royalBlue text-[12px] md:text-base">
            OUR STORY
          </p>
        </div>
        <div className="mt-[7px]">
          <p className="font-bold text-darkGray text-[20px] md:text-[36px]">
            About Build<span className="text-yellow">AI</span>de
          </p>
          <div className="text-dimGray space-y-[20px] mt-3 lg:mt-[15px]">
            <p className="text-base text-dimGray">
              We're revolutionizing construction planning with AI-powered tools
              that help both professionals and homeowners make smarter, faster
              decisions.
            </p>
            <p className="text-base text-dimGray">
              To eliminate guesswork from construction projects by providing
              intelligent, data- driven tools that save time, reduce costs, and
              improve outcomes for everyone in the building industry.
            </p>

            <p className="text-base text-dimGray">
              Whether you're a construction professional or homeowner, our
              AI-powered platform makes project planning simple and accurate.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 pt-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={check || "/placeholder.svg"}
                alt="check"
                className="w-5 h-5"
              />
              <p className="text-royalBlue font-semibold">Innovation</p>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={check || "/placeholder.svg"}
                alt="check"
                className="w-5 h-5"
              />
              <p className="text-royalBlue font-semibold">Reliability</p>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={check || "/placeholder.svg"}
                alt="check"
                className="w-5 h-5"
              />
              <p className="text-royalBlue font-semibold">Professional Tools</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={check || "/placeholder.svg"}
                alt="check"
                className="w-5 h-5"
              />
              <p className="text-royalBlue font-semibold">User-Centric</p>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={check || "/placeholder.svg"}
                alt="check"
                className="w-5 h-5"
              />
              <p className="text-royalBlue font-semibold">24/7 Support</p>
            </div>
            <div className="flex items-center gap-3">
              <img
                src={check || "/placeholder.svg"}
                alt="check"
                className="w-5 h-5"
              />
              <p className="text-royalBlue font-semibold">Homeowner Tools</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mt-[30px] lg:mt-[50px]">
          <CustomButton className="px-8 py-3">Get Started</CustomButton>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
