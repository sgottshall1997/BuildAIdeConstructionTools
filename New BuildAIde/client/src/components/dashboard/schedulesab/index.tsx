import { Calendar } from "lucide-react";
import delay from "../../../assets/svg/delay.svg"
import optimize from "../../../assets/svg/optimize.svg"

const ScheduleTab = () => {
  return (
    <div className="w-full  bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <Calendar size={24} className="text-[#1D3679]" />
        <h2 className="font-poppins font-semibold text-[20px] leading-[28px] text-[#2A2A2A]">
      Schedule Intelligence
        </h2>
      </div>
      <p className="font-poppins font-normal pt-2 text-[16px] leading-[20px] text-[#696969] mb-6">
      AI-detected delays, optimizations, and conflicts
      </p>

      {/* Card 1 */}
      <div className="w-full bg-white border border-[#DEE8FD80] rounded-[10px] p-4 mb-4 flex justify-between items-start">
        <div>
          <p className="font-poppins font-medium text-[16px] leading-[24px] text-[#2A2A2A]">
          Kitchen Remodel - Lincoln Park
          </p>
          
           <ul className="mt-1 space-y-1 font-poppins font-normal text-[14px] leading-[20px] text-[#696969]">
            <li>Electrical inspection delayed due to permit backlog</li>
            <li> <span className="font-semibold text-[#2A2A2A]">Impact </span> : 3-day project delay, $450 additional holding costs</li>
            <li> <span className="font-semibold text-[#2A2A2A]">AI Suggestion </span> : Consider expedited permit service for future projects</li>
          </ul>
        </div>
        <span className="bg-[#F038001A]  text-[#F03800] text-xs font-medium px-3 py-2 rounded-full flex items-center gap-1 h-fit">
          <img src={delay} className="w-3" alt="" />
          <span className="">
            Delay
            </span> 
        </span>
      </div>

      {/* Card 2 */}
      <div className="w-full bg-white border border-[#DEE8FD80] rounded-[10px] p-4 flex justify-between items-start">
        <div>
          <p className="font-poppins font-medium text-[16px] leading-[24px] text-[#2A2A2A]">
          Bathroom Renovation - Wicker Park
          </p>
          
           <ul className="mt-1 space-y-1 font-poppins font-normal text-[14px] leading-[20px] text-[#696969]">
            <li>AI detected scheduling conflict between plumbing and flooring</li>
            <li> <span className="font-semibold text-[#2A2A2A]">Impact </span> : Potential 2-day delay avoided</li>
            <li> <span className="font-semibold text-[#2A2A2A]">AI Suggestion </span> : Reschedule flooring installation after plumbing inspection</li>
          </ul>
        </div>
        <span className="bg-[#0587291A] text-[#DE9A00] text-xs font-medium px-3 py-2 rounded-full flex items-center gap-1 h-fit">
          <img src={optimize} alt="" />
          <span className="text-[#058729]">

          Optimization
          </span>
        </span>
      </div>
    </div>
  );
};

export default ScheduleTab;
