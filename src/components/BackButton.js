import { useNavigate } from "react-router-dom";
import { translations } from "../utils/translations";
import { FiChevronsLeft } from "react-icons/fi";


function BackButton() {
    const lang = localStorage.getItem("lang") || "en";
    const t = translations[lang];
    const navigate = useNavigate();

    return (
        <button
            onClick={() => navigate("/dashboard")}
            style={{
                marginBottom: "15px",
                background: "#e8f5ee",
                border: "1px solid #cde8d5",
                padding: "6px 12px",
                borderRadius: "20px",
                cursor: "pointer",
                color: "#0f5132",
                fontWeight: "500",
                // width: "60px"
            }}
        >
            <FiChevronsLeft />  {t.back}
        </button>
    );
}

export default BackButton;
