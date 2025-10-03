import { Home } from "lucide-react";
import excellent from '../../../assets/svg/excellent.svg'
import caution from '../../../assets/svg/caution.svg'
const PropertiesTab = () => {
  return (
    <div className="w-full  bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <Home size={24} className="text-[#1D3679]" />
        <h2 className="font-poppins font-semibold text-[20px] leading-[28px] text-[#2A2A2A]">
          Recent Property Analyses
        </h2>
      </div>
      <p className="font-poppins font-normal pt-2 text-[16px] leading-[20px] text-[#696969] mb-6">
        AI-powered flip analysis results and ROI insights
      </p>

      {/* Card 1 */}
      <div className="w-full bg-white border border-[#DEE8FD80] rounded-[10px] p-4 mb-4 flex justify-between items-start">
        <div>
          <p className="font-poppins font-medium text-[16px] leading-[24px] text-[#2A2A2A]">
            123 Oak Street, Chicago, IL
          </p>
          <p className="font-poppins text-[14px] leading-[20px] text-[#696969] mt-1">
            ROI: 34.5% &nbsp; Profit: $85,000 &nbsp; 1/27/2024
          </p>
          <ul className="mt-3 space-y-1 list-disc list-inside font-poppins font-normal text-[14px] leading-[20px] text-[#696969]">
            <li>Below market purchase price</li>
            <li>Strong ARV potential</li>
            <li>Minimal permit requirements</li>
          </ul>
        </div>
        <span className="bg-green-100 text-green-800 text-xs font-medium px-3 py-2 rounded-full flex items-center gap-1 h-fit">
          <img src={excellent} alt="" />
          Excellent
        </span>
      </div>

      {/* Card 2 */}
      <div className="w-full bg-white border border-[#DEE8FD80] rounded-[10px] p-4 flex justify-between items-start">
        <div>
          <p className="font-poppins font-normal  text-[16px] leading-[24px] text-[#2A2A2A]">
            456 Maple Avenue, Evanston, IL
          </p>
          <p className="font-poppins text-[14px] leading-[20px] text-[#696969] mt-1">
            ROI: 12.3% &nbsp; Profit: $22,000 &nbsp; 1/26/2024
          </p>
          <ul className="mt-3 space-y-1 list-disc list-inside font-normal font-poppins text-[14px] leading-[20px] text-[#696969]">
            <li>Low margin deal</li>
            <li>Extended holding costs</li>
            <li>Competitive market</li>
          </ul>
        </div>
        <span className="bg-[#DE9A001A] text-[#DE9A00] text-xs font-medium px-3 py-2 rounded-full flex items-center gap-1 h-fit">
          <img src={caution} alt="" />
          Caution
        </span>
      </div>
    </div>
  );
};

export default PropertiesTab;
