"use client";

import { useEffect, useState } from "react";

export default function HomePage() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchFeedbacks = async () => {
    const res = await fetch("/api/feedback");
    const data = await res.json();
    setFeedbacks(data);
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!message.trim()) return;
    alert("message cannot be empty");
    setLoading(true);
    
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    setFeedbacks((prev) => [ ...prev]);
    setMessage("");
    setLoading(false);
  };
     const markReviewed = async (id) => {
      const res = await fetch(`/api/feedback/${id}`, {
        method: "PUT",
        body: JSON.stringify({ id }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const updated =await res.json();
      setFeedbacks((prev) =>
        prev.map((fb) => (fb.id === id ? updated : fb))
      );
    };

    return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Mini Feedback Board</h1>
      <form onSubmit={handleSubmit} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Write your feedback"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ padding: "0.5rem", width: "300px" }}
        />
        <button type="submit" disabled={loading} style={{ marginLeft: "1rem" }}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {feedbacks.map((f) => (
          <li
            key={f.id}
            style={{
              marginBottom: "0.5rem",
              padding: "0.5rem",
              border: "1px solid #ccc",
              background: f.reviewed ? "#d3ffd3" : "#fff",
            }}
          >
            {f.message}{" "}
            {!f.reviewed && (
              <button
                onClick={() => markReviewed(f.id)}
                style={{ marginLeft: "1rem" }}
              >
                Mark Reviewed
              </button>
            )}
            {f.reviewed && <span style={{ marginLeft: "1rem" }}>✅ Reviewed</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}