import React from "react";

const Courses = () => {
  const courses = [
    "Full Stack Web Development",
    "React & Node.js",
    "Java Programming",
    "Python & Data Science",
    "UI / UX Design",
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Our Courses</h1>

      <p style={styles.text}>
        Explore our wide range of professional courses designed to boost your
        career and enhance your skills.
      </p>

      <ul style={styles.list}>
        {courses.map((course, index) => (
          <li key={index} style={styles.item}>{course}</li>
        ))}
      </ul>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    maxWidth: "900px",
    margin: "auto",
    background: "#BEE9E8",   // soft background
    borderRadius: "12px",
    color: "#1B4965",
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
    color: "#1B4965",        // primary
  },
  text: {
    marginBottom: "20px",
    fontSize: "16px",
    color: "#62B6CB",        // secondary accent
  },
  list: {
    paddingLeft: "20px",
  },
  item: {
    marginBottom: "10px",
    fontSize: "16px",
    color: "#5FA8D3",        // main accent
    fontWeight: "600",
  },
};

export default Courses;