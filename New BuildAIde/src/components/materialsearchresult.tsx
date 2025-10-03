import {
  currencyblue,
  marketup,
  prod,
  searchresult,
  supplybuy,
  tobuy,
} from "@/assets/svg";

export const TroyKnoxResult = ({ result }: { result: any }) => {
  if (!result) return null;

  return (
    <div className="mt-8 border font-poppins border-[#1D3679] bg-[#FBFDFF] rounded-xl p-6  shadow-md">
      {/* Header */}
      <div className="mb-6 flex gap-1">
        <img src={searchresult} alt="" className="" />
        <h2 className=" font-semibold text-[20px] leading-[28px] tracking-[0] align-middle text-darkGray">
          Search Results: Troy Knox
        </h2>
      </div>

      {/* Price Range */}
      <div className="grid grid-cols-3 gap-4 text-center mb-6">
        <div className="bg-[#CEFFE01A] border border-[#00AC4F30] h-[106px] rounded-lg p-4">
          <p className="text-darkGray text-sm pt-1 font-medium">Low</p>
          <p className="text-2xl font-bold text-[#00AC4F]">{result.low}</p>
          <p className="text-xs text-dimGray">per sq ft</p>
        </div>
        <div className="bg-[#DBEAFE36] border  h-[106px] border-[#DBEAFEC9] rounded-lg p-4">
          <p className="text-darkGray text-sm pt-1 font-medium">Average</p>
          <p className="text-2xl font-bold text-[#1877F2]">{result.avg}</p>
          <p className="text-xs text-dimGray">per sq ft</p>
        </div>
        <div className="bg-[#FFCACB1A]  h-[106px] border border-[#FFCACB7D] rounded-lg p-4">
          <p className="text-darkGray text-sm pt-1 font-medium">High</p>
          <p className="text-2xl font-bold text-[#F50408]">{result.high}</p>
          <p className="text-xs text-dimGray">per sq ft</p>
        </div>
      </div>

      {/* Price Calculator */}
      <div className="mb-6 bg-[#F5F5F5] border-[#D1D5DB] border rounded-[14px] p-4">
        <div className="flex items-center mb-4 gap-1">
          <img src={currencyblue} alt="" className="" />
          <h3 className="font-semibold text-[16px] leading-[24px] tracking-[0] align-middle text-darkGray ">
            Price Calculator (Markup/Discount)
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-4 items-center pb-1">
          {/* Base Price */}
          <div className="flex flex-col mb-5">
            <label className="text-darkGray pl-2 font-semibold text-[12px] leading-[16px] tracking-[0] align-middle mb-1">
              Base Price
            </label>
            <select className="border h-[40px] outline-none border-[#E5E8EB] bg-[#F9FAFA] text-dimGray rounded-lg px-3 py-2 text-sm">
              <option>Select price</option>
            </select>
          </div>

          {/* Markup / Discount */}
          <div className="flex flex-col ">
            <label className="text-darkGray pl-2 font-semibold text-[12px] leading-[16px] tracking-[0] align-middle mb-1">
              Markup/Discount (%)
            </label>
            <input
              type="text"
              placeholder="10 (markup) or -10 (discount)"
              className="border outline-none h-[40px] border-[#E5E8EB] bg-[#F9FAFA]  rounded-lg px-3 py-2 text-sm"
            />
            <p className="text-xs text-dimGray pl-1 mt-1">
              Publish a markup, margin or discount
            </p>
          </div>

          {/* Final Price */}
          <div className="flex flex-col">
            <label className="text-darkGray pl-2 font-semibold text-[12px] leading-[16px] tracking-[0] align-middle mb-1">
              Final Price
            </label>
            <input
              type="text"
              placeholder="$0.00"
              className="border h-[40px] border-[#E5E8EB] outline-none bg-[#FFFFFF] rounded-lg px-3 py-2 text-sm text-gray-500"
            />
            <p className="text-xs text-dimGray pl-1 mt-1">per sq ft</p>
          </div>
        </div>
      </div>

      {/* Product Specifications */}
      <div className="mb-6 border border-[#E5E8EB] bg-[#FFFFFF] p-5 rounded-[14px]">
        <div className="flex items-center mb-4 gap-2">
          <img src={prod} alt="" className="" />
          <h3 className="font-semibold text-[16px] leading-[24px] tracking-[0] align-middle text-darkGray ">
            Product Specifications
          </h3>
        </div>
        <p className="text-dimGray pt-3 font-normal text-[16px] leading-[26px] tracking-[0] ">
          {result.specs}
        </p>
      </div>

      {/* Where to Buy */}
      <div className="mb-6 border border-[#E5E8EB] bg-[#FFFFFF] p-5 rounded-[14px]">
        <div className="flex items-center mb-4 gap-2">
          <img src={tobuy} alt="" className="" />
          <h3 className="font-semibold text-[16px] leading-[24px] tracking-[0] align-middle text-darkGray ">
            Where to Buy
          </h3>
        </div>
        <div className="flex justify-between items-center gap-3 text-dimGray pt-3 font-normal text-[16px] leading-[26px] tracking-[0] pr-16">
          {result.suppliers.map((s: string, i: number) => (
            <div className="flex items-center gap-2" key={i}>
              <span className="">
                <img src={supplybuy} alt="" className="h-[20px]" />
              </span>
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* Installation Cost */}
      <div className="mb-6 border border-[#E5E8EB] bg-[#FFFFFF] p-5 rounded-[14px]">
        <h3 className="font-semibold text-darkGray text-base leading-6 align-middle">
          Installation Cost
        </h3>
        <p className=" font-semibold text-lg leading-7 align-middle py-2 text-royalBlue">
          {result.installCost}
        </p>
        <p className="text-dimGray  font-normal text-[16px] leading-[26px] tracking-[0]">
          Installation costs may vary based on project complexity and location.
        </p>
      </div>

      {/* Market Trends */}
      <div className="mb-6 border border-[#E5E8EB] bg-[#FFFFFF] p-5 rounded-[14px]">
           <div className="flex items-center mb-4 gap-2">
        <img src={marketup} alt="" className="" />
       <h3 className="font-semibold text-[16px] leading-[24px] tracking-[0] align-middle text-darkGray ">
    Market Trends
  </h3>
  </div>
        <p className="text-dimGray pt-3 font-normal text-[16px] leading-[26px] tracking-[0] ">
          {result.trends}
        </p>
      </div>

      {/* Alternatives */}
      <div className="mb-6 border border-[#E5E8EB] bg-[#FFFFFF] p-5 rounded-[14px]">
        <h3 className="font-semibold text-darkGray text-base leading-6 align-middle">
          Alternative Options
        </h3>
        <div className="border-[#DBEAFE] border-l-8 mt-3">
          <p className="pl-3 font-semibold text-darkGray text-[16px] leading-[26px] tracking-[0]">
            Alternative Material X
          </p>
          <a
            href="#"
            className="pl-3 text-primaryBlue text-[16px] leading-[26px] block"
          >
            12.00 – 18.00 per sq ft
          </a>
          <p className="pl-3 text-dimGray text-[16px] leading-[26px] tracking-[0]">
            Alternative Material X offers similar durability but may not have
            the same aesthetic appeal as Troy Knox.
          </p>
        </div>
      </div>

      {/* Footer Timestamp */}
      <p className="text-darkGray mt-6 font-normal text-[12px] leading-[16px] tracking-[0] align-middle">
        Last updated: 8/20/2025, 10:25:58 PM
      </p>
    </div>
  );
};
