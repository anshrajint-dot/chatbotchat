import { useState } from "react";
import { sendVoiceText } from "../api";

export default function TextInput({ onReply }) {
  const [message, setMessage] = useState("");

  const handleSend = async () => {
    if (!message.trim()) return;
    const reply = await sendVoiceText(message);
    onReply(message, reply);
    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div style={{ marginTop: 20 }}>
      <input
        type="text"
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}   // <-- ENTER triggers send
        style={{
          width: "60%",
          padding: 10,
          fontSize: 16,
        }}
      />
      <button onClick={handleSend} style={{ padding: 10, marginLeft: 10 }}>
        Send
      </button>
    </div>
  );
}
