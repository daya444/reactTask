import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [chatList, setChatList] = useState([]);

  const sendMessage = () => {
    if (message.trim() === "") return;

    const newMessage = {
      id: Date.now(),
      text: message,
      time: new Date().toLocaleTimeString(),
    };

    setChatList([...chatList, newMessage]);
    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "50px auto",
        padding: "20px",
        borderRadius: "15px",
        boxShadow: "0 0 15px rgba(0,0,0,0.1)",
        fontFamily: "Arial",
      }}
    >
      <h2>Mini Chat Application</h2>

      <p>Total Messages: {chatList.length}</p>

      <div style={{ display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "10px 15px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Send
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {chatList.length === 0 ? (
          <p>No messages yet...</p>
        ) : (
          chatList.map((chat) => (
            <div
              key={chat.id}
              style={{
                background: "#f4f4f4",
                padding: "10px",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            >
              <p>{chat.text}</p>
              <small>{chat.time}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;