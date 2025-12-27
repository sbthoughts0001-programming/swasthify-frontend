import { Link, useLocation } from "react-router-dom";
import { translations } from "../utils/translations";
import {
    FiHome,
    FiX
} from "react-icons/fi";
import { CgProfile } from "react-icons/cg";
import { GiMedicines } from "react-icons/gi";
import {
    MdMedication,
    MdOutlineAddCircle
} from "react-icons/md";
import { FaUserDoctor } from "react-icons/fa6";
import { IoDocuments } from "react-icons/io5";
import { IoMdPersonAdd } from "react-icons/io";
import { CiLogout } from "react-icons/ci";

import "./Sidebar.css";

function Sidebar({ open, closeMenu }) {
    const lang = localStorage.getItem("lang") || "en";
    const t = translations[lang];
    const location = useLocation();

    // const isActive = (path) =>
    //     location.pathname === path ||
    //     location.pathname.startsWith(path + "/");

    const isActive = (path) => {
        if (path === "/dashboard") {
            return location.pathname === "/dashboard";
        }
        return location.pathname.startsWith(path);
    };


    return (
        <>
            {/* Overlay */}
            {open && <div className="sidebar-overlay" onClick={closeMenu} />}

            <aside className={`sidebar ${open ? "open" : ""}`}>
                {/* Header */}
                <div className="sidebar-header">
                    <h3>Swasthify</h3>
                    <button className="close-btn" onClick={closeMenu}>
                        <FiX />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="sidebar-links">
                    <Link to="/dashboard" onClick={closeMenu} className={isActive("/dashboard") ? "active" : ""}>
                        <FiHome className="navicons" /> {t.home}
                    </Link>

                    <Link to="/dashboard/profile" onClick={closeMenu} className={isActive("/dashboard/profile") ? "active" : ""}>
                        <CgProfile className="navicons" /> {t.profile}
                    </Link>

                    <Link to="/dashboard/vitals" onClick={closeMenu} className={isActive("/dashboard/vitals") ? "active" : ""}>
                        <MdOutlineAddCircle className="navicons" /> {t.vitals}
                    </Link>

                    <Link to="/dashboard/medications" onClick={closeMenu} className={isActive("/dashboard/medications") ? "active" : ""}>
                        <GiMedicines className="navicons" /> {t.medications}
                    </Link>

                    <Link to="/dashboard/visits" onClick={closeMenu} className={isActive("/dashboard/visits") ? "active" : ""}>
                        <FaUserDoctor className="navicons" /> {t.visits}
                    </Link>

                    <Link to="/dashboard/family" onClick={closeMenu} className={isActive("/dashboard/family") ? "active" : ""}>
                        <IoMdPersonAdd className="navicons" /> {t.family}
                    </Link>

                    <Link to="/dashboard/documents" onClick={closeMenu} className={isActive("/dashboard/documents") ? "active" : ""}>
                        <IoDocuments className="navicons" /> {t.documents}
                    </Link>
                </nav>

                {/* Footer */}
                <div className="sidebar-footer">
                    <button
                        className="logout-btn2"
                        onClick={() => {
                            localStorage.clear();
                            window.location.href = "/login";
                        }}
                    >
                        <CiLogout /> {t.logout}
                    </button>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
