import "./App.css";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserDashboard from "./Components/UserDashboard";
import AdminDashboard from "./Components/AdminDashboard";
import AdminLogin from "./Components/AdminLogin";
import UserLogin from "./Components/UserLogin";
import UserSignup from "./Components/UserSignup";
import Category from "./Components/Category";
import Course from "./Components/Course";
import Conserns from "./Components/Conserns";
import Notification from "./Components/Notification";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Help from "./Components/Help";
import Usernotification from "./Components/Usernotification";
import Terms from "./Components/Terms";
import About from "./Components/About";
import Privacy from "./Components/Privacy";
import Courses from "./Components/Courses";
import Contact from "./Components/Contact";
import Phone from "./Components/Phone";
import Email from "./Components/Email";
import Address from "./Components/Address";
import Html from "./Components/Html";
import Enroll from "./Components/Enroll";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserDashboard />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/userlogin" element={<UserLogin />} />
        <Route path="/usersignup" element={<UserSignup />} /> 
        <Route path="/category" element={<Category />} />
        <Route path="/course" element={<Course />} />
         <Route path="/conserns" element={<Conserns />} />
        <Route path="/notification" element={<Notification />} />
        <Route path="/header" element={<Header />} />
        <Route path="/footer" element={<Footer />} />
        <Route path="/user/help" element={<Help />} />
        <Route path="/usernotification" element={<Usernotification />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/phone" element={<Phone />} />
        <Route path="/email" element={<Email />} />
        <Route path="/address" element={<Address />} />
        <Route path="/html" element={<Html />} />
        <Route path="/enroll" element={<Enroll />} />
      </Routes>
    </Router>
  );
}

export default App;