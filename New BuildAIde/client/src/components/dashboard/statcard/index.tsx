import React from "react";
import up from "./../../../assets/svg/up.svg";
import down from "./../../../assets/svg/down.svg";
import homedash from "./../../../assets/svg/homedash.svg";
import insideschedule from "./../../../assets/svg/insideschedule.svg";
import aichat from "./../../../assets/svg/aichat.svg";
import alert from "./../../../assets/svg/alert.svg";
interface StatCardProps {
  title: string;
  value: string;
  change: string;
  changeDirection: "up" | "down";
  changeColor: "green" | "red";
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  changeDirection,
  changeColor,
}) => {
  const colorClass =
    changeColor === "green" ? "text-green-500" : "text-red-500";
 const getIcon = () => {
  switch (title) {
    case "Property Analyses":
      return <img src={homedash} alt="Property Analyses" className="w-4 h-4" />;
    case "Schedule Insights":
      return <img src={insideschedule} alt="Schedule Insights" className="w-4 h-4" />;
    case "AI Questions":
      return <img src={aichat} alt="AI Questions" className="w-4 h-4" />;
    case "High Priority Alerts":
      return <img src={alert} alt="High Priority Alerts" className="w-4 h-4" />;
    default:
      return <img src={homedash} alt="Default" className="w-4 h-4" />;
  }
};

  return (
    <div className="flex flex-col justify-between py-5 sm:py-7 rounded-[12px] sm:rounded-[14px] border border-[#DEE8FD80] bg-white p-3 sm:p-4 shadow-[0px_4px_16px_rgba(169,184,200,0.15)] h-[120px] sm:h-[140px]">
      <div className="flex items-start justify-between px-1 sm:px-2">
        <div>
          <div className="font-poppins font-semibold text-xl sm:text-2xl leading-none">
            {value}
          </div>
          <div className="font-poppins font-normal text-[#696969] pt-[1px] text-xs sm:text-sm leading-4 sm:leading-[19.5px]">
            {title}
          </div>
        </div>
        <div className="w-[30px] h-[30px] sm:w-[35.38px] sm:h-[35.38px] rounded-[8px] sm:rounded-[9.58px] bg-[#DEE8FD80] flex items-center justify-center">
          {getIcon()}
        </div>
      </div>

      <div className="flex items-center gap-1 text-[10px] sm:text-xs pl-1 sm:pl-2">
        <span className={`font-semibold flex items-center gap-[1px] ${colorClass}`}>
          <img
            src={changeDirection === "up" ? up : down}
            alt={changeDirection === "up" ? "Up arrow" : "Down arrow"}
            className="w-2.5 h-2.5 sm:w-3 sm:h-3 object-contain"
          />
          {change}
        </span>

        <span className="text-[#696969] font-poppins text-[10px] sm:text-[12px] font-normal pl-1">since last month</span>
      </div>
    </div>
  );
};

export default StatCard;
