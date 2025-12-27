import { translations } from "../utils/translations";
import { useState, useEffect } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import BackButton from "../components/BackButton";
// import Toast from "../components/Toast";

import {
  FiPlus,
  FiEdit,
  FiTrash2,
  FiClock,
  FiLayers,
} from "react-icons/fi";

function Medications() {
  const lang = localStorage.getItem("lang") || "en";
  const t = translations[lang].mymedications;
  // const [toast, setToast] = useState(null);

  const token = localStorage.getItem("token");

  const emptyForm = {
    medicine_name: "",
    dosage: "",
    reminder_time: "",
  };

  const [medications, setMedications] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  /* ================= FETCH ================= */
  const fetchMedications = async () => {
    try {
      const res = await axios.get(
        `${API_BASE_URL}/api/health/medications`,
        { headers: { Authorization: "Bearer " + token } }
      );
      setMedications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMedications();
  }, []);

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  /* ================= ADD / UPDATE ================= */
  const saveMedication = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(
          `${API_BASE_URL}/api/health/medications/${editingId}`,
          form,
          { headers: { Authorization: "Bearer " + token } }
        );
      } else {
        await axios.post(
          `${API_BASE_URL}/api/health/medications`,
          form,
          { headers: { Authorization: "Bearer " + token } }
        );
      }

      fetchMedications();
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  /* ================= EDIT ================= */
  const startEdit = (m) => {
    setForm({
      medicine_name: m.medicine_name,
      dosage: m.dosage,
      reminder_time: m.reminder_time,
    });
    setEditingId(m.id);
    setShowForm(true);
  };

  /* ================= DELETE ================= */
  const deleteMedication = async (id) => {
    if (!window.confirm("Delete this medication?")) return;

    try {
      await axios.delete(
        `${API_BASE_URL}/api/health/medications/${id}`,
        { headers: { Authorization: "Bearer " + token } }
      );
      fetchMedications();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="page-container fade-in">
      {/* HEADER */}
      <div className="family-header">
        <h2>{t.title}</h2>
        <button
          className="primary-btn add-member-btn"
          onClick={() => setShowForm(true)}
        >
          <FiPlus /> {t.addButton}
        </button>
      </div>

      <BackButton />

      {/* FORM */}
      {showForm && (
        <form className="family-form animate-form slide-down" onSubmit={saveMedication}>
          <h3>{editingId ? t.editTitle : t.addTitle}</h3>

          <div className="form-grid">

            {/* <label>{t.medicineName}</label> */}
            <input
              name="medicine_name"
              placeholder={t.medicineName}
              value={form.medicine_name}
              onChange={handleChange}
              required
            />

            {/* <label>{t.dosage}</label> */}
            <input
              name="dosage"
              placeholder={t.dosage}
              value={form.dosage}
              onChange={handleChange}
              required
            />
          </div>

          {/* <label>{t.time}</label> */}
          <input
            type="time"
            name="reminder_time"
            placeholder={t.dosage}
            value={form.reminder_time}
            onChange={handleChange}
            required
          />

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              {editingId ? t.updateButton : t.addButton}
            </button>
            <button
              type="button"
              className="secondary-btn"
              onClick={resetForm}
            >
              {t.cancelButton}
            </button>
          </div>
        </form>
      )}

      {/* MEDICATION CARDS */}
      <div className="family-grid">
        {medications.length === 0 && <p>{t.noRecords}</p>}

        {medications.map((m) => (
          <div className="family-card data-card slide-up" key={m.id}>
            <div className="card-actions">
              <button className="icon-btn" onClick={() => startEdit(m)}>
                <FiEdit />
              </button>
              <button
                className="icon-btn danger"
                onClick={() => deleteMedication(m.id)}
              >
                <FiTrash2 />
              </button>
            </div>

            <h4>{m.medicine_name}</h4>

            <p>
              <FiLayers style={{ marginRight: 6 }} />
              {m.dosage}
            </p>

            <p>
              <FiClock style={{ marginRight: 6 }} />
              {m.reminder_time}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Medications;

