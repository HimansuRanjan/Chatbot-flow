import React, { useState } from "react";
import { ArrowLeft } from "lucide-react"; // optional back icon

export default function SettingsPanel({ node, updateNode, clearSelection }) {
  const [text, setText] = useState(node.data.text);

  const onSave = () => {
    updateNode(text);
    clearSelection();
  };

  return (
    <div className="w-full h-full bg-white border rounded-md shadow-sm flex flex-col">
      {/* Header */}
      <div className="flex items-center border-b px-4 py-2">
        <button onClick={onSave} className="bg-inherit border border-blue-500 mr-2 text-gray-500 hover:text-gray-800 hover:border-blue-900">
          <ArrowLeft size={18} />
        </button>
        <h2 className="text-sm font-medium flex-1 text-center text-black">Message</h2>
      </div>

      {/* Body */}
      <div className="flex-1 p-4 space-y-3">
        <label className="text-xs text-gray-500">Text</label>
        <textarea
          className="bg-inherit w-full border rounded-md p-2 text-sm text-black focus:outline-none focus:ring-1 focus:ring-blue-400"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

    </div>
  );
}

