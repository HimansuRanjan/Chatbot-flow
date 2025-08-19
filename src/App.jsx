import React from "react";
import FlowBuilder from "./components/FlowBuilder";
import { ReactFlowProvider } from "@xyflow/react";

export default function App() {
  return (
    <div className="w-screen h-screen">
      <ReactFlowProvider>
        <FlowBuilder />
      </ReactFlowProvider>
    </div>
  );
}
