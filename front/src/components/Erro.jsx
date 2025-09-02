import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "80vh",
      textAlign: "center",
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f4f6f9",
      padding: 20
    }}>
      <h1 style={{ fontSize: 80, color: "#2b3a67", marginBottom: 20 }}>404</h1>
      <h2 style={{ fontSize: 24, color: "#555", marginBottom: 30 }}>Page non trouvée</h2>
      <p style={{ fontSize: 16, color: "#777", marginBottom: 30 }}>
        La page que vous recherchez n’existe pas ou a été déplacée.
      </p>
      <Link to="/" style={{
        padding: "12px 25px",
        backgroundColor: "#4CAF50",
        color: "#fff",
        textDecoration: "none",
        borderRadius: 5,
        fontSize: 16,
        transition: "background-color 0.2s"
      }}
      onMouseOver={e => e.currentTarget.style.backgroundColor = "#45a049"}
      onMouseOut={e => e.currentTarget.style.backgroundColor = "#4CAF50"}
      >
        Retour à l’accueil
      </Link>
    </div>
  );
}
