import { Search, Maximize, RightPanelOpen, Filter } from "@carbon/icons-react";

export default function SidebarRight() {
  return (
    // Hide on small & medium screens, visible only on large (1024px)
    <div className="hidden lg:flex flex-col bg-[#F8FAFC] w-[20rem] border-l border-[#EBEDEF] font-[Messina Sans] text-[13px] leading-[23px] transition-all duration-300">

      {/* Header */}
      <div className="bg-white flex items-center justify-between border-b border-[#EBEDEF] px-6 py-6">
        <div className="flex items-center gap-2">
          <h1 className="text-[#757575] font-semibold text-sm">Notebook</h1>
          <Maximize
            size={16}
            className="text-[#616161] cursor-pointer hover:text-[#212121] transition-colors"
          />
        </div>
        <RightPanelOpen
          size={16}
          className="text-[#616161] rotate-270 cursor-pointer hover:text-[#212121] transition-colors"
        />
      </div>

      {/* Search & Filter */}
      <div className="flex items-center gap-3 px-4 py-4 bg-[#FAFBFC]">
        <div className="flex items-center flex-grow border border-[#EBEDEF] rounded-md overflow-hidden">
          <input
            type="text"
            placeholder="Search"
            className="flex-grow px-3 py-2 text-sm text-[#212121] placeholder-[#757575] focus:outline-none bg-transparent"
          />
          <div className="bg-[#A1AFFF] p-[2px] flex items-center justify-center rounded-sm mr-2">
            <Search size={20} className="text-white p-0.5 cursor-pointer" />
          </div>
        </div>
        <Filter
          size={20}
          className="text-[#424242] cursor-pointer hover:text-[#212121] transition-colors"
        />
      </div>

      {/* Notes Section */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <div className="border border-[#EBEDEF] rounded-xl p-3 bg-white shadow-sm hover:shadow transition-shadow duration-200">
          <h3 className="text-sm font-semibold text-[#757575]">Summary</h3>
          <span className="text-xs text-[#757575]">Sep 20, 11:05 PM</span>
          <p className="text-xs text-[#424242] mt-2">
            The project shows improvement in overall efficiency, with...
          </p>
        </div>
      </div>
    </div>
  );
}
