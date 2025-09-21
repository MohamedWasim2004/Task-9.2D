import React, { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import ReactMarkdown from "react-markdown";

export default function PostQuestion() {
  const [title, setTitle] = useState("");
  const [code, setCode] = useState(`// Example
function sum(a, b) { return a + b }`);
  const [markdown, setMarkdown] = useState(
    `**Describe your question here**\n- What error?\n- What did you try?\n- Expected vs actual?`
  );

  function handleSubmit(e) {
    e.preventDefault();
    localStorage.setItem("lastPost", JSON.stringify({ title, code, markdown, ts: Date.now() }));
    alert("Post saved locally (demo).");
  }

  return (
    <div style={{ maxWidth: 1000, margin: "40px auto", padding: 16 }}>
      <h1>Create Post</h1>
      <label style={{ fontWeight: 600 }}>Title</label>
      <input value={title} onChange={(e)=>setTitle(e.target.value)}
             style={{ width:"100%", margin:"8px 0 16px", padding:10, borderRadius:8, border:"1px solid #ddd" }}/>
      <label style={{ fontWeight: 600 }}>Code</label>
      <CodeMirror value={code} height="240px" extensions={[javascript()]} onChange={setCode} />
      <label style={{ fontWeight: 600, marginTop:16, display:"block" }}>Description (Markdown)</label>
      <textarea value={markdown} onChange={(e)=>setMarkdown(e.target.value)} rows={8}
                style={{ width:"100%", padding:10, borderRadius:8, border:"1px solid #ddd", marginBottom:16 }}/>
      <h3>Live Preview</h3>
      <div style={{ border:"1px solid #eee", borderRadius:8, padding:12, background:"#fafafa" }}>
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
      <button type="button" onClick={handleSubmit}
              style={{ marginTop:16, padding:"10px 16px", borderRadius:8, border:"none",
                       background:"#2563eb", color:"#fff", fontWeight:600, cursor:"pointer" }}>
        Submit
      </button>
    </div>
  );
}
