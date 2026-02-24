export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r h-full p-5 shadow-sm">
      <h1 className="text-xl font-bold mb-8 text-blue-600">
        SharePoint
      </h1>

      <div className="space-y-2">
        <div className="flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded cursor-pointer">
          📁 <span>Files</span>
        </div>
      </div>
    </div>
  );
}