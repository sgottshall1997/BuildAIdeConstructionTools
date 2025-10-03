import { AlertTriangle, AlertOctagon } from "lucide-react";
import high from '../../../assets/svg/high.svg'
import market from '../../../assets/svg/market.svg'
const AlertsTab = () => {
  const alerts = [
    {
      title: "Lumber Prices Rising",
      description:
        "Lumber costs up 8% this month, affecting renovation budgets",
      updated: "1/27/2024",
      tag: "Medium",
      tagIcon: <AlertTriangle size={14} />,
      tagColor: "bg-[#FDF4E6] text-[#B26A00]",
    },
    {
      title: "Electrical Permit Delays",
      description:
        "Chicago electrical permits taking 15+ days vs normal 7-10 days",
      updated: "1/26/2024",
      tag: "High",
      tagIcon: <img src={high} className="h-[12px] w-[12px]" alt="" />,
      tagColor: "bg-[#FDECEC] text-[#D92D20]",
    },
  ];

  return (
    <div className="w-full  bg-white rounded-[14px] border border-[#DEE8FD80] shadow-[0px_4px_16px_0px_#A9B8C826] p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-1">
        <img src={market} alt="" className="text-[#1D3679]" />
        <h2 className="font-poppins font-semibold text-[18px] leading-[26px] text-[#2A2A2A]">
          Market & Permit Alerts
        </h2>
      </div>
      <p className="font-poppins pt-1 font-normal text-[14px] leading-[20px] text-[#696969] mb-6">
        Important trends and warnings affecting your projects
      </p>

      {/* Cards */}
      <div className="space-y-3">
        {alerts.map((alert, idx) => (
          <div
            key={idx}
            className="bg-white border border-[#F0F2F5] rounded-[10px] p-4 flex justify-between items-start hover:shadow-sm transition"
          >
            <div>
              <p className="font-poppins font-medium text-[16px] leading-[24px] text-[#2A2A2A]">
                {alert.title}
              </p>
              <p className="font-poppins text-[13px] leading-[18px] text-[#696969] mt-1">
                {alert.description}
              </p>
              <p className="font-poppins text-[12px] text-[#9E9E9E] mt-2">
                Updated: {alert.updated}
              </p>
            </div>
            <span
              className={`flex items-center gap-1 text-[12px] font-medium px-3 py-1 rounded-full ${alert.tagColor}`}
            >
              {alert.tagIcon}
              {alert.tag}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsTab;
