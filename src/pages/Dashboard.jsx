import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import FileTable from "../components/FileTable";

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-100">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden">

        <Topbar />

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <FileTable />
        </div>

      </div>
    </div>
  );
}