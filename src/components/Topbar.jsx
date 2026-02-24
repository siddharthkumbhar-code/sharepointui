export default function Topbar() {
  return (
    <div className="bg-white border-b px-6 py-4 flex justify-between items-center shadow-sm">

      <h2 className="text-xl font-semibold text-gray-700">
        Documents
      </h2>

      <div className="flex items-center gap-3">

        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Upload
        </button>

        <button className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900">
          New Folder
        </button>

        <button className="border px-4 py-2 rounded hover:bg-gray-100">
          Refresh
        </button>

        <input
          type="text"
          placeholder="Search files..."
          className="border px-3 py-2 rounded w-64"
        />

      </div>
    </div>
  );
}