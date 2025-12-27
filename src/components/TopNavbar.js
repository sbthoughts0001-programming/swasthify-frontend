import { Link } from "react-router-dom";
import logo from "../assets/logo2.png";

export default function TopNavbar() {
    return (
        <div className="top-navbar">
            <div className="nav-left">
                <img src={logo} alt="Swasthify" className="nav-logo" />
                <span className="brand-name">Swasthify</span>
            </div>

            <div className="nav-right">
                <button
                    className="logout-btn"
                    onClick={() => {
                        localStorage.clear();
                        window.location.href = "/login";
                    }}
                >
                    Logout
                </button>
            </div>
        </div>
    );
}
