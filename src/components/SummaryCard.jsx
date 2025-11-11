import { Document } from "@carbon/icons-react";

export default function SummaryCard({ summary, highlights }) {
  return (
    <div
      className="bg-[#FFFFFF] px-12 sm:px-8 lg:px-16 py-5 sm:py-6 font-[Messina Sans]"
      aria-label="Project Summary"
    >
      {/* Heading */}
      <div className="mb-5 sm:mb-6">
        <h1 className="text-base sm:text-lg lg:text-[22px] font-semibold text-[#212121] mb-3 sm:mb-4 leading-snug sm:leading-[26px]">
          Analyze performance and summarize major operational insights based on the data.
        </h1>

        {/* Header Info Row */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-sm text-[#424242]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-2 text-[#424242] text-xs sm:text-[12px]">
              Answer with:
              <span className="border border-[#EBEDEF] bg-[#F8FAFC] 
                               rounded-sm px-2 sm:px-3 py-[3px] sm:py-[4px] text-[#424242] text-xs">
                GPT-4o (latest)
              </span>
            </span>

            <div className="border border-[#EBEDEF] bg-[#F8FAFC] p-[3px] sm:p-[2px] flex items-center justify-center rounded-sm cursor-pointer">
              <Document size={18} className="text-[#768EFF]" />
            </div>
          </div>

          <p className="text-[#757575] text-xs sm:text-[12px]">11:05 PM</p>
        </div>
      </div>

      {/* Summary Section */}
      <div className="p-3 sm:p-4 mb-4 border border-[#EBEDEF] bg-[#F8FAFC] rounded-md">
        <h2 className="font-semibold text-[#212121] mb-2 leading-[22px] sm:leading-[23px] text-sm sm:text-base">
          Summary
        </h2>
        <p className="text-[#424242] text-xs sm:text-sm leading-[20px] sm:leading-[22px] break-words">
          {summary}
        </p>
      </div>

      {/* Key Highlights Section */}
      <div>
        <h3 className="font-semibold text-[#212121] mb-2 text-sm sm:text-base leading-[22px]">
          Key Highlights
        </h3>
        <ul className="list-disc list-inside text-xs sm:text-sm text-[#424242] space-y-[3px] leading-[18px] sm:leading-[20px]">
          {highlights.map((point, i) => (
            <li key={i} className="break-words">{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
