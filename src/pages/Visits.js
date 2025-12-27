import { translations } from "../utils/translations";
import { useState, useEffect } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import BackButton from "../components/BackButton";
// import Toast from "../components/Toast";

import {
  FiCalendar,
  FiUser,
  FiFileText,
  FiEdit,
  FiTrash2,
  FiPlus,
} from "react-icons/fi";

function Visits() {
  const lang = localStorage.getItem("lang") || "en";
  const t = translations[lang].myvisits;
  // const [toast, setToast] = useState(null);

  const token = localStorage.getItem("token");

  const emptyForm = {
    doctor_name: "",
    visit_date: "",
    treatment_notes: "",
  };

  const [visitList, setVisitList] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  /* ================= FETCH VISITS ================= */
  const fetchVisits = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/health/visits`, {
        headers: { Authorization: "Bearer " + token },
      });
      setVisitList(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchVisits();
  }, []);

  /* ================= FORM HANDLERS ================= */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  /* ================= ADD / UPDATE ================= */
  const saveVisit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(
          `${API_BASE_URL}/api/health/visits/${editingId}`,
          form,
          { headers: { Authorization: "Bearer " + token } }
        );
      } else {
        await axios.post(
          `${API_BASE_URL}/api/health/visits`,
          form,
          { headers: { Authorization: "Bearer " + token } }
        );
      }

      fetchVisits();
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Operation failed");
    }
  };

  /* ================= EDIT ================= */
  const startEdit = (v) => {
    setForm({
      doctor_name: v.doctor_name,
      visit_date: v.visit_date,
      treatment_notes: v.treatment_notes,
    });
    setEditingId(v.id);
    setShowForm(true);
  };

  /* ================= DELETE ================= */
  const deleteVisit = async (id) => {
    if (!window.confirm("Delete this visit?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/api/health/visits/${id}`, {
        headers: { Authorization: "Bearer " + token },
      });
      fetchVisits();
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
        <form className="family-form animate-form slide-down" onSubmit={saveVisit}>
          <h3>{editingId ? t.editTitle : t.addTitle}</h3>

          <div className="form-grid">
            <input
              name="doctor_name"
              placeholder={t.doctorName}
              value={form.doctor_name}
              onChange={handleChange}
              required
            />

            <input
              type="date"
              name="visit_date"
              value={form.visit_date}
              onChange={handleChange}
              required
            />
          </div>

          <textarea
            name="treatment_notes"
            placeholder={t.notes}
            value={form.treatment_notes}
            onChange={handleChange}
            rows={3}
          />

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              {editingId ? t.save : t.addButton}
            </button>
            <button type="button" className="secondary-btn" onClick={resetForm}>
              {t.cancel}
            </button>
          </div>
        </form>
      )}

      {/* VISIT CARDS */}
      <div className="family-grid">
        {visitList.length === 0 && <p>{t.noRecords}</p>}

        {visitList.map((v) => (
          <div className="family-card data-card slide-up" key={v.id}>
            <div className="card-actions">
              <button className="icon-btn" onClick={() => startEdit(v)}>
                <FiEdit />
              </button>
              <button
                className="icon-btn danger"
                onClick={() => deleteVisit(v.id)}
              >
                <FiTrash2 />
              </button>
            </div>

            <h4>
              <FiUser style={{ marginRight: 6 }} />
              {v.doctor_name}
            </h4>

            <p>
              <FiCalendar style={{ marginRight: 6 }} />
              {v.visit_date}
            </p>

            {v.treatment_notes && (
              <p>
                <FiFileText style={{ marginRight: 6 }} />
                {v.treatment_notes}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Visits;
