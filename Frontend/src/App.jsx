import { useState } from "react";
import TextInput from "./components/TextInput";
import ChatBox from "./components/ChatBox";

export default function App() {
  const [chat, setChat] = useState([]);

  const addChat = (q, a) => setChat([...chat, { q, a }]);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>💬 Chatbot - Gemini AI</h1>
      <TextInput onReply={addChat} />
      <ChatBox chat={chat} />
    </div>
  );
}
