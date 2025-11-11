import SidebarLeft from "./components/SidebarLeft";
import SidebarRight from "./components/SidebarRight";
import Workspace from "./pages/Workspace";

export default function App() {
  return (
    <div className="flex h-screen">
      <SidebarLeft />
      <Workspace />
      <SidebarRight />
    </div>
  );
}
