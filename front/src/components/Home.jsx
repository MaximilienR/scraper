import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "80vh",
      fontFamily: "Arial, sans-serif",
      textAlign: "center",
      padding: 20,
      backgroundColor: "#f9f9f9"
    }}>
      <h1 style={{ fontSize: 36, color: "#2b3a67", marginBottom: 20 }}>
        Bienvenue sur le Scrapeur !
      </h1>

      <p style={{ fontSize: 18, maxWidth: 600, marginBottom: 30, color: "#555" }}>
        Collectez facilement des données depuis différents sites web et générez des rapports automatisés.
        Commencez dès maintenant en accédant à l’outil de scraping.
      </p>

      <Link to="/scraper" style={{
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
        Accéder au Scraper
      </Link>
    </div>
  );
}
