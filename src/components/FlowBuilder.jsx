import React, { useCallback, useRef, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  addEdge,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import TextNode from "../nodes/TextNode";
import NodesPanel from "./NodesPanel";
import SettingsPanel from "./SettingsPanel";

const nodeTypes = { textNode: TextNode };

export default function FlowBuilder() {
  const reactFlowWrapper = useRef(null);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  const { screenToFlowPosition } = useReactFlow();

  // Drag start → pass node type
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  // Drop new node
  const onDrop = (event) => {
    event.preventDefault();
    const type = event.dataTransfer.getData("application/reactflow");
    if (!type) return;

    const bounds = reactFlowWrapper.current.getBoundingClientRect();
    const position = screenToFlowPosition({
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
    });

    const newNode = {
      id: `${+new Date()}`,
      type: "textNode",
      position,
      data: { text: "Type your Message" },
    };
    setNodes((nds) => nds.concat(newNode));
  };

  // Allow dropping
  const onDragOver = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  // ✅ Validation: Only one edge allowed from each source handle
  const onConnect = useCallback(
    (params) => {
      const existing = edges.find(
        (e) => e.source === params.source && e.sourceHandle === params.sourceHandle
      );
      if (existing) {
        alert("❌ Only one connection allowed per source handle!");
        return;
      }
      setEdges((eds) => addEdge(params, eds));
    },
    [edges]
  );

  // Select node
  const onNodeClick = (event, node) => setSelectedNode(node);

  // ✅ Save Flow Validation
  const saveFlow = () => {
    if (nodes.length > 1) {
      // Find nodes without incoming edges
      const targetNodeIds = new Set(edges.map((e) => e.target));
      const nodesWithoutTarget = nodes.filter((n) => !targetNodeIds.has(n.id));

      if (nodesWithoutTarget.length > 1) {
        alert("❌ Error: More than one node has no incoming connection!");
        return;
      }
    }

    // ✅ Passed validation
    console.log("Flow saved ✅", { nodes, edges });
    alert("✅ Flow saved successfully!");
  };

  return (
    <div className="flex w-full h-full">
      {/* Left Panel */}
      {/* Flow Area */}
      <div
        className="flex-1 bg-gray-100 border-spacing-1"
        ref={reactFlowWrapper}
        onDrop={onDrop}
        onDragOver={onDragOver}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>

      {/* Save Button */}
      <div className="absolute bottom-4 right-4">
        <button
          onClick={saveFlow}
          className="bg-blue-600 text-black px-4 py-2 rounded shadow"
        >
          Save Flow
        </button>
      </div>

      {/* Right Node Panel */}
      <div className="w-1/4 bg-gray-100 p-4 border-black-800">
        {selectedNode ? (
          <SettingsPanel
            node={selectedNode}
            updateNode={(text) =>
              setNodes((nds) =>
                nds.map((n) =>
                  n.id === selectedNode.id ? { ...n, data: { text } } : n
                )
              )
            }
            clearSelection={() => setSelectedNode(null)}
          />
        ) : (
          <NodesPanel onDragStart={onDragStart} />
        )}
      </div>

    </div>
  );
}

