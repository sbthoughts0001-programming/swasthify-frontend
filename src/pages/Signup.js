import { translations } from "../utils/translations";
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../config";



function Signup() {
  const lang = localStorage.getItem("lang") || "en";
  const t = translations[lang];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/signup`, {
        name,
        email,
        password,
        age,
        blood_group: bloodGroup,
      });

      alert("Signup successful!");

      // redirect to login page
      window.location.href = "/";
    } catch (error) {
      console.error(error);
      alert("Signup failed: " + (error.response?.data?.message || "Unknown error"));
    }
  };


  return (
    <div className="auth-background">
      <div className="auth-content">
        <h2 style={{ textAlign: "center", marginBottom: "15px", color: "white" }}>{t.signupTitle}</h2>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder={t.name}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder={t.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder={t.password}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder={t.age}
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          {/* <input
            type="text"
            placeholder="Blood Group"
            value={bloodGroup}
            onChange={(e) => setBloodGroup(e.target.value)}
          /> */}

          <button type="submit" style={{ background: "#28a745", color: "white" }}>
            {t.signupBtn}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "15px", color: "white" }}>
          {t.haveAccount} <Link to="/login">{t.login}</Link>
        </p>
      </div>
    </div>
  );



}

export default Signup;
