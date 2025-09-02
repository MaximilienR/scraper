import React from "react";

export default function Documentation() {
  return (
    <div style={{ background: "#f4f6f9", minHeight: "100vh", paddingBottom: 50 }}>
      {/* Header */}
      <header style={{
        background: "#2b3a67",
        color: "#fff",
        padding: 20,
        textAlign: "center"
      }}>
        <h1 style={{ margin: 0, fontSize: 26 }}>
          📘 Documentation Technique – Projet de Scraping
        </h1>
      </header>

      {/* Container */}
      <div style={{
        maxWidth: 900,
        margin: "20px auto",
        padding: 20,
        background: "#fff",
        borderRadius: 8,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
        color: "#333"
      }}>
        <h2 style={{ borderBottom: "2px solid #2b3a67", paddingBottom: 5, marginTop: 30, color: "#2b3a67" }}>
          1. Introduction
        </h2>
        <p><strong>Nom du projet :</strong> Scrapeur</p>
        <p><strong>Objectif :</strong> Collecter et afficher des données depuis des sites web externes.</p>
        <p><strong>Public cible :</strong> Développeurs internes / contributeurs.</p>

        <h2>2. Structure du projet</h2>
        <pre>{`/project-root
 ├── front/       # Application React
 │    ├── src/
 │    ├── public/
 │    └── package.json
 │    └── README.md

 ├── back/        # API Express
 │    ├── src/
 │    ├── routes/
 │    ├── services/
 │    └── package.json
 └── README.md`}</pre>

        <h2>3. Frontend – React (/front)</h2>
        <p><strong>Librairies principales :</strong> React Router, fetch</p>
        <p><strong>Organisation des composants :</strong></p>
        <pre>{`/src
 ├── components/
 ├── pages/
 ├── services/   # appels API
 ├── App.jsx
 └── index.js`}</pre>
        <p><strong>Commandes utiles :</strong></p>
        <pre>{`cd front
npm install
npm start
npm run build`}</pre>

        <h2>4. Backend – Express (/back)</h2>
        <p><strong>Organisation du code :</strong></p>
        <pre>{`/src
 ├── routes/       # endpoints
 ├── controllers/  # logique métier
 ├── services/     # scraping
 ├── models/       # accès BDD
 └── app.js`}</pre>
        <p><strong>Endpoints principaux :</strong></p>
        <ul>
          <li>GET /api/data → retourne les données scrapées</li>
          <li>POST /api/scrap → lance un scraping manuel</li>
        </ul>
        <p><strong>Commandes utiles :</strong></p>
        <pre>{`cd back
npm install
npm run dev
npm start`}</pre>

        <h2>5. Scraping</h2>
        <ul>
          <li><strong>Librairies possibles :</strong> Cheerio, Puppeteer, Playwright</li>
          <li><strong>Méthodologie :</strong> navigation headless, parsing DOM</li>
          <li><strong>Gestion d'erreurs :</strong> timeouts, anti-bot, pages protégées</li>
          <li><strong>Fréquence :</strong> via cron jobs ou déclenchement API</li>
        </ul>

        <h2>6. Base de données</h2>
        <p><strong>Exemple MongoDB :</strong></p>
        <pre>{`{
  "title": "string",
  "url": "string",
  "scrapedAt": "date",
  "content": "string"
}`}</pre>

        <h2>7. Déploiement & CI/CD</h2>
        <p><strong>Environnement de dev :</strong> Node vXX, npm vXX</p>
        <p><strong>Environnements :</strong> dev / prod</p>
        <p><strong>Outils :</strong> Docker, Render, GitHub Actions</p>
        <p><strong>Variables d'environnement :</strong></p>
        <pre>{`PORT=3000
DB_URI=mongodb://...
SCRAPING_AGENT=Mozilla/5.0`}</pre>

        <h2>8. Sécurité</h2>
        <ul>
          <li>Respect du robots.txt</li>
          <li>Rotation User-Agent & IP</li>
          <li>Authentification API (JWT / OAuth)</li>
        </ul>

        <h2>9. Tests</h2>
        <ul>
          <li>Lien site de tests : <a href="https://books.toscrape.com/" target="_blank" rel="noreferrer">https://books.toscrape.com/</a></li>
          <li>Tests unitaires : Jest / Mocha</li>
          <li>Tests E2E : Cypress / Playwright</li>
          <li>Lint : ESLint + Prettier</li>
        </ul>

        <h2>10. Roadmap</h2>
        <ul>
          <li>Support multi-sources</li>
          <li>Ajout d’un cache (Redis)</li>
          <li>Optimisation scraping (parallélisation, workers)</li>
        </ul>

        <h2>Maquette</h2>
        <ul>
          <li>
            <a href="#img-maquette">
              <img src="/maquette.png" alt="Maquette" width={300} style={{ cursor: "pointer", transition: "transform 0.2s" }} />
            </a>
          </li>
        </ul>
      </div>

      {/* Lightbox */}
      <div id="img-maquette" style={{
        display: "none",
        position: "fixed",
        zIndex: 1000,
        left: 0,
        top: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.9)",
        justifyContent: "center",
        alignItems: "center"
      }}>
        <a href="#">
          <img src="/maquette.png" alt="Maquette en plein écran" style={{ maxWidth: "90%", maxHeight: "90%", borderRadius: 8, boxShadow: "0 4px 20px rgba(0,0,0,0.5)" }} />
        </a>
      </div>
    </div>
  );
}
