import { translations } from "../utils/translations";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { API_BASE_URL } from "../config";
import BackButton from "../components/BackButton";
// import Toast from "../components/Toast";

function Documents() {
    const lang = localStorage.getItem("lang") || "en";
    const t = translations[lang].mydocuments;
    // const [toast, setToast] = useState(null);

    const [documents, setDocuments] = useState([]);
    const [selectedFile, setSelectedFile] = useState(null);
    const [editingDoc, setEditingDoc] = useState(null);
    const [newName, setNewName] = useState("");
    const [previewImage, setPreviewImage] = useState(null);

    const token = localStorage.getItem("token");

    /* ---------------- FETCH DOCUMENTS ---------------- */
    const fetchDocuments = async () => {
        try {
            const res = await axios.get(`${API_BASE_URL}/api/documents`, {
                headers: { Authorization: "Bearer " + token },
            });
            setDocuments(res.data);
        } catch (err) {
            console.error("Fetch error:", err);
        }
    };

    useEffect(() => {
        fetchDocuments();
    }, []);

    /* ---------------- UPLOAD ---------------- */
    const uploadDocument = async () => {
        if (!selectedFile) {
            alert("Please choose a file first");
            return;
        }

        const formData = new FormData();
        formData.append("document", selectedFile);

        try {
            await axios.post(`${API_BASE_URL}/api/documents/upload`, formData, {
                headers: { Authorization: "Bearer " + token },
            });

            alert("Document uploaded successfully");
            setSelectedFile(null);
            fetchDocuments();
        } catch (err) {
            console.error(err);
            alert("Upload failed");
        }
    };

    /* ---------------- DELETE ---------------- */
    const deleteDocument = async (id) => {
        if (!window.confirm("Delete this document?")) return;

        try {
            await axios.delete(`${API_BASE_URL}/api/documents/${id}`, {
                headers: { Authorization: "Bearer " + token },
            });
            fetchDocuments();
        } catch (err) {
            console.error(err);
        }
    };

    /* ---------------- EDIT ---------------- */
    const startEditing = (doc) => {
        setEditingDoc(doc);
        setNewName(doc.original_name);
    };

    const saveEdit = async () => {
        try {
            await axios.put(
                `${API_BASE_URL}/api/documents/${editingDoc.id}`,
                { newName },
                { headers: { Authorization: "Bearer " + token } }
            );

            setEditingDoc(null);
            setNewName("");
            fetchDocuments();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="page-container fade-in">
            <h2>{t.title}</h2>
            <BackButton />

            {/* ------------ MODERN UPLOAD CARD ------------ */}
            <div className="upload-card">
                <div className="upload-inner">
                    <p>{t.uploadHint || "Click below to upload your files"}</p>

                    <input
                        type="file"
                        id="fileUpload"
                        accept="image/*,application/pdf"
                        hidden
                        onChange={(e) => setSelectedFile(e.target.files[0])}
                    />

                    <label htmlFor="fileUpload" className="choose-btn">
                        Choose File
                    </label>

                    {selectedFile && (
                        <p className="selected-file">{selectedFile.name}</p>
                    )}

                    <button className="upload-btn" onClick={uploadDocument}>
                        {t.uploadButton}
                    </button>
                </div>
            </div>

            {/* ------------ DOCUMENTS GRID ------------ */}
            <h3 className= "uploadedheading"> {t.uploaded}</h3>

            {documents.length === 0 && <p>{t.noRecords}</p>}

            <div className="documents-grid">
                {documents.map((doc) => (
                    <div className="document-card" key={doc.id}>
                        {editingDoc?.id === doc.id ? (
                            <>
                                <input
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                />
                                <div className="doc-actions">
                                    <button onClick={saveEdit}>Save</button>
                                    <button onClick={() => setEditingDoc(null)}>Cancel</button>
                                </div>
                            </>
                        ) : (
                            <>
                                <p className="doc-name">{doc.original_name}</p>
                                <p className="doc-time">
                                    {new Date(doc.uploaded_at).toLocaleString()}
                                </p>

                                {doc.file_type.includes("image") ? (
                                    <img
                                        src={`${API_BASE_URL}/${doc.file_path}`}
                                        className="doc-thumbnail"
                                        alt="doc"
                                        onClick={() =>
                                            setPreviewImage(`${API_BASE_URL}/${doc.file_path}`)
                                        }
                                    />
                                ) : (
                                    <a
                                        href={`${API_BASE_URL}/${doc.file_path}`}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Open PDF
                                    </a>
                                )}

                                <div className="doc-actions">
                                    <button className= "first" onClick={() => startEditing(doc)}>Edit</button>
                                    <button className= "second" onClick={() => deleteDocument(doc.id)}>Delete</button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>

            {/* ------------ IMAGE PREVIEW ------------ */}
            {previewImage && (
                <div
                    className="image-preview-overlay"
                    onClick={() => setPreviewImage(null)}
                >
                    <img src={previewImage} alt="Preview" />
                </div>
            )}
        </div>
    );
}

export default Documents;
