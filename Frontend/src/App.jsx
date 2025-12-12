import { useState } from "react";
import TextInput from "./components/TextInput";
import ChatBox from "./components/ChatBox";

export default function App() {
  const [chat, setChat] = useState([]);

  const addChat = (q, a) => {
    // Add user message
    setChat(prev => [...prev, { sender: "You", text: q }]);
    // Add bot reply
    setChat(prev => [...prev, { sender: "Bot", text: a }]);
  };

  return (
    <div style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
      <h1>💬 Chatbot - Gemini AI</h1>
      <ChatBox messages={chat} />
      <TextInput onReply={addChat} />
    </div>
  );
}
