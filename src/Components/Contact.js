import React from "react";

const Contact = () => {
  const hoverColor = "#2563eb";

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Contact Us</h1>

      <p style={styles.text}>
        Have questions? We’d love to hear from you.
      </p>

      {/* Email */}
      <p style={styles.text}>
        <strong>Email:</strong>{" "}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=support@successonlinecourse.com"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
          onMouseEnter={(e) => (e.target.style.color = hoverColor)}
          onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
        >
          support@successonlinecourse.com
        </a>
      </p>

      {/* Phone */}
      <p style={styles.text}>
        <strong>Phone:</strong>{" "}
        <a
          href="tel:+919876543210"
          style={styles.link}
          onMouseEnter={(e) => (e.target.style.color = hoverColor)}
          onMouseLeave={(e) => (e.target.style.color = styles.link.color)}
        >
          +91 98765 43210
        </a>
      </p>

      {/* Address */}
      <p style={styles.text}>
        <strong>Address:</strong> Bengaluru, Karnataka, India
      </p>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    maxWidth: "900px",
    margin: "auto",
    fontFamily: "Arial, sans-serif",
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
  },
  text: {
    fontSize: "16px",
    marginBottom: "12px",
  },
  link: {
    color: "#1d4ed8",
    textDecoration: "none",
    cursor: "pointer",
    transition: "color 0.3s ease",
  },
};

export default Contact;