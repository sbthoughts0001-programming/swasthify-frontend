import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../config";
import { translations } from "../utils/translations";
import logo from "../assets/logo3.png";


function Login() {
  const lang = localStorage.getItem("lang") || "en";
  const t = translations[lang];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      // setToast({ message: t.loginSuccess, type: "success" });

      // alert(t.loginSuccess || "Login successful");
      window.location.href = "/dashboard";
    } catch (err) {
      alert(t.loginFailed || "Login failed");
      // setToast({ message: t.loginFailed, type: "error" });

    }
  };

  return (
    <div className="login-page">

      {/* LEFT IMAGE SECTION */}
      <div className="login-left"></div>

      {/* RIGHT LOGIN SECTION */}
      <div className="login-right">
        <div className="login-container">

          {/* BRANDING */}
          <div className="brand-header">
            <img src={logo} alt="Swasthify Logo" className="brand-logo" />
            {/* <h1 className="brand-name">Swasthify</h1> */}
          </div>

          <h2 className="login-title">{t.login}</h2>

          <form onSubmit={handleLogin}>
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

            <button type="submit" className="login-btn">
              {t.login}
            </button>
          </form>

          <p className="signup-text">
            {t.noAccount} <Link to="/signup">{t.signup}</Link>
          </p>
        </div>
      </div>
    </div>
  );

}

export default Login;
