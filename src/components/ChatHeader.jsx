export default function ChatHeader({ title, tag }) {
  return (
    <div
      className="font-[Messina Sans] border-l border-b border-[#EBEDEF] px-8 sm:px-5 md:px-6 py-5 flex flex-wrap sm:flex-nowrap sm:mt-0 mt-14 items-center justify-between sm:justify-start gap-2 sm:gap-3 bg-white"
    >
      {/* Title */}
      <h1
        className="text-[16px] sm:text-[18px] md:text-[20px] font-semibold text-[#212121] leading-tight flex items-center"
      >
        {title}
      </h1>

      {/* Tag */}
      <span
        className="text-xs sm:text-sm text-[#757575] border border-[#768EFF] px-2 py-[2px] sm:py-[3px] rounded-md flex items-center justify-center bg-[#FAFBFC] whitespace-nowrap"
      >
        {tag}
      </span>
    </div>
  );
}
