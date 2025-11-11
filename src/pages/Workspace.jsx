import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "../features/projects/projectsSlice";
import SummaryCard from "../components/SummaryCard";
import ChatHeader from "../components/ChatHeader";
import ChatInput from "../components/ChatInput";

export default function Workspace() {
  const dispatch = useDispatch();
  const { items, status, activeProjectId } = useSelector(
    (state) => state.projects
  );

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  if (status === "loading")
    return <p className="p-6 text-[#757575]">Loading projects...</p>;
  if (status === "failed")
    return <p className="p-6 text-red-600">Error loading data</p>;
  if (!items || items.length === 0)
    return <p className="p-6 text-[#757575]">No projects found.</p>;

  const project = items.find((p) => p.id === activeProjectId);

  return (
    <div className="flex-1 flex flex-col h-screen bg-[#FFFFFF] font-[Messina Sans]">
      {project ? (
        <>
          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto pb-24 md:pb-0 hide-scrollbar">
            <ChatHeader title={project.name} tag={project.tag} />
            <SummaryCard
              summary={project.summary}
              highlights={project.highlights}
            />
          </div>

          {/* ChatInput: fixed only on mobile, normal flow on desktop */}
          <div className="fixed bottom-0 left-0 w-full bg-white p-4 py-2 md:relative md:bottom-auto">
            <ChatInput />
          </div>

          {/* Footer */}
          <footer className="w-full text-center text-xs text-[#757575] p-2">
            This is not investment advice; please do your own research or consult a financial advisor.
          </footer>
        </>
      ) : (
        <p className="text-[#757575] p-6">Select a project to view details</p>
      )}
    </div>
  );
}
