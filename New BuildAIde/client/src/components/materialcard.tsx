import { nan, nanred, sourcing, updating } from "@/assets/svg";


export const MaterialCard = ({ name, category, price, unit, trend, source, updated }:{ name:any, category:any, price:any, unit:any, trend:any, source:any, updated:any }) => {
  return (
    <div className="border border-[#DEE8FD80] font-poppins h-[250px] rounded-[14px] shadow-[0px_4px_16px_0px_#A9B8C826] px-7 py-4 bg-white">
      {/* Title + Trend */}
      <div className="flex items-center pt-1 justify-between">
        <h3 className="font-semibold text-darkGray text-[20px] leading-[28px] tracking-[0] align-middle">{name}</h3>
        <span
          className={`text-xs px-2 py-1 rounded-full font-medium ${
            trend === "up"
              ? " text-red-600"
              : trend === "down"
              ? " text-green-600"
              : " text-gray-600"
          }`}
        >
          {trend === "up" ? 
          <div className="flex gap-4 items-center">
              <img src={nanred} alt="" className="" />
          </div>
           : trend === "down" ?  <div className="flex gap-4 items-center">
              <img src={nan} alt="" className="" />
          </div>: "🔄"}
        </span>
      </div>

      {/* Category */}
      <p className="font-normal text-dimGray pt-2 text-[16px] leading-[22px] tracking-[0]">{category}</p>

      {/* Price */}
      <p className="text-2xl font-bold mt-6 text-darkGray">
        {price}
        <span className="text-sm font-normal text-dimGray ml-4">{unit}</span>
      </p>

      {/* Footer */}
      <div className="mt-6 space-y-1 ">
        <div className="flex items-center  text-gray-500">
          <div className="w-5 h-5 mr-2 flex items-center justify-center">
            <img src={sourcing} alt="" className="text-dimGray" />
          </div>
          <span className="text-dimGray pt-1 font-normal text-[16px] leading-[22px] tracking-[0]">Source: {source || " "}</span>
        </div>
        <div className="flex items-center  text-xs text-gray-500">
          <div className="w-5 h-5 mr-2 flex items-center justify-center">
            <img src={updating} alt="" className="" />
          </div>
          <span className="text-dimGray pt-1  font-normal text-[16px] leading-[22px] tracking-[0]">Updated: {updated}</span>
        </div>
      </div>
    </div>
  );
};