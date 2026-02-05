import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:2026";

const UserNotification = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetch(`${API_URL}/notifications`)
      .then((res) => res.json())
      .then((data) => setNotifications(data.reverse()))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}> Notifications</h2>

      {notifications.length === 0 ? (
        <p style={styles.empty}>No notifications yet</p>
      ) : (
        notifications.map((n) => (
          <div key={n.id} style={styles.card}>
            <div style={styles.icon}></div>

            <div style={styles.content}>
              <div style={styles.title}>{n.title}</div>
              <div style={styles.date}>
                {n.createdAt
                  ? new Date(n.createdAt).toLocaleString()
                  : "Just now"}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default UserNotification;

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px",
    background: "#CAE9FF", // ✅ bg color
    fontFamily: "Segoe UI, sans-serif",
    color: "#1B4965", // ✅ text color
  },

  heading: {
    textAlign: "center",
    fontSize: "32px",
    marginBottom: "30px",
    color: "#1B4965",
    fontWeight: "bold", // ✅ bold heading
  },

  empty: {
    textAlign: "center",
    fontSize: "18px",
    color: "#1B4965",
  },

  card: {
    display: "flex",
    alignItems: "center",
    background: "#ffffff",
    padding: "16px 20px",
    borderRadius: "14px",
    marginBottom: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.12)",
    transition: "0.3s",
  },

  icon: {
    fontSize: "26px",
    marginRight: "15px",
  },

  content: {
    flex: 1,
  },

  title: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#1B4965", // ✅ title text color
  },

  date: {
    marginTop: "5px",
    fontSize: "13px",
    color: "#1B4965", // ✅ date color
    opacity: 0.7,
  },
};