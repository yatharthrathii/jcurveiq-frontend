import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar } from "../features/ui/uiSlice";
import { setActiveProjectId } from "../features/projects/projectsSlice";
import { motion, AnimatePresence } from "framer-motion";
import {
  StarFilled,
  Add,
  Search,
  Box,
  Settings,
  RightPanelOpen,
  User,
  Menu,
  Close,
} from "@carbon/icons-react";
import { useState, useEffect } from "react";

export default function SidebarLeft() {
  const dispatch = useDispatch();
  const collapsed = useSelector((state) => state.ui.isSidebarCollapsed);
  const { items, activeProjectId } = useSelector((state) => state.projects);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Window resize listener
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Mobile Navbar */}
      <div className="md:hidden fixed top-0 left-0 w-full flex items-center justify-between px-4 py-3 bg-[#FAFBFC] border-b border-[#EBEDEF] z-40">
        <div className="flex items-center gap-2">
          <StarFilled size={24} className="text-[#5073FF]" />
          <h1 className="font-bold text-[#212121] text-lg">LOGO</h1>
        </div>

        {/* Animated Hamburger */}
        <motion.button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-[#616161] relative w-8 h-8 flex items-center justify-center"
          whileTap={{ scale: 0.9 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="absolute"
              >
                <Close size={24} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="absolute"
              >
                <Menu size={24} />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Sidebar */}
      <motion.div
        initial={{
          x: isMobile && !mobileOpen ? -300 : 0,
          width: collapsed ? 72 : 250,
        }}
        animate={{
          x: isMobile ? (mobileOpen ? 0 : -300) : 0,
          width: collapsed ? 72 : 250,
        }}
        transition={{
          duration: 0.35,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className={`fixed md:static top-0 left-0 h-screen z-50 bg-[#FAFBFC] border-r border-[#EBEDEF] flex flex-col justify-between font-[Messina Sans] text-[13px] leading-[23px]
          ${mobileOpen ? "shadow-xl" : "md:shadow-none"}
        `}
      >
        {/* Header */}
        <div className="mt-14 md:mt-0">
          <div className="hidden md:flex items-center justify-between px-4 pt-4">
            {!collapsed && (
              <div className="flex items-center gap-2">
                <StarFilled size={24} className="text-[#5073FF]" />
                <h1 className="text-lg font-bold text-[#212121]">LOGO</h1>
              </div>
            )}
            <button
              aria-label="Toggle sidebar"
              onClick={() => dispatch(toggleSidebar())}
              className="text-[#616161] hover:text-[#212121] transition-colors"
            >
              {collapsed ? (
                <StarFilled
                  size={24}
                  className="text-[#5073FF] cursor-pointer"
                />
              ) : (
                <RightPanelOpen size={20} className="cursor-pointer" />
              )}
            </button>
          </div>

          {/* Menu */}
          <div className="mt-6 flex flex-col gap-3 px-4">
            {[
              { icon: <Add size={20} />, label: "New Project" },
              { icon: <Search size={20} />, label: "Search In Project" },
              { icon: <Box size={20} />, label: "Archived Projects" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 text-[#424242] hover:text-[#212121] cursor-pointer transition-all px-1"
              >
                {item.icon}
                {!collapsed && <span>{item.label}</span>}
              </div>
            ))}
          </div>

          {/* Project List */}
          <div className="mt-6 border-t border-[#EBEDEF] pt-4">
            {!collapsed && (
              <>
                <p className="text-xs text-[#757575] uppercase mb-3 tracking-wide px-4">
                  Your Projects ({items.length})
                </p>

                <ul className="flex flex-col gap-1">
                  {items.map((p) => (
                    <li
                      key={p.id}
                      onClick={() => {
                        dispatch(setActiveProjectId(p.id));
                        setMobileOpen(false);
                      }}
                      className={`cursor-pointer transition-all duration-50 px-4 py-2
                        ${p.id === activeProjectId
                          ? "bg-[#F5F7FA] border-r-2 border-[#5073FF]"
                          : "hover:bg-[#F5F7FA]"
                        }`}
                    >
                      <div className="text-sm text-[#212121] font-medium mb-1">
                        {p.name}
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="border border-[#5073FF] text-[11px] px-2 py-[1px] rounded text-[#757575]">
                          {p.tag || "Tag 1"}
                        </span>
                        <span className="text-[#757575] text-xs">
                          {p.date || "Sept 20"}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#EBEDEF]">
          {collapsed ? (
            <div className="flex flex-col items-center gap-4 py-4">
              <User
                size={20}
                className="text-[#616161] cursor-pointer hover:text-[#212121]"
              />
              <Settings
                size={20}
                className="text-[#616161] cursor-pointer hover:text-[#212121]"
              />
            </div>
          ) : (
            <div className="flex items-center justify-between px-4 py-3 text-xs text-[#757575]">
              <div className="flex items-center gap-2">
                <User size={20} className="text-[#616161]" />
                <span>User Profile</span>
              </div>
              <Settings
                size={20}
                className="text-[#616161] cursor-pointer hover:text-[#212121]"
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* Overlay */}
      <AnimatePresence>
        {mobileOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 md:hidden z-40"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
