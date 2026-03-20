import React, { useState } from "react";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");


  // 👉 API CALL
  const runFlow = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/ask-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await res.json();
      setOutput(data.answer.replace(/\n/g, ""));
    } catch (error) {
      console.error(error);
    }
  };


  // 👉 Nodes
  const nodes = [
    {
      id: "1",
      position: { x: 100, y: 100 },
      data: {
        label: (
          <textarea
            placeholder="Enter your prompt..."
            style={{ width: 200, height: 100 }}
            onChange={(e) => setInput(e.target.value)}
          />
        ),
      },
    },
    {
      id: "2",
      position: { x: 400, y: 100 },
      data: {
        label: (
          <div style={{ width: 200 }}>
            {output || "AI response will appear here..."}
          </div>
        ),
      },
    },
  ];

  // 👉 Edge (connection line)
  const edges = [{ id: "e1-2", source: "1", target: "2 " }];

  return (
    <div style={{ height: "100vh" }}>
      <button onClick={runFlow} style={{ margin: 10 }}>
        Run Flow 🚀
      </button>

      <ReactFlow nodes={nodes} edges={edges} />
    </div>
  );
}

export default App;