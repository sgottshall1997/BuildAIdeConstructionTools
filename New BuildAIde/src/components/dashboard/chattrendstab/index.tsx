import { marketTrends } from "@/mock-data";
import { MessageSquare } from "lucide-react";
import market from "../../../assets/svg/market.svg"

const ChatTrendsTab = () => {
  const data = [
    {
      question: "What permits do I need for kitchen renovation?",
      asked: 23,
      last: "1/27/2024",
      tag: "Permits",
    },
    {
      question: "Best ROI renovation projects under $15K?",
      asked: 18,
      last: "1/27/2024",
      tag: "Flip",
    },
    {
      question: "Current lumber pricing trends?",
      asked: 15,
      last: "1/26/2024",
      tag: "Materials",
    },
  ];

  return (
    <div className="w-full  bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
      <img src={market} alt="" className="text-[#1D3679]" />
        <h2 className="font-poppins font-semibold text-[18px] leading-[26px] text-[#2A2A2A]">
          Top AI Chat Questions
        </h2>
      </div>
      <p className="font-poppins pt-1 font-normal text-[14px] leading-[20px] text-[#696969] mb-6">
        Most frequently asked questions and trending topics
      </p>

      {/* Cards */}
      <div className="space-y-3">
        {data.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#F0F2F5] rounded-[10px] p-4 flex flex-col gap-2 hover:shadow-sm transition"
          >
            {/* Question */}
            <p className="font-poppins font-medium text-[16px] leading-[24px] text-[#2A2A2A]">
              {item.question}
            </p>

            {/* Stats + Tag */}
            <div className="flex items-center gap-6">
              <p className="font-poppins text-[13px]  text-[#696969]">
                Asked {item.asked} times &nbsp;<span className="pl-1"> &nbsp; Last: {item.last}</span>
              </p>
              <span className="bg-[#EAEAEA] text-[#555] text-[12px] font-medium px-3 py-1 rounded-full">
                {item.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatTrendsTab;
