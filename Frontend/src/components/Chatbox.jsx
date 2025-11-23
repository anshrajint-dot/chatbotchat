export default function ChatBox({ chat }) {
  return (
    <div style={{ marginTop: 20, width: "60%", margin: "auto", textAlign: "left" }}>
      {chat.map((c, i) => (
        <div key={i} style={{ marginBottom: 12 }}>
          <b>You:</b> {c.q}
          <br />
          <b>Bot:</b> {c.a}
        </div>
      ))}
    </div>
  );
}
