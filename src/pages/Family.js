import { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import BackButton from "../components/BackButton";
// import Toast from "../components/Toast";

function Family() {
  const [members, setMembers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  // const [toast, setToast] = useState(null);

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    relation: "",
    blood_group: "",
    allergies: "",
    chronic_conditions: "",
  });

  const token = localStorage.getItem("token");

  /* ======================
     FETCH MEMBERS
  ====================== */
  const fetchMembers = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/api/family`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMembers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  /* ======================
     FORM HANDLERS
  ====================== */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      name: "",
      age: "",
      gender: "",
      relation: "",
      blood_group: "",
      allergies: "",
      chronic_conditions: "",
    });
    setEditingId(null);
    setShowForm(false);
  };

  /* ======================
     ADD / UPDATE MEMBER
  ====================== */
  const saveMember = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        // UPDATE
        await axios.put(
          `${API_BASE_URL}/api/family/${editingId}`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        // ADD
        await axios.post(
          `${API_BASE_URL}/api/family`,
          form,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      fetchMembers();
      resetForm();
    } catch (err) {
      console.error(err);
      alert("Failed to save member");
    }
  };

  /* ======================
     EDIT MEMBER
  ====================== */
  const startEdit = (member) => {
    setForm({
      name: member.name,
      age: member.age,
      gender: member.gender,
      relation: member.relation,
      blood_group: member.blood_group,
      allergies: member.allergies,
      chronic_conditions: member.chronic_conditions,
    });

    setEditingId(member.id);
    setShowForm(true);
  };

  /* ======================
     DELETE MEMBER
  ====================== */
  const deleteMember = async (id) => {
    if (!window.confirm("Delete this family member?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/api/family/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchMembers();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div className="page-container fade-in">
      <div className="family-header">
        <h2>Family Members</h2>

        <button
          className="primary-btn add-member-btn"
          onClick={() => setShowForm(true)}
        >
          <FiPlus /> Add Member
        </button>
      </div>


      <BackButton />

      {/* ======================
          ADD / EDIT FORM
      ====================== */}
      {showForm && (
        <form className="family-form animate-form slide-down" onSubmit={saveMember}>
          <h3>{editingId ? "Edit Family Member" : "New Family Member"}</h3>

          <div className="form-grid">
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="relation"
              placeholder="Relationship"
              value={form.relation}
              onChange={handleChange}
              required
            />

            <input
              name="age"
              type="number"
              placeholder="Age"
              value={form.age}
              onChange={handleChange}
              required
            />

            <input
              name="blood_group"
              placeholder="Blood Group"
              value={form.blood_group}
              onChange={handleChange}
            />

            <select
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
            >
              <option value="">Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <textarea
            name="allergies"
            placeholder="Allergies"
            value={form.allergies}
            onChange={handleChange}
          />

          <textarea
            name="chronic_conditions"
            placeholder="Chronic Conditions"
            value={form.chronic_conditions}
            onChange={handleChange}
          />

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              Save
            </button>
            <button type="button" className="secondary-btn" onClick={resetForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* ======================
          FAMILY LIST
      ====================== */}
      <div className="family-grid">
        {members.length === 0 && <p>No family members added yet.</p>}

        {members.map((m) => (
          <div className="family-card data-card slide-up" key={m.id}>
            <div className="card-actions">
              <FiEdit onClick={() => startEdit(m)} />
              <FiTrash2 onClick={() => deleteMember(m.id)} color="red" />
            </div>

            <h4>{m.name}</h4>
            <p><strong>Relation:</strong> {m.relation}</p>
            <p><strong>Age:</strong> {m.age}</p>
            <p><strong>Gender:</strong> {m.gender}</p>
            <p><strong>Blood Group:</strong> {m.blood_group}</p>

            {m.allergies && <p><strong>Allergies:</strong> {m.allergies}</p>}
            {m.chronic_conditions && (
              <p><strong>Chronic Conditions:</strong> {m.chronic_conditions}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Family;
