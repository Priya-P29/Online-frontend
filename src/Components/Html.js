import React from "react";
import { useNavigate } from "react-router-dom";

const JavaCourse = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>☕ Java Programming Course</h1>
        <p style={styles.subtitle}>
          Learn Java from basics to advanced with real-time examples
        </p>

        {/* COURSE INFO */}
        <div style={styles.card}>
          <h2>📘 What You Will Learn</h2>
          <ul>
            <li>Java Basics & Syntax</li>
            <li>OOP Concepts (Class, Object, Inheritance)</li>
            <li>Exception Handling</li>
            <li>Collections Framework</li>
            <li>File Handling</li>
            <li>Multithreading</li>
            <li>JDBC & Database Connectivity</li>
            <li>Spring Boot Basics</li>
          </ul>
        </div>

        {/* SAMPLE JAVA CODE */}
        <div style={styles.card}>
          <h2>💻 Sample Java Code</h2>
          <pre style={styles.code}>
{`public class HelloWorld {
  public static void main(String[] args) {
    System.out.println("Hello, Java!");
  }
}`}
          </pre>
        </div>

        {/* COURSE DETAILS */}
        <div style={styles.card}>
          <h2>🎓 Course Details</h2>
          <p><strong>Duration:</strong> 6 Weeks</p>
          <p><strong>Level:</strong> Beginner to Advanced</p>
          <p><strong>Fees:</strong> ₹ 2,999</p>

          <button
            style={styles.enrollBtn}
            onClick={() => navigate("/enroll/java")}
          >
            Enroll Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default JavaCourse;

/* ================= STYLES ================= */
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f8",
    display: "flex",
    justifyContent: "center",
    padding: 40,
  },
  container: {
    maxWidth: 900,
    width: "100%",
    background: "#ffffff",
    padding: 30,
    borderRadius: 16,
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  },
  title: {
    fontSize: 36,
    color: "#2c3e50",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: "#555",
    marginBottom: 30,
  },
  card: {
    background: "#f9f9f9",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  code: {
    background: "#272822",
    color: "#f8f8f2",
    padding: 15,
    borderRadius: 8,
    overflowX: "auto",
    fontSize: 14,
  },
  enrollBtn: {
    marginTop: 20,
    padding: "14px 24px",
    fontSize: 16,
    borderRadius: 10,
    border: "none",
    background: "#667eea",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
