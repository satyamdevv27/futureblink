import { useState, useEffect } from "react";
import ReactFlow from "reactflow";
import "reactflow/dist/style.css";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const backendurl = "https://futureblink-j07d.onrender.com";

  // 👉 HANDLE SCREEN RESIZE
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // 👉 RUN FLOW
  const runFlow = async () => {
    try {
      if (!input.trim()) {
        alert("Please enter text");
        return;
      }

      setLoading(true);

      const res = await fetch(`${backendurl}/api/ask-ai`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: input }),
      });

      const data = await res.json();

      if (data.answer) {
        setOutput(data.answer.replace(/\n/g, ""));
      } else {
        setOutput("Error: " + (data.error || JSON.stringify(data)));
      }

      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  // 👉 SAVE DATA
  const saveData = async () => {
    try {
      if (!input || !output) {
        alert("Run flow first!");
        return;
      }

      const res = await fetch(`${backendurl}/api/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: input,
          response: output,
        }),
      });

      const data = await res.json();
      alert(data.message || "Saved!");
    } catch (error) {
      console.error(error);
    }
  };

  // 👉 NODES (RESPONSIVE)
  const nodes = [
    {
      id: "1",
      position: isMobile ? { x: 50, y: 100 } : { x: 100, y: 120 },
      style: {
        width: isMobile ? 220 : 250,
        padding: 10,
        borderRadius: "10px",
        background: "#ffffff",
      },
      data: {
        label: (
          <textarea
            placeholder="Enter your prompt..."
            style={{
              width: "100%",
              height: 100,
              border: "none",
              outline: "none",
              resize: "none",
            }}
            onChange={(e) => setInput(e.target.value)}
          />
        ),
      },
    },
    {
      id: "2",
      position: isMobile
        ? { x: 50, y: 260 } // 👈 mobile pe neeche
        : { x: 450, y: 120 },
      style: {
        width: isMobile ? 220 : 300,
        padding: 12,
        borderRadius: "10px",
        background: "#ffffff",
        overflow: "hidden",
      },
      data: {
        label: (
          <div
            style={{
              width: "100%",
              wordWrap: "break-word",
              whiteSpace: "pre-wrap",
              color: "#000",
              maxHeight: 150,
              overflowY: "auto",
            }}
          >
            {loading
              ? "⏳ Loading..."
              : output || "AI response will appear here..."}
          </div>
        ),
      },
    },
  ];

  // 👉 EDGES
  const edges = [{ id: "e1-2", source: "1", target: "2" }];

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        background: "linear-gradient(to right, #141e30, #243b55)",
        color: "white",
      }}
    >
      {/* BUTTONS */}
      <div
        style={{
          padding: 20,
          display: "flex",
          flexDirection: isMobile ? "column" : "row",
          gap: "10px",
        }}
      >
        <button
          onClick={runFlow}
          disabled={loading}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            fontWeight: "bold",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          }}
          onMouseOver={(e) => (e.target.style.opacity = 0.8)}
          onMouseOut={(e) => (e.target.style.opacity = 1)}
        >
          Run Flow 🚀
        </button>

        <button
          onClick={saveData}
          style={{
            padding: "12px 24px",
            fontSize: "16px",
            fontWeight: "bold",
            backgroundColor: "#2196F3",
            color: "white",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          }}
          onMouseOver={(e) => (e.target.style.opacity = 0.8)}
          onMouseOut={(e) => (e.target.style.opacity = 1)}
        >
          Save 💾
        </button>
      </div>

      {/* FLOW */}
      <ReactFlow nodes={nodes} edges={edges} fitView />
    </div>
  );
}

export default App;
