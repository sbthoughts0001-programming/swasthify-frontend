import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { Outlet, useLocation } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { translations } from "../utils/translations";
import "./Dashboard.css";
import { IoIosAddCircleOutline } from "react-icons/io";
import { IoMdPersonAdd } from "react-icons/io";
import { GiMedicines } from "react-icons/gi";
import { FaUserDoctor } from "react-icons/fa6";


function Dashboard() {
  const lang = localStorage.getItem("lang") || "en";
  const t = translations[lang];

  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const [stats, setStats] = useState({
    vitals: 0,
    medications: 0,
    visits: 0,
    family: 0,
  });

  const isHome =
    location.pathname === "/dashboard" ||
    location.pathname === "/dashboard/";

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const headers = { Authorization: "Bearer " + token, };

    Promise.all([
      axios.get(`${API_BASE_URL}/api/health/vitals`, { headers }),
      axios.get(`${API_BASE_URL}/api/health/medications`, { headers }),
      axios.get(`${API_BASE_URL}/api/health/visits`, { headers }),
      axios.get(`${API_BASE_URL}/api/health/family`, { headers }),
    ])
      .then(([vitalsRes, medsRes, visitsRes, familyRes]) => {
        setStats({
          vitals: vitalsRes.data.length,
          medications: medsRes.data.length,
          visits: visitsRes.data.length,
          family: familyRes.data.length,
        });
      })
      .catch((err) => console.error("Dashboard stats error", err));
  }, []);

  return (
    <div className="dashboard-layout fade-in">
      <Navbar toggleMenu={() => setMenuOpen(true)} />
      <Sidebar open={menuOpen} closeMenu={() => setMenuOpen(false)} />

      <main className="dashboard-content">
        {isHome ? (
          <div className="dashboard-home slide-up">

            <h1>{t.dashboardWelcome}</h1>
            <p>{t.dashboardSubtitle}</p>

            {/* STATS */}
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{t.healthRecords}</h3>
                <span>{stats.vitals}</span>
                <p>{t.totrecords}</p>
              </div>

              <div className="stat-card">
                <h3>{t.medications}</h3>
                <span>{stats.medications}</span>
                <p>{t.actmeds}</p>
              </div>

              <div className="stat-card">
                <h3>{t.doctorVisits}</h3>
                <span>{stats.visits}</span>
                <p>{t.docvisit}</p>
              </div>

              <div className="stat-card">
                <h3>{t.family}</h3>
                <span>{stats.family}</span>
                <p>{t.membs}</p>
              </div>
            </div>

            {/* QUICK ACTIONS */}
            <div className="quick-actions">
              <h2>{t.quickact}</h2>
              <div className="quick-grid">
                <div className="quick-btn" onClick={() => window.location.href = "/dashboard/vitals"}>
                  <IoIosAddCircleOutline /> {t.vitals}
                </div>
                <div className="quick-btn" onClick={() => window.location.href = "/dashboard/medications"}>
                  <GiMedicines /> {t.medications}
                </div>
                <div className="quick-btn" onClick={() => window.location.href = "/dashboard/visits"}>
                  <FaUserDoctor />  {t.visits}
                </div>
                <div className="quick-btn" onClick={() => window.location.href = "/dashboard/family"}>
                  <IoMdPersonAdd /> {t.family}
                </div>
              </div>
            </div>

            {/* HEALTH TIP */}
            <div className="recent-section">
              <h2>{t.Htips}</h2>
              <div className="recent-card">
                💡 {t.tip1}
              </div>
              <div className="recent-card">
                💡 {t.tip2}
              </div>
              <div className="recent-card">
                💡 {t.tip3}
              </div>
              <div className="recent-card">
                💡 {t.tip4}
              </div>
              <div className="recent-card">
                💡 {t.tip5}
              </div>
            </div>
        
          </div>
        ) : (
          <Outlet />
        )}

        {/* © 2025 SWASTHIFY. All Rights Reserved. */}
      </main>

    </div>
  );
}

export default Dashboard;
