import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:2026";

const Notification = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [newNotification, setNewNotification] = useState("");

  const fetchNotifications = async () => {
    const res = await fetch(`${API_URL}/notifications`);
    const data = await res.json();
    // sort notifications by date (newest first)
    const sorted = data
      .map((n) => ({
        ...n,
        createdAt: n.createdAt || new Date().toISOString(), // fallback
      }))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    setNotifications(sorted);
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newNotification.trim()) return;

    const notificationData = {
      title: newNotification,
      createdAt: new Date().toISOString(), // timestamp added here
    };

    await fetch(`${API_URL}/notifications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(notificationData),
    });

    setNewNotification("");
    fetchNotifications();
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure to delete this notification?"
    );
    if (!confirmDelete) return;

    await fetch(`${API_URL}/notifications/${id}`, {
      method: "DELETE",
    });

    fetchNotifications();
  };

  return (
    <div style={styles.container}>
      <button style={styles.backBtn} onClick={() => navigate("/admindashboard")}>
        ⬅ Back
      </button>

      <div style={styles.card}>
        <h2 style={styles.heading}>Add Notification</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            value={newNotification}
            onChange={(e) => setNewNotification(e.target.value)}
            placeholder="Enter notification"
          />
          <button style={styles.sendBtn}>Send</button>
        </form>
      </div>

      <div style={styles.card}>
        <h2 style={styles.heading}>Notifications</h2>
        <ul style={styles.list}>
          {notifications.map((n) => (
            <li key={n.id} style={styles.listItem}>
              <div>
                <b>{n.title}</b>
                <br />
                <small style={styles.date}>
                  {new Date(n.createdAt).toLocaleString()} {/* display readable date */}
                </small>
              </div>

              <button
                style={styles.deleteBtn}
                onClick={() => handleDelete(n.id)}
              >
                🗑 Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "30px",
    background: "#CAE9FF", // fixed typo from F#CAE9F
    minHeight: "100vh",
    fontFamily: "Segoe UI, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  backBtn: {
    alignSelf: "flex-start",
    marginBottom: "20px",
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    background: "#5FA8D3",
    color: "white",
    cursor: "pointer",
    fontSize: "16px",
  },

  card: {
    background: "#ffffff",
    padding: "30px",
    marginBottom: "25px",
    borderRadius: "16px",
    boxShadow: "0 6px 14px rgba(0,0,0,0.15)",
    width: "100%",
    maxWidth: "800px",
  },

  heading: {
    marginBottom: "20px",
    color: "#1B4965",
    fontSize: "26px",
    textAlign: "center",
  },

  form: {
    display: "flex",
    gap: "14px",
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    outline: "none",
    fontSize: "16px",
  },

  sendBtn: {
    padding: "10px 20px",
    borderRadius: "10px",
    border: "none",
    background: "#5FA8D3",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "16px",
  },

  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },

  listItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "16px",
  },

  date: {
    color: "#6b7280",
    fontSize: "14px",
  },

  deleteBtn: {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    background: "#ef4444",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
  },
};

export default Notification;