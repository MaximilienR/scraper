import React, { useState } from "react";

export default function Scraper({ token }) {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = async () => {
    if (!url) return alert("Merci d’entrer une URL");
    setResult("⏳ Scraping en cours...");

    try {
      const res = await fetch("http://localhost:3000/api/scrape", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ url })
      });

      const data = await res.json();
      if (data.error) {
        setResult(`❌ ${data.error}`);
      } else {
        setResult(`✅ ${data.nbProduits} produits récupérés.\n📄 Télécharger le PDF: http://localhost:3000/${data.file}`);
      }
    } catch (err) {
      setResult("❌ Erreur côté client.");
      console.error(err);
    }
  };

  return (
    <div style={{
      maxWidth: 500,
      margin: "50px auto",
      padding: 30,
      borderRadius: 10,
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      fontFamily: "Arial, sans-serif",
      backgroundColor: "#f9f9f9"
    }}>
      <h1 style={{ textAlign: "center", marginBottom: 20 }}>Scraper les prix des produits</h1>

      <div style={{ display: "flex", marginBottom: 15 }}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Entrez l’URL"
          style={{
            flex: 1,
            padding: "10px 15px",
            borderRadius: 5,
            border: "1px solid #ccc",
            marginRight: 10,
            fontSize: 16
          }}
        />
        <button
          onClick={handleSubmit}
          style={{
            padding: "10px 20px",
            borderRadius: 5,
            border: "none",
            backgroundColor: "#4CAF50",
            color: "white",
            cursor: "pointer",
            fontSize: 16
          }}
        >
          Lancer
        </button>
      </div>

      {result && (
        <div style={{
          whiteSpace: "pre-line",
          padding: 15,
          borderRadius: 5,
          backgroundColor: "#fff",
          border: "1px solid #ddd",
          fontSize: 15
        }}>
          {result}
        </div>
      )}
    </div>
  );
}
