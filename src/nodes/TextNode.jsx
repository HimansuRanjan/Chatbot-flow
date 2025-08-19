import React from "react";
import { Handle, Position } from "@xyflow/react";

export default function TextNode({ data }) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 w-35">
      {/* Header */}
      <div className="flex items-center justify-between bg-teal-100 text-teal-800 px-3 py-1.5 rounded-t-lg text-sm font-medium">
          💬 Send Message
      </div>

      {/* Message body */}
      <div className="px-3 py-2 text-gray-700 text-sm">
        {data.text || "Type your message..."}
      </div>

      {/* Handles */}
      <Handle type="target" position={Position.Left} className="w-2 h-2 bg-red-600"/>
      <Handle type="source" position={Position.Right} className="w-2 h-2 bg-gray-400" />
    </div>
  );
}
