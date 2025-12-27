import { translations } from "../utils/translations";
import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import BackButton from "../components/BackButton";
import "./Profile.css";

function Profile() {
  const lang = localStorage.getItem("lang") || "en";
  const t = translations.profile;

  const [profile, setProfile] = useState({
    name: "",
    age: "",
    blood_group: "",
    allergies: "",
    chronic_conditions: "",
  });

  const token = localStorage.getItem("token");

  // Fetch profile
  useEffect(() => {
    axios
      .get(`${API_BASE_URL}/api/health/profile`, {
        headers: { Authorization: "Bearer " + token },
      })
      .then((res) => setProfile(res.data))
      .catch(() => alert("Unable to load profile"));
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    axios
      .put(
        `${API_BASE_URL}/api/health/profile`,
        profile,
        { headers: { Authorization: "Bearer " + token } }
      )
      .then(() => alert("Profile updated successfully"))
      .catch(() => alert("Update failed"));
  };

  return (
    <div className="profile-page fade-in">
      <BackButton />

      <div className="profile-container slide-up">
        <h2 className="profile-heading">{t.title[lang]}</h2>

        {/* PERSONAL INFO */}
        <div className="profile-section">
          <h3 className="section-title">{t.personalinfo[lang]}</h3>

          <div className="form-grid">
            <div>
              <label>{t.name[lang]}</label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>{t.age[lang]}</label>
              <input
                type="number"
                name="age"
                value={profile.age}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>{t.bloodGroup[lang]}</label>
              <input
                type="text"
                name="blood_group"
                value={profile.blood_group}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        {/* MEDICAL INFO */}
        <div className="profile-section">
          <h3 className="section-title">{t.medicalinfo[lang]}</h3>

          <div className="form-grid">
            <div>
              <label>{t.allergies[lang]}</label>
              <input
                type="text"
                name="allergies"
                value={profile.allergies}
                onChange={handleChange}
              />
            </div>

            <div>
              <label>{t.chronicConditions[lang]}</label>
              <input
                type="text"
                name="chronic_conditions"
                value={profile.chronic_conditions}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>

        <button className="profile-save-btn" onClick={handleUpdate}>
          {t.saveButton[lang]}
        </button>
      </div>
    </div>
  );
}

export default Profile;
