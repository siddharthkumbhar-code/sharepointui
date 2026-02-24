import { useState } from "react";

export default function FileTable() {

  const [files, setFiles] = useState([
    { id: 1, name: "csharp.pdf", size: "9 MB", date: "11 Feb 2026", type:"file" },
    { id: 2, name: "notes.txt", size: "6 KB", date: "10 Feb 2026", type:"file" },
    { id: 3, name: "Designs", size: "--", date: "9 Feb 2026", type:"folder" },
  ]);

  const deleteFile = (id) => {
    setFiles(files.filter(file => file.id !== id));
  };

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">

      {/* breadcrumb */}
      <div className="p-4 border-b bg-gray-50 text-sm text-gray-600">
        Home / Documents
      </div>

      <table className="w-full">
        <thead className="bg-gray-100 text-gray-600 text-sm">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Size</th>
            <th className="p-4 text-left">Last Modified</th>
            <th className="p-4 text-left">Actions</th>
          </tr>
        </thead>

        <tbody>
          {files.map(file => (
            <tr key={file.id} className="border-t hover:bg-gray-50">
              
              <td className="p-4 font-medium flex items-center gap-2">
                {file.type === "folder" ? "📁" : "📄"}
                {file.name}
              </td>

              <td className="p-4">{file.size}</td>
              <td className="p-4">{file.date}</td>

              <td className="p-4 space-x-3">
                <button className="text-blue-600 hover:underline">Rename</button>
                <button className="text-green-600 hover:underline">Move</button>
                <button className="text-purple-600 hover:underline">Copy</button>
                <button 
                  onClick={()=>deleteFile(file.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}