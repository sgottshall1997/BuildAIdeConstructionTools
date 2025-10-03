import LogoText from "@/components/logo-text";
import React from "react";
import image1 from "@/assets/image/imgwhychoose1.png";
import { architect, magni, headphone } from "@/assets/svg/index";

interface FeatureData {
  icon: string;
  title: string;
  text: string;
}

interface ChooseUsProps {
  title?: string;
  subtitle?: string;
  features?: FeatureData[];
}

const ChooseUs: React.FC<ChooseUsProps> = ({
  title = "WHY CHOOSE US",
  subtitle = "Everything You Need in One Platform",
  features,
}) => {
  const defaultData: FeatureData[] = [
    {
      icon: architect,
      title: "Smart Estimating",
      text: "AI-powered cost calculations with real market data. No more guessing on bids.",
    },
    {
      icon: magni,
      title: "ROI Analysis",
      text: "Instant profit projections and market insights for every project decision.",
    },
    {
      icon: architect,
      title: "Permit Planning",
      text: "Automated permit research and requirements for any location.",
    },
    {
      icon: headphone,
      title: "AI Assistant",
      text: "Expert construction advice and insights, available 24/7.",
    },
  ];

  const data = features || defaultData;

  return (
    <section className="bg-lightGray pt-[54px] pb-[85px] padding-container">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <LogoText text={title} title={subtitle} />
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 justify-center items-stretch">
          {data.map((item, index) => (
            <div
              key={index}
              className={`relative pt-[30px] pl-[30px] pr-[10px] xl:pb-[23px] 2xl:pb-[49px]
              w-full max-w-[382px] mx-auto h-full lg:h-[267px] cursor-pointer rounded-2xl
              transition-all duration-500 hover:scale-105
              bg-white text-gray-900 border border-gray-200 overflow-hidden
              flex flex-col
              group`}
            >
              {/* Hover Background Image */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  backgroundImage: `url(${image1})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              ></div>

              {/* Royal Blue Overlay */}
              <div className="absolute inset-0 bg-royalBlue opacity-0 group-hover:opacity-80 transition-opacity duration-500"></div>

              {/* Content */}
              <div className="relative z-10 flex flex-col flex-grow text-gray-900 group-hover:text-white transition-colors duration-500">
                {/* Icon */}
                <div className="mb-8">
                  <div className="w-16 h-16 rounded-xl flex items-center justify-center">
                    <img
                      src={item.icon || "/placeholder.svg"}
                      alt={`${item.title} icon`}
                      className="w-[70px] h-[70px] stroke-current"
                    />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-[10px]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-sm lg:text-base flex-grow">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChooseUs;
