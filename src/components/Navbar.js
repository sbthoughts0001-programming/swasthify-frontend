import { Link, useLocation } from "react-router-dom";
import logo from "../assets/only-logo.png";
import { translations } from "../utils/translations";
import { CgProfile } from "react-icons/cg";
import { GiMedicines } from "react-icons/gi";
import {
    MdOutlineAddCircle,
} from "react-icons/md";
import { FaUserDoctor } from "react-icons/fa6";
import { IoDocuments } from "react-icons/io5";
import { IoMdPersonAdd } from "react-icons/io";
import "./Navbar.css";
import {
    FiHome,

} from "react-icons/fi";
import { CiLogout } from "react-icons/ci";

function Navbar({ toggleMenu }) {
    const lang = localStorage.getItem("lang") || "en";
    const t = translations[lang];
    const location = useLocation();

    const isActive = (path) => {
        if (path === "/dashboard") {
            return location.pathname === "/dashboard";
        }
        return (
            location.pathname === path ||
            location.pathname.startsWith(path + "/")
        );
    };

    return (
        <header className="navbar">
            {/* LEFT */}
            <div className="nav-left">
                {/* Hamburger – MOBILE ONLY */}
                <button className="menu-btn mobile-only" onClick={toggleMenu}>
                    ☰
                </button>

                {/* Logo + Brand */}
                <Link to="/dashboard" className="brand">
                    <img src={logo} alt="Swasthify Logo" className="brand-logo1" />
                    <span className="brand-text desktop-only">Swasthify</span>
                </Link>
            </div>

            {/* CENTER – DESKTOP ONLY */}
            <nav className="nav-links desktop-only">
                <Link to="/dashboard" className={isActive("/dashboard") ? "active-link" : ""}>
                    <FiHome className="navicons" /> {t.home}
                </Link>

                <Link to="/dashboard/profile" className={isActive("/dashboard/profile") ? "active-link" : ""}>
                    <CgProfile className="navicons" /> {t.profile}
                </Link>

                <Link to="/dashboard/vitals" className={isActive("/dashboard/vitals") ? "active-link" : ""}>
                    <MdOutlineAddCircle className="navicons" /> {t.vitals}
                </Link>

                <Link to="/dashboard/medications" className={isActive("/dashboard/medications") ? "active-link" : ""}>
                    <GiMedicines className="navicons" /> {t.medications}
                </Link>

                <Link to="/dashboard/visits" className={isActive("/dashboard/visits") ? "active-link" : ""}>
                    <FaUserDoctor className="navicons" /> {t.visits}
                </Link>

                <Link to="/dashboard/family" className={isActive("/dashboard/family") ? "active-link" : ""}>
                    <IoMdPersonAdd className="navicons" /> {t.family}
                </Link>

                <Link to="/dashboard/documents" className={isActive("/dashboard/documents") ? "active-link" : ""}>
                    <IoDocuments className="navicons" /> {t.documents}
                </Link>
            </nav>

            {/* RIGHT */}
            <div className="nav-right desktop-only">
                <button
                    className="logout-btn"
                    onClick={() => {
                        localStorage.clear();
                        window.location.href = "/login";
                    }}
                >
                    <CiLogout className="navicons" /> {t.logout}
                </button>
            </div>
        </header>
    );
}

export default Navbar;
