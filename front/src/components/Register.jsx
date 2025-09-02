import React, { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici tu peux gérer l'authentification
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "80vh",
      backgroundColor: "#f4f6f9",
      fontFamily: "Arial, sans-serif",
      padding: 20
    }}>
      <div style={{
        backgroundColor: "#fff",
        padding: 40,
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        width: 350,
        textAlign: "center"
      }}>
        <h1 style={{ marginBottom: 30, color: "#2b3a67" }}>Inscription</h1>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          <label style={{ display: "flex", flexDirection: "column", textAlign: "left", fontSize: 14 }}>
            Email:
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                padding: "10px",
                marginTop: 5,
                borderRadius: 5,
                border: "1px solid #ccc",
                fontSize: 14
              }}
            />
          </label>

          <label style={{ display: "flex", flexDirection: "column", textAlign: "left", fontSize: 14 }}>
            Password:
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                padding: "10px",
                marginTop: 5,
                borderRadius: 5,
                border: "1px solid #ccc",
                fontSize: 14
              }}
            />
          </label>

          <button
            type="submit"
            style={{
              padding: "12px 0",
              backgroundColor: "#4CAF50",
              color: "#fff",
              border: "none",
              borderRadius: 5,
              fontSize: 16,
              cursor: "pointer",
              marginTop: 10,
              transition: "background-color 0.2s"
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#45a049")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#4CAF50")}
          >
            S inscrire
          </button>
          <p>Vous avez deja un compte ? <a href="/login">Se connecter</a></p>
        </form>
      </div>
    </div>
  );
}
