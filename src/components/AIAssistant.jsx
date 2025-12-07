import { useState } from "react";
import "./AIAssistant.css";

function AIAssistant() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  function handleSend() {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { from: "user", text: input }]);
    setInput("");

    // Placeholder AI response
    setMessages(prev => [
      ...prev,
      { from: "ai", text: "I'm here to help you find books and navigate BookHub." }
    ]);
  }

  return (
    <div className="ai-box">
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <img 
          src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png" 
          alt="AI Assistant" 
          style={{ width: "40px", height: "40px" }}
        />
        <h3>AI Assistant</h3>
      </div>

      <div className="ai-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`msg ${msg.from}`}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="ai-input">
        <input
          type="text"
          value={input}
          placeholder="Ask me something..."
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default AIAssistant;