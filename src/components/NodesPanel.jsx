import React from "react";
//Thsi is out Node Panel from where we will drag our component.
export default function NodesPanel({ onDragStart }) {
  return (
    <div>
      <h2 className="font-bold mb-2 text-blue-800">Nodes Panel</h2>
      <div
        className="bg-white border border-blue-400 text-blue-600 flex flex-col items-center justify-center p-4 rounded-md shadow-sm w-36 h-24 cursor-move hover:shadow-md transition"
        draggable
        onDragStart={(e) => onDragStart(e, "textNode")}
      >
        {/* Icon */}
        💬
        {/* Label */}
        <span className="text-sm font-medium">Messages</span>
      </div>

      {/* We can Add Image */}

      {/* <div
        className="bg-white border border-blue-400 text-blue-600 flex flex-col items-center justify-center p-4 rounded-md shadow-sm w-36 h-24 cursor-move hover:shadow-md transition"
        draggable
        onDragStart={(e) => onDragStart(e, "textNode")}
      >
        💬
        <span className="text-sm font-medium">Images</span>
      </div> */}


    </div>
  );
}

