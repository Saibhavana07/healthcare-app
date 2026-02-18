import React, { useState } from "react";

export default function Chatbot() {
  const [question, setQuestion] = useState("");
  const [responses, setResponses] = useState([]);

  const handleSend = () => {
    const lower = question.toLowerCase();
    let reply = "Sorry, I don't understand that.";

    if (lower.includes("hello")) reply = "Hello! How are you feeling today?";
    else if (lower.includes("health")) reply = "Remember to drink water, sleep well, and exercise!";
    else if (lower.includes("emergency")) reply = "Click the Emergency Alert button to send help!";
    else if (lower.includes("points")) reply = "Check your dashboard for points!";

    setResponses([...responses, { user: question, bot: reply }]);
    setQuestion("");
  };

  return (
    <div>
      <h2>AI Chatbot</h2>
      <div className="chat-window">
        {responses.map((r, idx) => (
          <div key={idx}>
            <p><strong>You:</strong> {r.user}</p>
            <p><strong>Bot:</strong> {r.bot}</p>
          </div>
        ))}
      </div>
      <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask something..." />
      <button onClick={handleSend}>Send</button>
    </div>
  );
}
