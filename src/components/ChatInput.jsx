import { SendAlt, Upload, Document, ChevronDown } from "@carbon/icons-react";
import { useState } from "react";

export default function ChatInput() {
  const [selectedModel, setSelectedModel] = useState("GPT-4o (Latest)");
  const [showModels, setShowModels] = useState(false);

  const models = ["GPT-4o (Latest)", "GPT-4 Turbo"];

  return (
    <div className="font-[Messina Sans] bg-[#FFFFFF] border-t border-[#EBEDEF] px-3 sm:px-6 py-3 sm:py-5">
      <div className="border border-[#EBEDEF] rounded-xl p-3 sm:p-4 shadow-sm bg-[#FAFAFA] flex flex-col gap-3">

        {/* Input Field */}
        <input
          type="text"
          placeholder="Ask questions..."
          className="text-sm sm:text-base pb-4 sm:pb-8 text-[#212121] bg-transparent focus:outline-none placeholder-[#757575]"
        />

        {/* Toolbar */}
        <div className="flex items-center justify-between flex-wrap gap-3 sm:gap-4">

          {/* Left Side Icons */}
          <div className="flex items-center gap-3 text-[#616161]">
            <button
              aria-label="Upload File"
              className="hover:text-[#212121] transition-colors duration-150"
            >
              <Upload size={20} />
            </button>

            <button
              aria-label="Attach Document"
              className="hover:text-[#212121] transition-colors duration-150"
            >
              <div className="border border-[#768EFF] bg-[#E9ECFF] p-[2px] flex items-center justify-center rounded-sm cursor-pointer">
                <Document size={20} className="text-[#768EFF]" />
              </div>
            </button>
          </div>

          {/* Right Side: Model + Send */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Desktop Select Dropdown */}
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="hidden sm:block text-sm text-[#424242] border border-[#EBEDEF] rounded-md px-2 py-[6px] bg-white focus:outline-none focus:ring-1 focus:ring-[#D0D0D0]"
            >
              {models.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>

            {/* Mobile Dropdown Icon */}
            <div className="relative sm:hidden">
              <button
                onClick={() => setShowModels(!showModels)}
                className="flex items-center gap-1 border border-[#EBEDEF] rounded-md px-2 py-[6px] bg-white text-[#424242] hover:border-[#D0D0D0] transition-all"
              >
                <ChevronDown size={18} className="text-[#616161]" />
              </button>

              {showModels && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-[#EBEDEF] rounded-md shadow-lg z-50">
                  {models.map((model) => (
                    <button
                      key={model}
                      onClick={() => {
                        setSelectedModel(model);
                        setShowModels(false);
                      }}
                      className="w-full text-left text-sm px-3 py-2 hover:bg-[#F5F5F5]"
                    >
                      {model}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Send Button */}
            <button
              aria-label="Send Message"
              className="hover:scale-105 active:scale-95 transition-transform duration-150"
            >
              <div className="border border-[#768EFF] bg-[#A1AFFF] p-[6px] flex items-center justify-center rounded-md cursor-pointer">
                <SendAlt size={20} className="text-white" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
