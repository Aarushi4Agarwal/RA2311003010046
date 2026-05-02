import React, { useEffect, useState } from "react";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [seen, setSeen] = useState([]);

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/notifications");
      const data = await res.json();
      setNotifications(data.data || []);
    } catch (err) {
      console.error("Error fetching data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const markAsSeen = (id) => {
    if (!seen.includes(id)) {
      setSeen([...seen, id]);
    }
  };


  const filtered =
    filter === "All"
      ? notifications
      : notifications.filter((n) => n.Type === filter);

  //Priority (top 5)
  const priority = notifications.slice(0, 5);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>📢 Campus Notifications</h1>

      {/* FILTER BUTTONS */}
      <div style={{ marginBottom: "20px" }}>
        {["All", "Placement", "Result", "Event"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            style={{
              marginRight: "10px",
              padding: "6px 12px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              cursor: "pointer",
              background: filter === type ? "#333" : "#f0f0f0",
              color: filter === type ? "#fff" : "#000"
            }}
          >
            {type}
          </button>
        ))}
      </div>

      {}
      <h2>Priority Notifications</h2>
      {priority.map((n) => (
        <div
          key={n.ID}
          onClick={() => markAsSeen(n.ID)}
          style={{
            border: "1px solid #ddd",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "10px",
            background: "#fff3cd",
            cursor: "pointer",
            opacity: seen.includes(n.ID) ? 0.5 : 1
          }}
        >
          <strong>{n.Type}</strong>
          <p>{n.Message}</p>
          <small>{n.Timestamp}</small>
        </div>
      ))}

      {}
      <h2 style={{ marginTop: "30px" }}>📋 All Notifications</h2>
      {filtered.map((n) => (
        <div
          key={n.ID}
          onClick={() => markAsSeen(n.ID)}
          style={{
            border: "1px solid #ccc",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "10px",
            background:
              n.Type === "Placement"
                ? "#e6ffe6"
                : n.Type === "Result"
                ? "#e6f0ff"
                : "#fff5e6",
            cursor: "pointer",
            opacity: seen.includes(n.ID) ? 0.5 : 1,
            transition: "0.2s"
          }}
        >
          <strong>{n.Type}</strong>
          <p>{n.Message}</p>
          <small>{n.Timestamp}</small>
        </div>
      ))}
    </div>
  );
}

export default App;