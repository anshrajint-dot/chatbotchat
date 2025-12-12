import React from "react";
import "./Chatbox.css";

function formatResponse(text) {
  // Convert markdown-style bullets and new lines to <ul><li>
  return (
    "<ul><li>" +
    text
      .replace(/\n\n/g, "</li></ul><ul><li>")
      .replace(/\n/g, "</li><li>")
      .replace(/\*/g, "") +
    "</li></ul>"
  );
}

const Chatbox = ({ messages }) => {
  return (
    <div className="chatbox">
      {messages.map((msg, index) => (
        <div
          key={index}
          className={msg.sender === "You" ? "userMsg" : "botMsg"}
        >
          {msg.sender === "Bot" ? (
            <div
              dangerouslySetInnerHTML={{ __html: formatResponse(msg.text) }}
            />
          ) : (
            msg.text
          )}
        </div>
      ))}
    </div>
  );
};

export default Chatbox;
