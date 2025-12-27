import { translations } from "../utils/translations";

function DashboardHome() {
    const lang = localStorage.getItem("lang") || "en";
    const t = translations[lang];

    return (
        <div className="dashboard-home">

            {/* Header */}
            <div className="dashboard-home-header">
                <h1>{t.dashboardWelcome || "Welcome to Swasthify"}</h1>
                <p>{t.dashboardSubtitle || "Your personal healthcare assistant"}</p>
            </div>

            {/* Cards */}
            <div className="dashboard-home-cards">
                <div className="dashboard-card">
                    <h3>{t.healthRecords || "Health Records"}</h3>
                    <p>Track vitals & reports</p>
                </div>

                <div className="dashboard-card">
                    <h3>{t.medications || "Medications"}</h3>
                    <p>Never miss a dose</p>
                </div>

                <div className="dashboard-card">
                    <h3>{t.doctorVisits || "Doctor Visits"}</h3>
                    <p>Visit history & notes</p>
                </div>

                <div className="dashboard-card">
                    <h3>{t.familyMembers || "Family Members"}</h3>
                    <p>Manage family health</p>
                </div>
            </div>

        </div>
    );
}

export default DashboardHome;
