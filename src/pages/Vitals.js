import { translations } from "../utils/translations";
import { useState, useEffect } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import BackButton from "../components/BackButton";
// import Toast from "../components/Toast";
// import { FiArrowLeftCircle } from "react-icons/fi";

import {
  FiEdit,
  FiTrash2,
  FiPlus,
  FiActivity,
  FiArrowLeftCircle,
  FiChevronsLeft,
} from "react-icons/fi";

function Vitals() {
  const lang = localStorage.getItem("lang") || "en";
  const t = translations[lang].myvitals;
  // const [Toast, setToast] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [vitalsList, setVitalsList] = useState([]);

  const [form, setForm] = useState({
    blood_pressure: "",
    temperature: "",
    sugar_level: "",
    weight: ""
  });

  const [editingId, setEditingId] = useState(null);
  const token = localStorage.getItem("token");

  // Fetch vitals
  const fetchVitals = async () => {
    const res = await axios.get(`${API_BASE_URL}/api/health/vitals`, {
      headers: { Authorization: "Bearer " + token }
    });
    setVitalsList(res.data);
  };

  useEffect(() => {
    fetchVitals();
  }, []);

  // Add or Update
  const handleSave = async () => {
    try {
      if (editingId) {
        await axios.put(
          `${API_BASE_URL}/api/health/vitals/${editingId}`,
          form,
          { headers: { Authorization: "Bearer " + token } }
        );
      } else {
        await axios.post(
          `${API_BASE_URL}/api/health/vitals`,
          form,
          { headers: { Authorization: "Bearer " + token } }
        );
      }

      setForm({
        blood_pressure: "",
        temperature: "",
        sugar_level: "",
        weight: ""
      });
      setEditingId(null);
      setShowForm(false);
      fetchVitals();
      // setToast({
      //   message: editingId ? "Vitals updated" : "Vitals added",
      //   type: "success"
      // });

    } catch {
      alert("Failed to save vitals");
    }
  };

  // Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;

    await axios.delete(`${API_BASE_URL}/api/health/vitals/${id}`, {
      headers: { Authorization: "Bearer " + token }
    });

    setVitalsList(vitalsList.filter(v => v.id !== id));
    // setToast({ message: "Vital record deleted", type: "success" });

  };

  return (
    <div className="page-container fade-in">

      {/* HEADER */}
      <div className="page-header">
        <h2>{t.title}</h2>

        <button className="add-btn" onClick={() => setShowForm(true)}>
          <FiPlus /> {t.addButton}
        </button>
      </div>

      < BackButton />

      {/* FORM */}
      {showForm && (
        <div className="form-card slide-down">
          <h3>
            <FiActivity />   {editingId ? t.editTitle : t.Newtitle}
            {/* <FiActivity /> {t.Newtitle} */}
          </h3>

          <label>{t.bp}</label>
          <input
            value={form.blood_pressure}
            onChange={e => setForm({ ...form, blood_pressure: e.target.value })}
            placeholder="e.g., 120/80"
          />

          <label>{t.temperature}</label>
          <input
            value={form.temperature}
            onChange={e => setForm({ ...form, temperature: e.target.value })}
            placeholder="e.g., 98.6"
          />

          <label>{t.sugar} (mg/dL)</label>
          <input
            value={form.sugar_level}
            onChange={e => setForm({ ...form, sugar_level: e.target.value })}
            placeholder="e.g., 100"
          />

          <label>{t.weight}</label>
          <input
            value={form.weight}
            onChange={e => setForm({ ...form, weight: e.target.value })}
            placeholder="e.g., 70"
          />

          <div className="form-actions">
            <button className="sav-btn" onClick={handleSave}>{t.save}</button>
            <button
              className="cancel-btn"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
              }}
            >
              {t.cancel}
            </button>
          </div>
        </div>
      )}

      {/* CARDS */}
      <div className="cards-grid">
        {vitalsList.map(v => (
          <div className="data-card slide-up" key={v.id}>

            <div className="card-actions">
              <FiEdit
                onClick={() => {
                  setEditingId(v.id);
                  setForm(v);
                  setShowForm(true);
                }}
              />
              <FiTrash2 onClick={() => handleDelete(v.id)} color="red" />
            </div>

            <p><strong>{t.bp}:</strong> {v.blood_pressure}</p>
            <p><strong>{t.temperature}:</strong> {v.temperature} °F</p>
            <p><strong>{t.sugar}:</strong> {v.sugar_level} mg/dL</p>
            <p><strong>{t.weight}:</strong> {v.weight} kg</p>

            <small>{new Date(v.date_recorded).toLocaleString()}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Vitals;
