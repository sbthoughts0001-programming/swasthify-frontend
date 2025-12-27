import React from "react";
import { useNavigate } from "react-router-dom";

function LanguageSelect() {
    const navigate = useNavigate();

    const chooseLanguage = (lang) => {
        localStorage.setItem("lang", lang);
        navigate("/login");
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                backgroundImage: "url('/login-side1.jpeg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            {/* Center Box */}
            <div
                style={{
                    background: "none",
                    padding: "30px 40px",
                    borderRadius: "12px",
                    border: "2px solid #00c07f",
                    textAlign: "center",
                    maxWidth: "320px",
                    width: "100%",
                }}
            >
                <h2 style={{ marginBottom: "25px" }}>
                    Choose Language <br /> भाषा चुने <br /> भाषा निवडा
                </h2>

                <button style={btnStyle} onClick={() => chooseLanguage("en")}>
                    English
                </button>

                <button style={btnStyle} onClick={() => chooseLanguage("hi")}>
                    हिंदी
                </button>

                <button style={btnStyle} onClick={() => chooseLanguage("mr")}>
                    मराठी
                </button>
            </div>
        </div>
    );

}

const btnStyle = {
    width: "220px",
    padding: "15px",
    margin: "10px",
    fontSize: "18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#00c07f",
    color: "white",
};

export default LanguageSelect;
